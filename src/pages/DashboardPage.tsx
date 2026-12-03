import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Circle,
  Plus,
  Trash2,
  Bot,
  Target,
  FolderGit2,
  Briefcase,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from 'recharts';
import { AppRoute } from '../types/careeros';
import { useCareerOS } from '../context/CareerOSContext';
import { useToast } from '../context/ToastContext';

interface DashboardPageProps {
  onNavigate: (route: AppRoute) => void;
}

export function DashboardPage({ onNavigate }: DashboardPageProps) {
  const {
    state,
    metrics,
    toggleTodayTask,
    addTodayTask,
    deleteTodayTask,
    toggleRoadmapTask,
  } = useCareerOS();
  const { showToast } = useToast();

  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDuration, setNewTaskDuration] = useState('45 min');
  const [taskError, setTaskError] = useState('');

  const upcomingMilestones = state.roadmapPhases
    .flatMap((phase) =>
      phase.tasks
        .filter((t) => !t.completed)
        .map((t) => ({ ...t, phaseId: phase.id, phaseTitle: phase.title, phaseNumber: phase.phaseNumber }))
    )
    .slice(0, 4);

  const lowestSkill = [...state.skills].sort((a, b) => a.current - b.current)[0];

  const handleAddTodayTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) {
      setTaskError('Enter a task title before adding.');
      return;
    }
    setTaskError('');
    addTodayTask(newTaskTitle.trim(), 'Focus Plan', newTaskDuration);
    setNewTaskTitle('');
    showToast('Task added', 'Added to Today’s Tasks.');
  };

  return (
    <div className="space-y-8">
      {/* Welcome & Current Goal */}
      <section className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-white/[0.08]">
        <div>
          <p className="text-xs font-medium text-[#22D3EE]">
            Active Goal · {state.profile.targetRole} · {state.profile.targetTimeline}
          </p>
          <h1 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Welcome back, {state.profile.name.split(' ')[0]}
          </h1>
          <p className="mt-1.5 text-sm text-slate-300 max-w-2xl">
            Every completed roadmap milestone, coding challenge, and shipped project updates your readiness score and portfolio automatically.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('roadmap')}
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#111827] px-4 py-2 text-sm font-medium text-slate-100 hover:bg-white/[0.06] transition-colors whitespace-nowrap"
          >
            Continue Roadmap
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="inline-flex items-center gap-2 rounded-lg bg-[#8B5CF6] px-4 py-2 text-sm font-medium text-white hover:bg-[#7C3AED] transition-colors whitespace-nowrap"
          >
            <FolderGit2 className="h-4 w-4" />
            Project Workspace
          </button>
        </div>
      </section>

      {/* Top KPI Row */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="rounded-xl border border-white/[0.08] bg-[#111827] p-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Career Readiness Score</span>
            <Target className="h-4 w-4 text-[#8B5CF6]" />
          </div>
          <p className="mt-3 font-mono tabular-nums text-3xl font-bold text-white">
            {metrics.readinessScore}%
          </p>
          <div className="mt-3 h-1.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
            <div
              className="h-full bg-[#8B5CF6] transition-all duration-300"
              style={{ width: `${metrics.readinessScore}%` }}
            />
          </div>
          <p className="mt-2 text-xs text-slate-400">
            Target threshold: 85% for internship readiness
          </p>
        </div>

        <div className="rounded-xl border border-white/[0.08] bg-[#111827] p-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Learning & Roadmap Progress</span>
            <span className="font-mono tabular-nums text-[#22D3EE]">
              {metrics.completedRoadmapTasks}/{metrics.totalRoadmapTasks}
            </span>
          </div>
          <p className="mt-3 font-mono tabular-nums text-3xl font-bold text-white">
            {metrics.roadmapProgressPct}%
          </p>
          <div className="mt-3 h-1.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
            <div
              className="h-full bg-[#22D3EE] transition-all duration-300"
              style={{ width: `${metrics.roadmapProgressPct}%` }}
            />
          </div>
          <p className="mt-2 text-xs text-slate-400">
            {metrics.completedResourcesCount} guides · {metrics.solvedChallengesCount} challenges solved
          </p>
        </div>

        <div className="rounded-xl border border-white/[0.08] bg-[#111827] p-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Build & Showcase</span>
            <FolderGit2 className="h-4 w-4 text-[#6366F1]" />
          </div>
          <p className="mt-3 font-mono tabular-nums text-3xl font-bold text-white">
            {metrics.activeProjectsCount} Projects
          </p>
          <p className="mt-3 text-xs text-slate-300">
            {metrics.shippedProjectsCount} shipped · {metrics.activeProjectsCount - metrics.shippedProjectsCount} in progress
          </p>
          <button
            type="button"
            onClick={() => onNavigate('identity')}
            className="mt-2 text-xs font-medium text-[#C4B5FD] hover:text-white transition-colors"
          >
            View synced resume portfolio →
          </button>
        </div>

        <div className="rounded-xl border border-white/[0.08] bg-[#111827] p-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Internships & Opportunities</span>
            <Briefcase className="h-4 w-4 text-[#22D3EE]" />
          </div>
          <p className="mt-3 font-mono tabular-nums text-3xl font-bold text-white">
            {metrics.activeApplicationsCount} Active
          </p>
          <p className="mt-3 text-xs text-slate-300">
            {metrics.savedInternshipsCount} saved roles · {metrics.bookmarkedOpportunitiesCount} bookmarked events
          </p>
          <button
            type="button"
            onClick={() => onNavigate('jobs')}
            className="mt-2 text-xs font-medium text-[#C4B5FD] hover:text-white transition-colors"
          >
            Open application tracker →
          </button>
        </div>
      </section>

      {/* Analytics Row: Skill Analytics & Weekly Activity */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-xl border border-white/[0.08] bg-[#111827] p-5 sm:p-6">
          <div className="flex items-center justify-between gap-4 mb-5">
            <div>
              <h2 className="font-display text-base font-semibold text-white">Skill Analytics</h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Current proficiency vs. {state.profile.targetRole} benchmark
              </p>
            </div>
            <span className="font-mono tabular-nums text-xs text-slate-300">
              Avg {metrics.averageSkillScore}%
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={state.skills} margin={{ top: 4, right: 8, left: -18, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis
                  dataKey="category"
                  stroke="#94a3b8"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  domain={[0, 100]}
                  stroke="#64748b"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#080B14',
                    borderColor: 'rgba(255,255,255,0.12)',
                    borderRadius: '8px',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="current" name="Current" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="target" name="Target" fill="#334155" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-xl border border-white/[0.08] bg-[#111827] p-5 sm:p-6">
          <div className="flex items-center justify-between gap-4 mb-5">
            <div>
              <h2 className="font-display text-base font-semibold text-white">Weekly Activity</h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Focused study hours logged across modules
              </p>
            </div>
            <span className="font-mono tabular-nums text-xs text-[#22D3EE]">
              {metrics.weeklyHoursTotal} hrs
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={state.weeklyActivity} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis dataKey="day" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#080B14',
                    borderColor: 'rgba(255,255,255,0.12)',
                    borderRadius: '8px',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="hours" name="Study Hours" fill="#22D3EE" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* Bottom Workspace Grid: Today's Tasks, Upcoming Milestones, AI Recommendations */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Today's Tasks */}
        <div className="lg:col-span-5 rounded-xl border border-white/[0.08] bg-[#111827] p-5 sm:p-6 flex flex-col">
          <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/[0.07]">
            <div>
              <h2 className="font-display text-base font-semibold text-white">Today&apos;s Tasks</h2>
              <p className="text-xs text-slate-400 mt-0.5">
                {state.todayTasks.filter((t) => t.completed).length} of {state.todayTasks.length} completed
              </p>
            </div>
          </div>

          <form onSubmit={handleAddTodayTask} className="mt-4 flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              placeholder="Add today's study or build task..."
              className="flex-1 rounded-lg border border-white/10 bg-[#080B14] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#8B5CF6] focus:outline-none"
            />
            <select
              value={newTaskDuration}
              onChange={(e) => setNewTaskDuration(e.target.value)}
              aria-label="Task duration"
              className="rounded-lg border border-white/10 bg-[#080B14] px-2.5 py-2 text-xs text-slate-200 focus:border-[#8B5CF6] focus:outline-none"
            >
              <option value="25 min">25 min</option>
              <option value="45 min">45 min</option>
              <option value="60 min">60 min</option>
              <option value="90 min">90 min</option>
            </select>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#8B5CF6] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#7C3AED] transition-colors whitespace-nowrap"
            >
              <Plus className="h-3.5 w-3.5" />
              Add
            </button>
          </form>
          {taskError && <p className="mt-1.5 text-xs text-rose-400">{taskError}</p>}

          <div className="mt-4 divide-y divide-white/[0.06]">
            {state.todayTasks.length === 0 ? (
              <p className="py-6 text-center text-sm text-slate-400">
                No tasks queued for today. Add one above or pull from your Roadmap.
              </p>
            ) : (
              state.todayTasks.map((task) => (
                <div key={task.id} className="py-3 flex items-start justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => toggleTodayTask(task.id)}
                    className="flex items-start gap-3 text-left min-w-0 flex-1 group"
                  >
                    {task.completed ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" />
                    ) : (
                      <Circle className="h-4 w-4 text-slate-500 group-hover:text-[#8B5CF6] mt-0.5 shrink-0" />
                    )}
                    <div className="min-w-0">
                      <p
                        className={`text-sm font-medium ${
                          task.completed ? 'text-slate-500 line-through' : 'text-slate-100'
                        }`}
                      >
                        {task.title}
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {task.category} · {task.durationLabel}
                      </p>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteTodayTask(task.id)}
                    className="p-1 text-slate-500 hover:text-rose-400 transition-colors shrink-0"
                    aria-label={`Remove ${task.title}`}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Upcoming Milestones */}
        <div className="lg:col-span-4 rounded-xl border border-white/[0.08] bg-[#111827] p-5 sm:p-6">
          <div className="flex items-center justify-between pb-4 border-b border-white/[0.07]">
            <div>
              <h2 className="font-display text-base font-semibold text-white">Upcoming Milestones</h2>
              <p className="text-xs text-slate-400 mt-0.5">Next unchecked roadmap tasks</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('roadmap')}
              className="text-xs font-medium text-[#C4B5FD] hover:text-white"
            >
              All Phases →
            </button>
          </div>

          <div className="mt-4 divide-y divide-white/[0.06]">
            {upcomingMilestones.length === 0 ? (
              <p className="py-6 text-sm text-emerald-400">
                All current roadmap milestones are completed. Add advanced tasks in Roadmap!
              </p>
            ) : (
              upcomingMilestones.map((item) => (
                <div key={item.id} className="py-3 flex items-start gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      toggleRoadmapTask(item.phaseId, item.id);
                      showToast('Roadmap updated', `Completed "${item.title}" (+3% ${item.skillCategory}).`);
                    }}
                    className="mt-0.5 text-slate-500 hover:text-[#22D3EE] transition-colors shrink-0"
                    aria-label={`Complete ${item.title}`}
                  >
                    <Circle className="h-4 w-4" />
                  </button>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-100">{item.title}</p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Phase {item.phaseNumber} · {item.skillCategory} · {item.estimatedHours}h
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* AI Recommendations */}
        <div className="lg:col-span-3 rounded-xl border border-white/[0.08] bg-[#111827] p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-white/[0.07]">
              <h2 className="font-display text-base font-semibold text-white">AI Recommendations</h2>
              <Bot className="h-4 w-4 text-[#22D3EE]" />
            </div>

            <div className="mt-4 space-y-4 text-sm">
              {lowestSkill && (
                <div className="pb-3 border-b border-white/[0.06]">
                  <p className="text-xs font-medium text-[#22D3EE]">Priority Skill Gap</p>
                  <p className="mt-1 font-medium text-white">{lowestSkill.name}</p>
                  <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                    Currently at {lowestSkill.current}% vs {lowestSkill.target}% target. Closing this boosts your readiness fastest.
                  </p>
                </div>
              )}
              <div>
                <p className="text-xs font-medium text-[#C4B5FD]">Next Interview Focus</p>
                <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                  Review Spring Boot optimistic locking and PostgreSQL query plans before your upcoming interviews.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-2">
            <button
              type="button"
              onClick={() => onNavigate('agent')}
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#8B5CF6] px-3.5 py-2.5 text-xs font-medium text-white hover:bg-[#7C3AED] transition-colors"
            >
              Generate 7-Day Study Plan
            </button>
            <button
              type="button"
              onClick={() => onNavigate('discover')}
              className="w-full inline-flex items-center justify-center rounded-lg border border-white/10 bg-[#080B14] px-3.5 py-2 text-xs font-medium text-slate-200 hover:bg-white/[0.05] transition-colors"
            >
              Recalibrate Career Track
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
