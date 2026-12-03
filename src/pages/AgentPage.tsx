import React, { useState } from 'react';
import { Bot, Check, Loader2, Plus, Send } from 'lucide-react';
import { AIMessage, AISuggestedAction, AppRoute } from '../types/careeros';
import { useCareerOS } from '../context/CareerOSContext';
import { useToast } from '../context/ToastContext';

interface AgentPageProps {
  onNavigate: (route: AppRoute) => void;
}

const SUGGESTED_PROMPTS = [
  'Generate a personalized 7-day study plan for my weakest skill',
  'Identify my biggest skill gaps for Java Full Stack roles',
  'Recommend a portfolio project that strengthens my resume',
  'Prepare technical interview questions based on my current projects',
];

export function AgentPage({ onNavigate }: AgentPageProps) {
  const {
    state,
    metrics,
    aiConfigured,
    appendAIMessage,
    markActionAdded,
    applyAISuggestedAction,
  } = useCareerOS();
  const { showToast } = useToast();

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const lowestSkill = [...state.skills].sort((a, b) => a.current - b.current)[0];
  const nextTask = state.roadmapPhases.flatMap((p) => p.tasks).find((t) => !t.completed);
  const interviewingRole = state.internships.find((j) => j.status === 'Interviewing');

  function buildDemoResponse(prompt: string): {
    reply: string;
    suggestedActions: AISuggestedAction[];
  } {
    const q = prompt.toLowerCase();

    if (q.includes('study plan') || q.includes('7-day') || q.includes('plan')) {
      return {
        reply: `Here is a focused 7-day sprint tailored to your ${state.profile.targetRole} track (${metrics.readinessScore}% readiness):

Days 1–2: Prioritize ${lowestSkill?.name ?? 'Docker & CI/CD'} (${lowestSkill?.current ?? 54}% vs ${lowestSkill?.target ?? 80}% target) with hands-on containerization for your Spring Boot API.
Days 3–4: Complete "${nextTask?.title ?? 'Spring Security 6 JWT Rotation'}" in your Roadmap.
Days 5–6: Finish remaining milestones in ${state.projects[1]?.title ?? state.projects[0]?.title ?? 'your active project'} and add integration tests.
Day 7: Run one timed 45-minute system design & SQL locking drill.`,
        suggestedActions: [
          {
            type: 'today_task',
            title: `2-hour ${lowestSkill?.name ?? 'Docker & Redis'} sprint`,
            description: 'Containerize Spring Boot + PostgreSQL locally with multi-stage Dockerfile.',
            category: '7-Day Plan',
          },
          {
            type: 'roadmap_task',
            title: 'Write Testcontainers PostgreSQL integration suite',
            description: 'Verify repository queries and migrations against ephemeral Postgres.',
            category: 'Data & SQL',
          },
        ],
      };
    }

    if (q.includes('gap') || q.includes('weak')) {
      const gapList = [...state.skills]
        .sort((a, b) => a.target - a.current - (b.target - b.current))
        .reverse()
        .slice(0, 3);
      return {
        reply: `Based on your current Skill Analytics for ${state.profile.targetRole}, your three largest gaps to target hiring bars are:
1. ${gapList[0]?.name} (${gapList[0]?.current}% / ${gapList[0]?.target}% target)
2. ${gapList[1]?.name} (${gapList[1]?.current}% / ${gapList[1]?.target}% target)
3. ${gapList[2]?.name} (${gapList[2]?.current}% / ${gapList[2]?.target}% target)

Closing the first two will push your Readiness Score past 85% before upcoming deadlines.`,
        suggestedActions: [
          {
            type: 'today_task',
            title: `Close ${gapList[0]?.name ?? 'Docker'} gap exercise`,
            description: 'Complete 1 practical build drill and update skill notes.',
            category: 'Skill Gap',
          },
          {
            type: 'roadmap_task',
            title: `Deep dive: ${gapList[1]?.name ?? 'Spring Security'}`,
            description: 'Document key trade-offs and implement sample endpoint.',
            category: 'Backend',
          },
        ],
      };
    }

    if (q.includes('project') || q.includes('portfolio') || q.includes('recommend')) {
      return {
        reply: `You currently have ${metrics.activeProjectsCount} workspace projects (${metrics.shippedProjectsCount} shipped). To stand out for ${interviewingRole?.company ?? 'backend and full-stack'} loops, build a project proving distributed concurrency and observability rather than another basic CRUD app.`,
        suggestedActions: [
          {
            type: 'project',
            title: 'Distributed Rate Limiter & Telemetry Console',
            description:
              'Sliding-window Redis rate limiter in Spring Cloud Gateway paired with a React Recharts live metrics view.',
            category: 'Java 21 · Spring Boot · Redis · React',
          },
          {
            type: 'today_task',
            title: 'Publish architecture diagram in PulsePay README',
            description: 'Add sequence diagram and benchmark numbers for recruiters.',
            category: 'Portfolio Polish',
          },
        ],
      };
    }

    return {
      reply: `Interview prep tailored to ${state.projects[0]?.title ?? 'your portfolio'} and ${interviewingRole ? `${interviewingRole.role} at ${interviewingRole.company}` : state.profile.targetRole}:

1. How do idempotency keys prevent duplicate ledger charges when clients retry on 504 timeouts?
2. Explain optimistic (@Version) vs. pessimistic (SELECT FOR UPDATE) locking in PostgreSQL.
3. How does Spring Security's OncePerRequestFilter validate stateless JWTs without hitting the database on every request?
4. In React + TypeScript, how do you avoid race conditions when users rapidly filter an async table?`,
      suggestedActions: [
        {
          type: 'today_task',
          title: 'Write 60-second STAR walkthrough for PulsePay ledger',
          description: 'Practice explaining double-entry consistency and concurrency trade-offs.',
          category: 'Interview Prep',
        },
        {
          type: 'today_task',
          title: 'Drill PostgreSQL locking & HikariCP pooling notes',
          description: 'Review isolation levels (Read Committed vs Serializable).',
          category: 'Interview Prep',
        },
      ],
    };
  }

  const sendMessage = async (promptText: string) => {
    const trimmed = promptText.trim();
    if (!trimmed || loading) return;

    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg: AIMessage = {
      id: `msg-u-${Date.now()}`,
      role: 'user',
      content: trimmed,
      timestamp: now,
    };
    appendAIMessage(userMsg);
    setInput('');
    setLoading(true);

    try {
      if (aiConfigured) {
        const res = await fetch('/api/ai/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: trimmed,
            history: state.aiMessages.slice(-6).map((m) => ({
              role: m.role,
              content: m.content,
            })),
            context: {
              targetRole: state.profile.targetRole,
              readinessScore: metrics.readinessScore,
              roadmapProgressPct: metrics.roadmapProgressPct,
              skills: state.skills,
              projects: state.projects.map((p) => ({ title: p.title, status: p.status, stack: p.stack })),
              activeApplications: state.internships
                .filter((j) => j.status !== 'Not Applied')
                .map((j) => ({ role: j.role, company: j.company, status: j.status })),
            },
          }),
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || 'Gemini agent request failed.');
        }
        appendAIMessage({
          id: `msg-a-${Date.now()}`,
          role: 'assistant',
          content: data.reply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          provider: 'gemini',
          suggestedActions: data.suggestedActions || [],
        });
      } else {
        await new Promise((r) => setTimeout(r, 420));
        const demo = buildDemoResponse(trimmed);
        appendAIMessage({
          id: `msg-a-${Date.now()}`,
          role: 'assistant',
          content: demo.reply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          provider: 'demo',
          suggestedActions: demo.suggestedActions,
        });
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Unable to reach AI Career Agent.';
      showToast('AI Career Agent error', msg, 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-white/[0.08]">
        <div>
          <p className="text-xs font-medium text-[#22D3EE]">
            {aiConfigured
              ? 'AI Career Agent · Connected to Gemini Server-Side API'
              : 'AI Career Agent · Clearly Labeled Demo Assistant (No API Key Configured)'}
          </p>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Context-aware engineering mentor
          </h1>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('dashboard')}
          className="text-xs font-medium text-[#C4B5FD] hover:text-white transition-colors whitespace-nowrap"
        >
          Back to Dashboard →
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Live Context Sidebar */}
        <aside className="lg:col-span-4 rounded-xl border border-white/[0.08] bg-[#111827] p-5 space-y-5">
          <div>
            <h2 className="font-display text-base font-semibold text-white">Live Workspace Context</h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Automatically shared with the Career Agent
            </p>
          </div>

          <div className="divide-y divide-white/[0.06] text-xs">
            <div className="py-2.5 flex justify-between gap-3">
              <span className="text-slate-400">Target Role</span>
              <span className="text-white font-medium text-right">{state.profile.targetRole}</span>
            </div>
            <div className="py-2.5 flex justify-between gap-3">
              <span className="text-slate-400">Readiness Score</span>
              <span className="font-mono tabular-nums text-[#22D3EE]">{metrics.readinessScore}%</span>
            </div>
            <div className="py-2.5 flex justify-between gap-3">
              <span className="text-slate-400">Roadmap Progress</span>
              <span className="font-mono tabular-nums text-white">
                {metrics.completedRoadmapTasks}/{metrics.totalRoadmapTasks} tasks
              </span>
            </div>
            <div className="py-2.5 flex justify-between gap-3">
              <span className="text-slate-400">Lowest Skill</span>
              <span className="text-amber-300 text-right">{lowestSkill?.name}</span>
            </div>
            <div className="py-2.5 flex justify-between gap-3">
              <span className="text-slate-400">Projects</span>
              <span className="font-mono tabular-nums text-white">
                {metrics.shippedProjectsCount} shipped / {metrics.activeProjectsCount} total
              </span>
            </div>
          </div>

          <div className="pt-2 space-y-2">
            <p className="text-xs font-medium text-slate-300">Suggested Prompts</p>
            {SUGGESTED_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => sendMessage(prompt)}
                disabled={loading}
                className="w-full text-left rounded-lg border border-white/[0.08] bg-[#080B14] px-3 py-2.5 text-xs text-slate-200 hover:border-[#8B5CF6]/50 hover:text-white transition-colors disabled:opacity-50"
              >
                {prompt}
              </button>
            ))}
          </div>
        </aside>

        {/* Chat Stream */}
        <section className="lg:col-span-8 rounded-xl border border-white/[0.08] bg-[#111827] flex flex-col min-h-[560px] max-h-[720px]">
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
            {state.aiMessages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-4 py-3.5 text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-[#8B5CF6] text-white'
                      : 'border border-white/[0.08] bg-[#080B14] text-slate-200'
                  }`}
                >
                  {msg.role === 'assistant' && (
                    <div className="mb-2 flex items-center gap-2 text-xs text-[#22D3EE]">
                      <Bot className="h-3.5 w-3.5" />
                      <span>
                        {msg.provider === 'gemini'
                          ? 'Gemini Career Agent'
                          : 'Demo Career Assistant'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums text-slate-500">{msg.timestamp}</span>
                    </div>
                  )}

                  <div className="whitespace-pre-wrap">{msg.content}</div>

                  {msg.suggestedActions && msg.suggestedActions.length > 0 && (
                    <div className="mt-4 pt-3 border-t border-white/[0.08] space-y-2">
                      <p className="text-xs font-medium text-slate-400">
                        Actionable Next Steps (Click to sync into CareerOS)
                      </p>
                      {msg.suggestedActions.map((act, idx) => (
                        <div
                          key={idx}
                          className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-lg border border-white/[0.07] bg-[#111827] px-3 py-2.5"
                        >
                          <div className="min-w-0">
                            <p className="text-xs font-medium text-white">{act.title}</p>
                            <p className="text-xs text-slate-400 mt-0.5">{act.description}</p>
                          </div>
                          <button
                            type="button"
                            disabled={act.added}
                            onClick={() => {
                              applyAISuggestedAction(act);
                              markActionAdded(msg.id, idx);
                              const targetLabel =
                                act.type === 'project'
                                  ? 'Build & Showcase'
                                  : act.type === 'roadmap_task'
                                  ? 'Roadmap'
                                  : "Today's Tasks";
                              showToast('Synced to workspace', `Added "${act.title}" to ${targetLabel}.`);
                            }}
                            className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                              act.added
                                ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                                : 'bg-[#8B5CF6] text-white hover:bg-[#7C3AED]'
                            }`}
                          >
                            {act.added ? (
                              <>
                                <Check className="h-3.5 w-3.5" />
                                Added
                              </>
                            ) : (
                              <>
                                <Plus className="h-3.5 w-3.5" />
                                {act.type === 'project'
                                  ? 'Add Project'
                                  : act.type === 'roadmap_task'
                                  ? 'Add to Roadmap'
                                  : 'Add Task'}
                              </>
                            )}
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Loader2 className="h-4 w-4 animate-spin text-[#8B5CF6]" />
                <span>Generating tailored plan from your CareerOS profile...</span>
              </div>
            )}
          </div>

          <form
            onSubmit={handleSubmit}
            className="border-t border-white/[0.08] p-4 flex items-center gap-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask for a study plan, skill gap audit, project idea, or interview questions..."
              className="flex-1 rounded-lg border border-white/10 bg-[#080B14] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#8B5CF6] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="inline-flex items-center gap-2 rounded-lg bg-[#8B5CF6] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#7C3AED] disabled:opacity-50 transition-colors whitespace-nowrap shrink-0"
            >
              <Send className="h-4 w-4" />
              Send
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
