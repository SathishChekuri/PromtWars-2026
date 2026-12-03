import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  AIMessage,
  AISuggestedAction,
  ApplicationStatus,
  CareerOSState,
  ProjectItem,
  SkillCategory,
  UserProfile,
} from '../types/careeros';
import { INITIAL_CAREEROS_STATE } from '../data/initialData';

const STORAGE_KEY = 'careeros_workspace_v1';

interface CareerOSMetrics {
  totalRoadmapTasks: number;
  completedRoadmapTasks: number;
  roadmapProgressPct: number;
  averageSkillScore: number;
  shippedProjectsCount: number;
  activeProjectsCount: number;
  completedResourcesCount: number;
  solvedChallengesCount: number;
  bookmarkedOpportunitiesCount: number;
  savedInternshipsCount: number;
  activeApplicationsCount: number;
  readinessScore: number;
  weeklyHoursTotal: number;
}

interface CareerOSContextValue {
  state: CareerOSState;
  metrics: CareerOSMetrics;
  aiConfigured: boolean | null;
  signInDemo: (name?: string, email?: string) => void;
  signOutDemo: () => void;
  updateProfile: (patch: Partial<UserProfile>) => void;
  toggleRoadmapTask: (phaseId: string, taskId: string) => void;
  addRoadmapTask: (
    phaseId: string,
    task: { title: string; description: string; estimatedHours: number; skillCategory: SkillCategory }
  ) => void;
  toggleTodayTask: (taskId: string) => void;
  addTodayTask: (title: string, category?: string, durationLabel?: string) => void;
  deleteTodayTask: (taskId: string) => void;
  toggleLearningResource: (resourceId: string) => void;
  markChallengeSolved: (challengeId: string) => void;
  addProject: (project: Omit<ProjectItem, 'id' | 'createdAt'>) => void;
  toggleProjectMilestone: (projectId: string, milestoneId: string) => void;
  updateProjectStatus: (projectId: string, status: ProjectItem['status']) => void;
  deleteProject: (projectId: string) => void;
  toggleBookmarkOpportunity: (opportunityId: string) => void;
  toggleSaveInternship: (internshipId: string) => void;
  updateInternshipStatus: (internshipId: string, status: ApplicationStatus, notes?: string) => void;
  updateSkillLevel: (skillId: string, current: number) => void;
  appendAIMessage: (message: AIMessage) => void;
  markActionAdded: (messageId: string, actionIndex: number) => void;
  applyAISuggestedAction: (action: AISuggestedAction) => void;
  resetDemoWorkspace: () => void;
}

const CareerOSContext = createContext<CareerOSContextValue | null>(null);

function loadPersistedState(): CareerOSState {
  if (typeof window === 'undefined') return INITIAL_CAREEROS_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_CAREEROS_STATE;
    const parsed = JSON.parse(raw) as Partial<CareerOSState>;
    return {
      ...INITIAL_CAREEROS_STATE,
      ...parsed,
      profile: {
        ...INITIAL_CAREEROS_STATE.profile,
        ...(parsed.profile ?? {}),
      },
    };
  } catch {
    return INITIAL_CAREEROS_STATE;
  }
}

export function CareerOSProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<CareerOSState>(loadPersistedState);
  const [aiConfigured, setAiConfigured] = useState<boolean | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    let active = true;
    fetch('/api/ai/status')
      .then((res) => (res.ok ? res.json() : { configured: false }))
      .then((data) => {
        if (active) setAiConfigured(Boolean(data.configured));
      })
      .catch(() => {
        if (active) setAiConfigured(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const signInDemo = useCallback((name?: string, email?: string) => {
    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        signedIn: true,
        name: name?.trim() ? name.trim() : prev.profile.name,
        email: email?.trim() ? email.trim() : prev.profile.email,
      },
    }));
  }, []);

  const signOutDemo = useCallback(() => {
    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        signedIn: false,
      },
    }));
  }, []);

  const updateProfile = useCallback((patch: Partial<UserProfile>) => {
    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        ...patch,
      },
    }));
  }, []);

  const toggleRoadmapTask = useCallback((phaseId: string, taskId: string) => {
    setState((prev) => {
      let toggledSkillCategory: SkillCategory | null = null;
      let becomingCompleted = false;

      const roadmapPhases = prev.roadmapPhases.map((phase) => {
        if (phase.id !== phaseId) return phase;
        return {
          ...phase,
          tasks: phase.tasks.map((task) => {
            if (task.id !== taskId) return task;
            becomingCompleted = !task.completed;
            toggledSkillCategory = task.skillCategory;
            return {
              ...task,
              completed: becomingCompleted,
              completedAt: becomingCompleted ? new Date().toISOString().slice(0, 10) : undefined,
            };
          }),
        };
      });

      const skills = prev.skills.map((skill) => {
        if (skill.category !== toggledSkillCategory) return skill;
        const delta = becomingCompleted ? 3 : -3;
        return {
          ...skill,
          current: Math.max(20, Math.min(98, skill.current + delta)),
        };
      });

      const todayTasks = prev.todayTasks.map((t) =>
        t.linkedRoadmapTaskId === taskId ? { ...t, completed: becomingCompleted } : t
      );

      const weeklyActivity = prev.weeklyActivity.map((day, idx) => {
        if (idx !== prev.weeklyActivity.length - 1) return day;
        return {
          ...day,
          hours: Math.max(0.5, Number((day.hours + (becomingCompleted ? 0.5 : -0.5)).toFixed(1))),
          tasksCompleted: Math.max(0, day.tasksCompleted + (becomingCompleted ? 1 : -1)),
        };
      });

      return {
        ...prev,
        roadmapPhases,
        skills,
        todayTasks,
        weeklyActivity,
      };
    });
  }, []);

  const addRoadmapTask = useCallback(
    (
      phaseId: string,
      task: { title: string; description: string; estimatedHours: number; skillCategory: SkillCategory }
    ) => {
      const id = `rm-${Date.now()}`;
      setState((prev) => ({
        ...prev,
        roadmapPhases: prev.roadmapPhases.map((phase) =>
          phase.id === phaseId
            ? {
                ...phase,
                tasks: [
                  ...phase.tasks,
                  {
                    id,
                    title: task.title,
                    description: task.description,
                    estimatedHours: task.estimatedHours,
                    skillCategory: task.skillCategory,
                    completed: false,
                  },
                ],
              }
            : phase
        ),
      }));
    },
    []
  );

  const toggleTodayTask = useCallback((taskId: string) => {
    setState((prev) => {
      let targetCompleted = false;
      const todayTasks = prev.todayTasks.map((t) => {
        if (t.id !== taskId) return t;
        targetCompleted = !t.completed;
        return { ...t, completed: targetCompleted };
      });

      const weeklyActivity = prev.weeklyActivity.map((day, idx) =>
        idx === prev.weeklyActivity.length - 1
          ? {
              ...day,
              tasksCompleted: Math.max(0, day.tasksCompleted + (targetCompleted ? 1 : -1)),
              hours: Math.max(0.5, Number((day.hours + (targetCompleted ? 0.4 : -0.4)).toFixed(1))),
            }
          : day
      );

      return { ...prev, todayTasks, weeklyActivity };
    });
  }, []);

  const addTodayTask = useCallback(
    (title: string, category = 'Focus Task', durationLabel = '40 min') => {
      const id = `td-${Date.now()}`;
      setState((prev) => ({
        ...prev,
        todayTasks: [
          {
            id,
            title,
            category,
            durationLabel,
            completed: false,
          },
          ...prev.todayTasks,
        ],
      }));
    },
    []
  );

  const deleteTodayTask = useCallback((taskId: string) => {
    setState((prev) => ({
      ...prev,
      todayTasks: prev.todayTasks.filter((t) => t.id !== taskId),
    }));
  }, []);

  const toggleLearningResource = useCallback((resourceId: string) => {
    setState((prev) => {
      let nowDone = false;
      const learningResources = prev.learningResources.map((r) => {
        if (r.id !== resourceId) return r;
        nowDone = !r.completed;
        return { ...r, completed: nowDone };
      });
      const weeklyActivity = prev.weeklyActivity.map((day, idx) =>
        idx === prev.weeklyActivity.length - 1
          ? {
              ...day,
              hours: Math.max(0.5, Number((day.hours + (nowDone ? 0.5 : -0.5)).toFixed(1))),
            }
          : day
      );
      return { ...prev, learningResources, weeklyActivity };
    });
  }, []);

  const markChallengeSolved = useCallback((challengeId: string) => {
    setState((prev) => {
      const challenge = prev.codingChallenges.find((c) => c.id === challengeId);
      if (!challenge || challenge.solved) return prev;
      return {
        ...prev,
        codingChallenges: prev.codingChallenges.map((c) =>
          c.id === challengeId ? { ...c, solved: true } : c
        ),
        skills: prev.skills.map((s) =>
          (challenge.category === 'Core Java' || challenge.category === 'Spring Boot') &&
          s.category === 'Backend'
            ? { ...s, current: Math.min(98, s.current + 2) }
            : challenge.category === 'React & TS' && s.category === 'Frontend'
            ? { ...s, current: Math.min(98, s.current + 2) }
            : s
        ),
      };
    });
  }, []);

  const addProject = useCallback((project: Omit<ProjectItem, 'id' | 'createdAt'>) => {
    const newProject: ProjectItem = {
      ...project,
      id: `proj-${Date.now()}`,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setState((prev) => ({
      ...prev,
      projects: [newProject, ...prev.projects],
    }));
  }, []);

  const toggleProjectMilestone = useCallback((projectId: string, milestoneId: string) => {
    setState((prev) => ({
      ...prev,
      projects: prev.projects.map((proj) => {
        if (proj.id !== projectId) return proj;
        const milestones = proj.milestones.map((m) =>
          m.id === milestoneId ? { ...m, done: !m.done } : m
        );
        const allDone = milestones.length > 0 && milestones.every((m) => m.done);
        const anyDone = milestones.some((m) => m.done);
        const status: ProjectItem['status'] = allDone
          ? 'Shipped'
          : anyDone
          ? 'In Progress'
          : 'Planning';
        return { ...proj, milestones, status };
      }),
    }));
  }, []);

  const updateProjectStatus = useCallback((projectId: string, status: ProjectItem['status']) => {
    setState((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => (p.id === projectId ? { ...p, status } : p)),
    }));
  }, []);

  const deleteProject = useCallback((projectId: string) => {
    setState((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== projectId),
    }));
  }, []);

  const toggleBookmarkOpportunity = useCallback((opportunityId: string) => {
    setState((prev) => ({
      ...prev,
      opportunities: prev.opportunities.map((o) =>
        o.id === opportunityId ? { ...o, bookmarked: !o.bookmarked } : o
      ),
    }));
  }, []);

  const toggleSaveInternship = useCallback((internshipId: string) => {
    setState((prev) => ({
      ...prev,
      internships: prev.internships.map((job) => {
        if (job.id !== internshipId) return job;
        const saved = !job.saved;
        const nextStatus: ApplicationStatus =
          saved && job.status === 'Not Applied'
            ? 'Saved'
            : !saved && job.status === 'Saved'
            ? 'Not Applied'
            : job.status;
        return { ...job, saved, status: nextStatus };
      }),
    }));
  }, []);

  const updateInternshipStatus = useCallback(
    (internshipId: string, status: ApplicationStatus, notes?: string) => {
      setState((prev) => ({
        ...prev,
        internships: prev.internships.map((job) => {
          if (job.id !== internshipId) return job;
          return {
            ...job,
            status,
            saved: status !== 'Not Applied' ? true : job.saved,
            appliedDate:
              status === 'Applied' && !job.appliedDate
                ? new Date().toISOString().slice(0, 10)
                : job.appliedDate,
            notes: notes !== undefined ? notes : job.notes,
          };
        }),
      }));
    },
    []
  );

  const updateSkillLevel = useCallback((skillId: string, current: number) => {
    setState((prev) => ({
      ...prev,
      skills: prev.skills.map((s) =>
        s.id === skillId ? { ...s, current: Math.max(0, Math.min(100, current)) } : s
      ),
    }));
  }, []);

  const appendAIMessage = useCallback((message: AIMessage) => {
    setState((prev) => ({
      ...prev,
      aiMessages: [...prev.aiMessages, message],
    }));
  }, []);

  const markActionAdded = useCallback((messageId: string, actionIndex: number) => {
    setState((prev) => ({
      ...prev,
      aiMessages: prev.aiMessages.map((msg) => {
        if (msg.id !== messageId || !msg.suggestedActions) return msg;
        return {
          ...msg,
          suggestedActions: msg.suggestedActions.map((act, idx) =>
            idx === actionIndex ? { ...act, added: true } : act
          ),
        };
      }),
    }));
  }, []);

  const applyAISuggestedAction = useCallback(
    (action: AISuggestedAction) => {
      if (action.type === 'today_task') {
        addTodayTask(action.title, action.category || 'AI Agent Plan', '45 min');
      } else if (action.type === 'roadmap_task') {
        const targetPhaseId = state.roadmapPhases[1]?.id || state.roadmapPhases[0]?.id;
        if (targetPhaseId) {
          addRoadmapTask(targetPhaseId, {
            title: action.title,
            description: action.description,
            estimatedHours: 3,
            skillCategory: 'Backend',
          });
        }
      } else if (action.type === 'project') {
        addProject({
          title: action.title,
          summary: action.description,
          status: 'Planning',
          stack: action.category ? action.category.split('·').map((s) => s.trim()) : ['Java 21', 'Spring Boot', 'React'],
          githubUrl: '',
          deployUrl: '',
          milestones: [
            { id: `pm-${Date.now()}-1`, title: 'Architecture schema & API contract', done: false },
            { id: `pm-${Date.now()}-2`, title: 'Core implementation & tests', done: false },
            { id: `pm-${Date.now()}-3`, title: 'Deploy & document README', done: false },
          ],
        });
      }
    },
    [addProject, addRoadmapTask, addTodayTask, state.roadmapPhases]
  );

  const resetDemoWorkspace = useCallback(() => {
    setState(INITIAL_CAREEROS_STATE);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  const metrics = useMemo<CareerOSMetrics>(() => {
    const allTasks = state.roadmapPhases.flatMap((p) => p.tasks);
    const totalRoadmapTasks = allTasks.length;
    const completedRoadmapTasks = allTasks.filter((t) => t.completed).length;
    const roadmapProgressPct =
      totalRoadmapTasks === 0 ? 0 : Math.round((completedRoadmapTasks / totalRoadmapTasks) * 100);

    const averageSkillScore =
      state.skills.length === 0
        ? 0
        : Math.round(state.skills.reduce((acc, s) => acc + s.current, 0) / state.skills.length);

    const shippedProjectsCount = state.projects.filter((p) => p.status === 'Shipped').length;
    const activeProjectsCount = state.projects.length;
    const completedResourcesCount = state.learningResources.filter((r) => r.completed).length;
    const solvedChallengesCount = state.codingChallenges.filter((c) => c.solved).length;
    const bookmarkedOpportunitiesCount = state.opportunities.filter((o) => o.bookmarked).length;
    const savedInternshipsCount = state.internships.filter((j) => j.saved).length;
    const activeApplicationsCount = state.internships.filter(
      (j) => j.status === 'Applied' || j.status === 'Interviewing' || j.status === 'Offer'
    ).length;

    const projectScore = Math.min(100, shippedProjectsCount * 45 + (activeProjectsCount - shippedProjectsCount) * 25);
    const learningRatio =
      state.learningResources.length + state.codingChallenges.length === 0
        ? 0
        : ((completedResourcesCount + solvedChallengesCount) /
            (state.learningResources.length + state.codingChallenges.length)) *
          100;

    const readinessScore = Math.min(
      99,
      Math.round(
        roadmapProgressPct * 0.4 +
          averageSkillScore * 0.25 +
          projectScore * 0.2 +
          learningRatio * 0.15
      )
    );

    const weeklyHoursTotal = Number(
      state.weeklyActivity.reduce((sum, d) => sum + d.hours, 0).toFixed(1)
    );

    return {
      totalRoadmapTasks,
      completedRoadmapTasks,
      roadmapProgressPct,
      averageSkillScore,
      shippedProjectsCount,
      activeProjectsCount,
      completedResourcesCount,
      solvedChallengesCount,
      bookmarkedOpportunitiesCount,
      savedInternshipsCount,
      activeApplicationsCount,
      readinessScore,
      weeklyHoursTotal,
    };
  }, [state]);

  const value = useMemo<CareerOSContextValue>(
    () => ({
      state,
      metrics,
      aiConfigured,
      signInDemo,
      signOutDemo,
      updateProfile,
      toggleRoadmapTask,
      addRoadmapTask,
      toggleTodayTask,
      addTodayTask,
      deleteTodayTask,
      toggleLearningResource,
      markChallengeSolved,
      addProject,
      toggleProjectMilestone,
      updateProjectStatus,
      deleteProject,
      toggleBookmarkOpportunity,
      toggleSaveInternship,
      updateInternshipStatus,
      updateSkillLevel,
      appendAIMessage,
      markActionAdded,
      applyAISuggestedAction,
      resetDemoWorkspace,
    }),
    [
      state,
      metrics,
      aiConfigured,
      signInDemo,
      signOutDemo,
      updateProfile,
      toggleRoadmapTask,
      addRoadmapTask,
      toggleTodayTask,
      addTodayTask,
      deleteTodayTask,
      toggleLearningResource,
      markChallengeSolved,
      addProject,
      toggleProjectMilestone,
      updateProjectStatus,
      deleteProject,
      toggleBookmarkOpportunity,
      toggleSaveInternship,
      updateInternshipStatus,
      updateSkillLevel,
      appendAIMessage,
      markActionAdded,
      applyAISuggestedAction,
      resetDemoWorkspace,
    ]
  );

  return <CareerOSContext.Provider value={value}>{children}</CareerOSContext.Provider>;
}

export function useCareerOS() {
  const ctx = useContext(CareerOSContext);
  if (!ctx) {
    throw new Error('useCareerOS must be used within a CareerOSProvider');
  }
  return ctx;
}
