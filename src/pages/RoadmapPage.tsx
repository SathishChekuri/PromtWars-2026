import React, { useState } from 'react';
import { CheckCircle2, Circle, Plus, Clock } from 'lucide-react';
import { SkillCategory } from '../types/careeros';
import { useCareerOS } from '../context/CareerOSContext';
import { useToast } from '../context/ToastContext';

export function RoadmapPage() {
  const { state, metrics, toggleRoadmapTask, addRoadmapTask, addTodayTask } = useCareerOS();
  const { showToast } = useToast();

  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');
  const [selectedPhaseId, setSelectedPhaseId] = useState(state.roadmapPhases[0]?.id ?? 'phase-1');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [hours, setHours] = useState(3);
  const [skillCategory, setSkillCategory] = useState<SkillCategory>('Backend');
  const [error, setError] = useState('');

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Please enter a milestone task title.');
      return;
    }
    setError('');
    addRoadmapTask(selectedPhaseId, {
      title: title.trim(),
      description: description.trim() || 'Custom learning and implementation milestone.',
      estimatedHours: Math.max(1, hours),
      skillCategory,
    });
    setTitle('');
    setDescription('');
    showToast('Milestone added', 'Saved to your personalized roadmap.');
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-white/[0.08]">
        <div>
          <p className="text-xs font-medium text-[#22D3EE]">
            Personalized Track · {state.profile.targetRole}
          </p>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Java Full Stack Developer Roadmap
          </h1>
          <p className="mt-1.5 text-sm text-slate-300">
            Checking off tasks updates your Skill Analytics, Weekly Activity, and Dashboard Readiness Score automatically.
          </p>
        </div>

        <div className="flex items-center gap-6 shrink-0">
          <div>
            <p className="text-xs text-slate-400">Overall Completion</p>
            <p className="font-mono tabular-nums text-2xl font-bold text-white">
              {metrics.roadmapProgressPct}%
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-400">Milestones Done</p>
            <p className="font-mono tabular-nums text-2xl font-bold text-[#22D3EE]">
              {metrics.completedRoadmapTasks}/{metrics.totalRoadmapTasks}
            </p>
          </div>
        </div>
      </div>

      {/* Add Task Bar + Filter */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleAddTask}
          className="lg:col-span-8 rounded-xl border border-white/[0.08] bg-[#111827] p-5 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-semibold text-white">Add Roadmap Milestone</h2>
            <span className="text-xs text-slate-400">Persists locally</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Implement Spring Kafka order consumer with DLQ"
                className="w-full rounded-lg border border-white/10 bg-[#080B14] px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#8B5CF6] focus:outline-none"
              />
            </div>
            <select
              value={selectedPhaseId}
              onChange={(e) => setSelectedPhaseId(e.target.value)}
              aria-label="Target phase"
              className="rounded-lg border border-white/10 bg-[#080B14] px-3 py-2 text-sm text-slate-200 focus:border-[#8B5CF6] focus:outline-none"
            >
              {state.roadmapPhases.map((p) => (
                <option key={p.id} value={p.id}>
                  Phase {p.phaseNumber}: {p.title.slice(0, 22)}...
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Acceptance criteria or notes (optional)"
              className="sm:col-span-2 rounded-lg border border-white/10 bg-[#080B14] px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#8B5CF6] focus:outline-none"
            />
            <select
              value={skillCategory}
              onChange={(e) => setSkillCategory(e.target.value as SkillCategory)}
              aria-label="Skill category"
              className="rounded-lg border border-white/10 bg-[#080B14] px-3 py-2 text-sm text-slate-200 focus:border-[#8B5CF6] focus:outline-none"
            >
              <option value="Backend">Backend</option>
              <option value="Frontend">Frontend</option>
              <option value="Data & SQL">Data & SQL</option>
              <option value="DevOps & Cloud">DevOps & Cloud</option>
              <option value="CS Fundamentals">CS Fundamentals</option>
            </select>
            <div className="flex gap-2">
              <input
                type="number"
                min={1}
                max={40}
                value={hours}
                onChange={(e) => setHours(Number(e.target.value))}
                aria-label="Estimated hours"
                className="w-20 rounded-lg border border-white/10 bg-[#080B14] px-2.5 py-2 text-sm font-mono text-white focus:border-[#8B5CF6] focus:outline-none"
              />
              <button
                type="submit"
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#8B5CF6] px-3.5 py-2 text-sm font-medium text-white hover:bg-[#7C3AED] transition-colors whitespace-nowrap"
              >
                <Plus className="h-4 w-4" />
                Add Task
              </button>
            </div>
          </div>
          {error && <p className="text-xs text-rose-400">{error}</p>}
        </form>

        <div className="lg:col-span-4 rounded-xl border border-white/[0.08] bg-[#111827] p-5 flex flex-col justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-slate-400">Filter Milestones</p>
            <div className="mt-2.5 flex items-center gap-1 p-1 rounded-lg bg-[#080B14] border border-white/[0.06]">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'pending', label: 'Remaining' },
                  { id: 'completed', label: 'Completed' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`flex-1 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    filter === tab.id
                      ? 'bg-[#8B5CF6] text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <p className="text-xs text-slate-400 leading-relaxed">
            Tip: Click <span className="text-slate-200">+ Today</span> on any remaining task to schedule it directly on your Dashboard focus list.
          </p>
        </div>
      </div>

      {/* Phases List */}
      <div className="space-y-6">
        {state.roadmapPhases.map((phase) => {
          const total = phase.tasks.length;
          const done = phase.tasks.filter((t) => t.completed).length;
          const pct = total === 0 ? 0 : Math.round((done / total) * 100);

          const visibleTasks = phase.tasks.filter((t) => {
            if (filter === 'pending') return !t.completed;
            if (filter === 'completed') return t.completed;
            return true;
          });

          return (
            <section
              key={phase.id}
              className="rounded-xl border border-white/[0.08] bg-[#111827] p-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.07]">
                <div>
                  <p className="font-mono text-xs text-[#22D3EE]">
                    Phase 0{phase.phaseNumber} · {phase.timeline}
                  </p>
                  <h2 className="mt-1 font-display text-lg font-semibold text-white">
                    {phase.title}
                  </h2>
                  <p className="mt-1 text-sm text-slate-400">{phase.summary}</p>
                </div>

                <div className="sm:text-right shrink-0">
                  <span className="font-mono tabular-nums text-sm font-semibold text-white">
                    {done}/{total} tasks ({pct}%)
                  </span>
                  <div className="mt-2 h-1.5 w-40 rounded-full bg-white/[0.07] overflow-hidden">
                    <div
                      className="h-full bg-[#8B5CF6] transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-4 divide-y divide-white/[0.06]">
                {visibleTasks.length === 0 ? (
                  <p className="py-4 text-sm text-slate-400">
                    No tasks match the current filter in this phase.
                  </p>
                ) : (
                  visibleTasks.map((task) => (
                    <div
                      key={task.id}
                      className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          toggleRoadmapTask(phase.id, task.id);
                          showToast(
                            task.completed ? 'Task reopened' : 'Milestone completed',
                            task.completed
                              ? `Marked "${task.title}" as remaining.`
                              : `Skill analytics & readiness score updated for ${task.skillCategory}.`
                          );
                        }}
                        className="flex items-start gap-3 text-left flex-1 min-w-0 group"
                      >
                        {task.completed ? (
                          <CheckCircle2 className="h-5 w-5 text-emerald-400 mt-0.5 shrink-0" />
                        ) : (
                          <Circle className="h-5 w-5 text-slate-500 group-hover:text-[#8B5CF6] mt-0.5 shrink-0" />
                        )}
                        <div className="min-w-0">
                          <p
                            className={`text-sm font-medium ${
                              task.completed ? 'text-slate-400 line-through' : 'text-white'
                            }`}
                          >
                            {task.title}
                          </p>
                          <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                            {task.description}
                          </p>
                          <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                            <span>{task.skillCategory}</span>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                              <Clock className="h-3 w-3" />
                              {task.estimatedHours}h
                            </span>
                            {task.completedAt && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="text-emerald-400">Done {task.completedAt}</span>
                              </>
                            )}
                          </div>
                        </div>
                      </button>

                      {!task.completed && (
                        <button
                          type="button"
                          onClick={() => {
                            addTodayTask(
                              task.title,
                              `Roadmap · Phase ${phase.phaseNumber}`,
                              `${task.estimatedHours}h`
                            );
                            showToast('Scheduled for today', `Added "${task.title}" to Today's Tasks.`);
                          }}
                          className="self-start sm:self-center rounded-lg border border-white/10 bg-[#080B14] px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-[#8B5CF6]/50 hover:text-white transition-colors whitespace-nowrap shrink-0"
                        >
                          + Today
                        </button>
                      )}
                    </div>
                  ))
                )}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
