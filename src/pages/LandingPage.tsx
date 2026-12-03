import React, { useState } from 'react';
import {
  ArrowRight,
  Compass,
  Map,
  BookOpen,
  FolderKanban,
  Trophy,
  FileUser,
  Briefcase,
  Bot,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, Tooltip } from 'recharts';
import { AppRoute } from '../types/careeros';
import { useCareerOS } from '../context/CareerOSContext';
import { HERO_WORKSPACE_URL } from '../data/initialData';

interface LandingPageProps {
  onNavigate: (route: AppRoute) => void;
  onOpenAuth: () => void;
}

const BUILDING_BLOCKS: {
  num: string;
  route: AppRoute;
  title: string;
  summary: string;
  outcome: string;
  icon: React.ComponentType<{ className?: string }>;
  spanClass: string;
}[] = [
  {
    num: '01',
    route: 'discover',
    title: 'Career Discovery & Gap Engine',
    summary:
      'Calibrate your engineering track against live target skills and compare compensation, demand growth, and time-to-ready across four paths.',
    outcome: 'Skill Gap Matrix',
    icon: Compass,
    spanClass: 'md:col-span-2',
  },
  {
    num: '02',
    route: 'roadmap',
    title: 'Adaptive Java Full Stack Roadmap',
    summary:
      'Four structured phases with checkable milestones that directly update readiness analytics and weekly study metrics.',
    outcome: 'Live Progress Sync',
    icon: Map,
    spanClass: 'md:col-span-1',
  },
  {
    num: '03',
    route: 'learn',
    title: 'Learn & Upskill Studio',
    summary:
      'Curated Java 21, Spring Boot, PostgreSQL, and React tracks paired with interactive coding drills and dynamic quizzes.',
    outcome: 'AI Explanations',
    icon: BookOpen,
    spanClass: 'md:col-span-1',
  },
  {
    num: '04',
    route: 'projects',
    title: 'Build & Showcase Workspace',
    summary:
      'Turn blueprint architectures into shipped GitHub repositories with milestone tracking that auto-populates your resume portfolio.',
    outcome: 'Portfolio Proof',
    icon: FolderKanban,
    spanClass: 'md:col-span-2',
  },
  {
    num: '05',
    route: 'opportunities',
    title: 'Opportunities Hub',
    summary:
      'Search and bookmark hackathons, open-source cohorts, and technical workshops aligned to your stack.',
    outcome: 'Demo Curated Feed',
    icon: Trophy,
    spanClass: 'md:col-span-1',
  },
  {
    num: '06',
    route: 'identity',
    title: 'Professional Identity & Resume',
    summary:
      'Maintain an ATS-ready engineering resume linked to your real skills, GitHub links, and shipped projects.',
    outcome: 'Instant Review',
    icon: FileUser,
    spanClass: 'md:col-span-1',
  },
  {
    num: '07',
    route: 'jobs',
    title: 'Internships & Application Tracker',
    summary:
      'Explore sample internships, track status from Saved to Interviewing, and drill technical interview prompts.',
    outcome: 'Pipeline & Prep',
    icon: Briefcase,
    spanClass: 'md:col-span-1',
  },
  {
    num: '08',
    route: 'agent',
    title: 'Context-Aware AI Career Agent',
    summary:
      'Ask for tailored study plans, project ideas, or interview drills — then push recommended tasks straight into your roadmap.',
    outcome: 'One-Click Actions',
    icon: Bot,
    spanClass: 'md:col-span-3',
  },
];

export function LandingPage({ onNavigate, onOpenAuth }: LandingPageProps) {
  const { state, metrics, aiConfigured } = useCareerOS();
  const [heroImgError, setHeroImgError] = useState(false);

  return (
    <div className="min-h-screen bg-[#080B14] text-slate-100">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#080B14]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0"
          >
            CareerOS
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300">
            <a href="#preview" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
              Overview
            </a>
            <a href="#modules" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
              Building Blocks
            </a>
            <a href="#workflow" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
              How It Works
            </a>
            <a href="#ai-agent" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
              AI Agent
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className="inline-flex items-center gap-2 rounded-lg bg-[#8B5CF6] px-4 py-2 text-sm font-medium text-white hover:bg-[#7C3AED] transition-colors whitespace-nowrap shrink-0"
            >
              Get Started
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="top" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 pb-16 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-medium text-[#22D3EE] tracking-wide">
              Career Operating System · Built for Student Engineers
            </p>
            <h1
              className="mt-4 font-display font-bold tracking-tight text-white leading-[1.08]"
              style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3.75rem)', textWrap: 'balance' }}
            >
              Stop Guessing. Start Building Your Future.
            </h1>
            <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-slate-300">
              CareerOS connects career discovery, a structured Java Full Stack roadmap, interactive coding practice, shipped projects, and internship applications inside one shared workspace.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('dashboard')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#8B5CF6] px-5 py-3 text-sm font-medium text-white hover:bg-[#7C3AED] transition-colors whitespace-nowrap shrink-0"
              >
                Get Started
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onOpenAuth}
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#111827] px-5 py-3 text-sm font-medium text-slate-100 hover:bg-white/[0.06] transition-colors whitespace-nowrap shrink-0"
              >
                Sign In
              </button>
            </div>

            <div className="mt-8 pt-6 border-t border-white/[0.08] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-400">
              <span>8 Connected Modules</span>
              <span aria-hidden="true">·</span>
              <span>Persistent LocalStorage Sync</span>
              <span aria-hidden="true">·</span>
              <span>{aiConfigured ? 'Gemini AI Active' : 'Gemini + Demo Agent Ready'}</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[300px] overflow-hidden rounded-2xl border border-white/10 bg-[#111827]">
              {!heroImgError ? (
                <img
                  src={HERO_WORKSPACE_URL}
                  alt="Minimalist software engineering workstation displaying system architecture diagrams"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full min-h-[320px] flex-col justify-between bg-gradient-to-br from-[#111827] via-[#0B1020] to-[#1E1B4B] p-8">
                  <div className="text-xs font-mono text-[#22D3EE]">CareerOS Architecture Preview</div>
                  <div>
                    <p className="font-display text-2xl font-semibold text-white">
                      Unified Engineering Workspace
                    </p>
                    <p className="mt-2 text-sm text-slate-300">
                      Roadmap milestones, project repos, and application pipelines synced in real time.
                    </p>
                  </div>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#080B14] via-[#080B14]/75 to-transparent p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-slate-300">Active Demo Workspace</p>
                    <p className="text-sm font-semibold text-white">{state.profile.targetRole}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-300">Live Readiness</p>
                    <p className="font-mono tabular-nums text-lg font-semibold text-[#22D3EE]">
                      {metrics.readinessScore}%
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Dashboard Preview */}
      <section id="preview" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20">
        <div className="rounded-2xl border border-white/[0.08] bg-[#111827] p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-white/[0.08]">
            <div>
              <p className="text-xs font-medium text-[#22D3EE]">Live Workspace Preview</p>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                Every action updates your career telemetry
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#C4B5FD] hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Open Full Dashboard
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-xl border border-white/[0.07] bg-[#080B14] p-4">
              <p className="text-xs text-slate-400">Career Readiness</p>
              <p className="mt-2 font-mono tabular-nums text-2xl font-semibold text-white">
                {metrics.readinessScore}%
              </p>
              <p className="mt-1 text-xs text-slate-400">Weighted across skills & shipped code</p>
            </div>
            <div className="rounded-xl border border-white/[0.07] bg-[#080B14] p-4">
              <p className="text-xs text-slate-400">Roadmap Progress</p>
              <p className="mt-2 font-mono tabular-nums text-2xl font-semibold text-white">
                {metrics.completedRoadmapTasks}/{metrics.totalRoadmapTasks}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                {metrics.roadmapProgressPct}% milestones completed
              </p>
            </div>
            <div className="rounded-xl border border-white/[0.07] bg-[#080B14] p-4">
              <p className="text-xs text-slate-400">Portfolio Projects</p>
              <p className="mt-2 font-mono tabular-nums text-2xl font-semibold text-white">
                {metrics.activeProjectsCount}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                {metrics.shippedProjectsCount} shipped with repo links
              </p>
            </div>
            <div className="rounded-xl border border-white/[0.07] bg-[#080B14] p-4">
              <p className="text-xs text-slate-400">Internship Pipeline</p>
              <p className="mt-2 font-mono tabular-nums text-2xl font-semibold text-white">
                {metrics.activeApplicationsCount}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                {metrics.savedInternshipsCount} saved listings
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 h-56 rounded-xl border border-white/[0.07] bg-[#080B14] p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-slate-300">Weekly Study Velocity (Hours)</span>
                <span className="font-mono tabular-nums text-xs text-[#22D3EE]">
                  {metrics.weeklyHoursTotal}h this week
                </span>
              </div>
              <div className="h-40 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={state.weeklyActivity}>
                    <defs>
                      <linearGradient id="landingVelocity" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.35} />
                        <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis
                      dataKey="day"
                      stroke="#64748b"
                      fontSize={11}
                      tickLine={false}
                      axisLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#111827',
                        borderColor: 'rgba(255,255,255,0.1)',
                        borderRadius: '8px',
                        fontSize: '12px',
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="hours"
                      stroke="#8B5CF6"
                      strokeWidth={2}
                      fill="url(#landingVelocity)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-3">
              <p className="text-xs font-medium text-slate-400">Synchronized Next Actions</p>
              {state.todayTasks.slice(0, 3).map((task) => (
                <div
                  key={task.id}
                  className="flex items-start justify-between gap-3 rounded-xl border border-white/[0.07] bg-[#080B14] px-4 py-3"
                >
                  <div className="flex items-start gap-2.5 min-w-0">
                    <CheckCircle2
                      className={`h-4 w-4 mt-0.5 shrink-0 ${
                        task.completed ? 'text-emerald-400' : 'text-slate-500'
                      }`}
                    />
                    <div className="min-w-0">
                      <p
                        className={`text-sm font-medium truncate ${
                          task.completed ? 'text-slate-400 line-through' : 'text-slate-100'
                        }`}
                      >
                        {task.title}
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {task.category} · {task.durationLabel}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Eight Building Blocks */}
      <section id="modules" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#22D3EE]">System Architecture</p>
          <h2
            className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
            style={{ textWrap: 'balance' }}
          >
            Eight connected building blocks
          </h2>
          <p className="mt-3 text-base text-slate-300">
            Click any module below to jump straight into that workspace with live shared state.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">
          {BUILDING_BLOCKS.map((block) => {
            const Icon = block.icon;
            return (
              <button
                key={block.route}
                type="button"
                onClick={() => onNavigate(block.route)}
                className={`${block.spanClass} group text-left rounded-2xl border border-white/[0.08] bg-[#111827] p-6 hover:border-[#8B5CF6]/50 hover:bg-[#141C2F] transition-colors flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-mono text-slate-400">
                      {block.num}. {block.outcome}
                    </span>
                    <Icon className="h-4 w-4 text-[#8B5CF6] group-hover:text-[#22D3EE] transition-colors shrink-0" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-white">
                    {block.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {block.summary}
                  </p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-[#C4B5FD] group-hover:text-white">
                  Open Module
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* How It Works */}
      <section id="workflow" className="border-y border-white/[0.08] bg-[#0B0F1B] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#22D3EE]">How It Works</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white">
              One continuous feedback loop from learning to offer
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="pt-4 border-t border-white/10">
              <p className="font-mono text-xs text-[#8B5CF6]">01. Calibrate Target Role</p>
              <h3 className="mt-2 font-display text-lg font-semibold text-white">
                Benchmark your skill gaps
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Run the career assessment in Discover to compare your current Java, Spring Boot, SQL, and React proficiency against target hiring standards.
              </p>
            </div>
            <div className="pt-4 border-t border-white/10">
              <p className="font-mono text-xs text-[#8B5CF6]">02. Execute & Ship Projects</p>
              <h3 className="mt-2 font-display text-lg font-semibold text-white">
                Check off roadmap milestones
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Every completed task in Roadmap or coding drill in Learn boosts your skill bars, weekly hours chart, and overall Career Readiness score automatically.
              </p>
            </div>
            <div className="pt-4 border-t border-white/10">
              <p className="font-mono text-xs text-[#8B5CF6]">03. Apply With Verified Proof</p>
              <h3 className="mt-2 font-display text-lg font-semibold text-white">
                Sync portfolio to applications
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Shipped projects flow straight into your Professional Identity resume, ready to attach to saved internships and hackathon submissions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* AI Career Agent Showcase */}
      <section id="ai-agent" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="rounded-2xl border border-white/[0.08] bg-[#111827] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium text-[#22D3EE]">AI Career Agent</p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              Guidance wired directly to your roadmap and projects
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-300">
              Unlike generic chat boxes, the CareerOS Agent inspects your active target role, completed milestones, and upcoming interviews — and generates tasks you can add to your workspace in one click.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('agent')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#8B5CF6] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#7C3AED] transition-colors whitespace-nowrap"
              >
                Launch AI Career Agent
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('discover')}
                className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#080B14] px-4 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/[0.05] transition-colors whitespace-nowrap"
              >
                Take Career Assessment
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-xl border border-white/[0.08] bg-[#080B14] p-5 space-y-4">
            <div className="flex items-center justify-between text-xs text-slate-400 border-b border-white/[0.06] pb-3">
              <span>Context-Aware Prompt Example</span>
              <span className="font-mono text-[#22D3EE]">
                {aiConfigured ? 'Gemini API Connected' : 'Demo Assistant Ready'}
              </span>
            </div>
            <div className="rounded-lg bg-[#111827] p-3.5 text-sm text-slate-200 border border-white/[0.06]">
              &ldquo;Build me a 7-day study sprint to close my Spring Security and Redis gaps before my Atlassian backend interview.&rdquo;
            </div>
            <div className="space-y-2 text-xs text-slate-300 leading-relaxed">
              <p className="font-medium text-white">Actionable Output Generated:</p>
              <div className="flex items-center justify-between rounded-lg border border-white/[0.07] bg-[#111827]/70 px-3 py-2">
                <span>Add: Spring Security 6 JWT Filter Chain</span>
                <span className="text-[#8B5CF6] font-medium">+ Today&apos;s Tasks</span>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-white/[0.07] bg-[#111827]/70 px-3 py-2">
                <span>Add: Distributed Rate Limiter Console</span>
                <span className="text-[#22D3EE] font-medium">+ Build & Showcase</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="border-t border-white/[0.08] py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            <span className="font-display text-sm font-semibold text-white">CareerOS</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>AI-Powered Career Operating System · Sample demo listings labeled clearly</span>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <button type="button" onClick={() => onNavigate('dashboard')} className="hover:text-white transition-colors">
              Dashboard
            </button>
            <button type="button" onClick={() => onNavigate('roadmap')} className="hover:text-white transition-colors">
              Roadmap
            </button>
            <button type="button" onClick={() => onNavigate('projects')} className="hover:text-white transition-colors">
              Projects
            </button>
            <button type="button" onClick={() => onNavigate('agent')} className="hover:text-white transition-colors">
              AI Agent
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
