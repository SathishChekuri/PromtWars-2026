import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Compass } from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { AppRoute } from '../types/careeros';
import { CAREER_PATH_OPTIONS } from '../data/initialData';
import { useCareerOS } from '../context/CareerOSContext';
import { useToast } from '../context/ToastContext';

interface DiscoverPageProps {
  onNavigate: (route: AppRoute) => void;
}

export function DiscoverPage({ onNavigate }: DiscoverPageProps) {
  const { state, updateProfile, addTodayTask } = useCareerOS();
  const { showToast } = useToast();

  const [focus, setFocus] = useState(state.profile.assessmentAnswers.preferredFocus);
  const [weeklyHours, setWeeklyHours] = useState(state.profile.assessmentAnswers.weeklyHours);
  const [level, setLevel] = useState(state.profile.assessmentAnswers.experienceLevel);

  const rankedCareers = useMemo(() => {
    return CAREER_PATH_OPTIONS.map((career) => {
      let adjustment = 0;
      if (focus === 'Backend Architecture' && career.id === 'backend-systems') adjustment += 8;
      if (focus === 'Full Stack Product' && career.id === 'java-fullstack') adjustment += 4;
      if (focus === 'Full Stack Product' && career.id === 'product-fullstack') adjustment += 9;
      if (focus === 'AI Systems' && career.id === 'ai-application') adjustment += 14;
      if (focus === 'Cloud & Platform' && career.id === 'backend-systems') adjustment += 6;
      const adjustedWeeks = Math.max(
        8,
        Math.round((career.timeToReadyWeeks * 16) / Math.max(8, weeklyHours))
      );
      return {
        ...career,
        adjustedScore: Math.min(98, career.matchScore + adjustment),
        adjustedWeeks,
      };
    }).sort((a, b) => b.adjustedScore - a.adjustedScore);
  }, [focus, weeklyHours]);

  const gapChartData = useMemo(() => {
    return state.skills.map((s) => ({
      skill: s.name.split('&')[0].trim(),
      current: s.current,
      gap: Math.max(0, s.target - s.current),
      target: s.target,
    }));
  }, [state.skills]);

  const handleSaveAssessment = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      assessmentAnswers: {
        preferredFocus: focus,
        weeklyHours,
        experienceLevel: level,
      },
      targetTimeline: `${rankedCareers[0].adjustedWeeks} Weeks to Role Ready`,
    });
    showToast(
      'Assessment updated',
      `Top match: ${rankedCareers[0].title} (${rankedCareers[0].adjustedScore}% fit).`
    );
  };

  const handleSelectRole = (title: string, weeks: number) => {
    updateProfile({
      targetRole: title,
      targetTimeline: `${weeks} Weeks to Role Ready`,
    });
    showToast('Target role updated', `CareerOS roadmap and skills now aligned to ${title}.`);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-white/[0.08]">
        <div>
          <p className="text-xs font-medium text-[#22D3EE]">Career Discovery Engine</p>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Assess fit, benchmark gaps, and choose your track
          </h1>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('roadmap')}
          className="inline-flex items-center gap-2 rounded-lg bg-[#8B5CF6] px-4 py-2 text-sm font-medium text-white hover:bg-[#7C3AED] transition-colors whitespace-nowrap shrink-0"
        >
          Open Active Roadmap
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      {/* Assessment + Skill Gap Chart */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <form
          onSubmit={handleSaveAssessment}
          className="lg:col-span-5 rounded-xl border border-white/[0.08] bg-[#111827] p-6 space-y-5"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-white">Career Assessment</h2>
            <Compass className="h-4 w-4 text-[#8B5CF6]" />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-2">
              Preferred Engineering Focus
            </label>
            <div className="grid grid-cols-2 gap-2">
              {(
                ['Backend Architecture', 'Full Stack Product', 'Cloud & Platform', 'AI Systems'] as const
              ).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setFocus(option)}
                  className={`rounded-lg border px-3 py-2 text-xs font-medium text-left transition-colors ${
                    focus === option
                      ? 'border-[#8B5CF6] bg-[#8B5CF6]/15 text-white'
                      : 'border-white/10 bg-[#080B14] text-slate-300 hover:border-white/20'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs mb-2">
              <label htmlFor="weekly-hours" className="font-medium text-slate-300">
                Weekly Study Capacity
              </label>
              <span className="font-mono tabular-nums text-[#22D3EE]">{weeklyHours} hrs / week</span>
            </div>
            <input
              id="weekly-hours"
              type="range"
              min={6}
              max={35}
              value={weeklyHours}
              onChange={(e) => setWeeklyHours(Number(e.target.value))}
              className="w-full accent-[#8B5CF6]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-2">
              Current Experience Level
            </label>
            <div className="flex gap-2">
              {(['Beginner', 'Intermediate', 'Builder'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setLevel(lvl)}
                  className={`flex-1 rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                    level === lvl
                      ? 'border-[#22D3EE] bg-[#22D3EE]/15 text-white'
                      : 'border-white/10 bg-[#080B14] text-slate-300 hover:border-white/20'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-[#8B5CF6] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#7C3AED] transition-colors"
          >
            Recalculate Recommendations
          </button>
        </form>

        <div className="lg:col-span-7 rounded-xl border border-white/[0.08] bg-[#111827] p-6">
          <div className="flex items-center justify-between gap-4 mb-4">
            <div>
              <h2 className="font-display text-lg font-semibold text-white">Skill Gap Analysis</h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Current capability vs. remaining gap to reach target hiring bar
              </p>
            </div>
            <span className="text-xs text-slate-400">Target: {state.profile.targetRole}</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={gapChartData} layout="vertical" margin={{ top: 4, right: 16, left: 20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" horizontal={false} />
                <XAxis type="number" domain={[0, 100]} stroke="#64748b" fontSize={11} />
                <YAxis
                  type="category"
                  dataKey="skill"
                  width={120}
                  stroke="#cbd5e1"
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
                <Bar dataKey="current" stackId="a" name="Current %" fill="#8B5CF6" />
                <Bar dataKey="gap" stackId="a" name="Gap to Target %" fill="#334155" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* Career Recommendations */}
      <section className="space-y-4">
        <div>
          <h2 className="font-display text-xl font-semibold text-white">Recommended Career Paths</h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Ranked from your assessment preferences and current technical proficiency
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {rankedCareers.map((career) => {
            const isSelected = state.profile.targetRole === career.title;
            return (
              <div
                key={career.id}
                className={`rounded-xl border p-6 flex flex-col justify-between transition-colors ${
                  isSelected
                    ? 'border-[#8B5CF6]/60 bg-[#141A2E]'
                    : 'border-white/[0.08] bg-[#111827]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono tabular-nums text-xs text-[#22D3EE]">
                      {career.adjustedScore}% Fit · {career.adjustedWeeks} Weeks Estimated
                    </span>
                    {isSelected && (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-400">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Active Target
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2 font-display text-lg font-semibold text-white">
                    {career.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">{career.summary}</p>

                  <div className="mt-4 space-y-2 text-xs">
                    <p className="text-slate-400">
                      Core Stack:{' '}
                      <span className="text-slate-200">{career.coreStack.join(' · ')}</span>
                    </p>
                    <p className="text-slate-400">
                      Key Gaps:{' '}
                      <span className="text-amber-300">{career.gapSkills.join(' · ')}</span>
                    </p>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => handleSelectRole(career.title, career.adjustedWeeks)}
                    className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                      isSelected
                        ? 'bg-white/10 text-slate-200'
                        : 'bg-[#8B5CF6] text-white hover:bg-[#7C3AED]'
                    }`}
                  >
                    {isSelected ? 'Selected Role' : 'Set as Target Career'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      addTodayTask(
                        `Close gap: ${career.gapSkills[0]}`,
                        'Discover · Gap Plan',
                        '45 min'
                      );
                      showToast('Added gap task', `Added "${career.gapSkills[0]}" to Today's Tasks.`);
                    }}
                    className="text-xs font-medium text-[#C4B5FD] hover:text-white transition-colors"
                  >
                    + Add Top Gap to Today
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Career Comparison Table */}
      <section className="rounded-xl border border-white/[0.08] bg-[#111827] overflow-hidden">
        <div className="px-6 py-4 border-b border-white/[0.08]">
          <h2 className="font-display text-base font-semibold text-white">Career Comparison Matrix</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-white/[0.08] bg-[#0B0F1A] text-xs text-slate-400">
              <tr>
                <th className="px-6 py-3 font-medium">Role Track</th>
                <th className="px-6 py-3 font-medium">Fit Score</th>
                <th className="px-6 py-3 font-medium">Time to Ready</th>
                <th className="px-6 py-3 font-medium">Market Trend</th>
                <th className="px-6 py-3 font-medium">Entry Compensation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {rankedCareers.map((c) => (
                <tr key={c.id} className="hover:bg-white/[0.02]">
                  <td className="px-6 py-3.5 font-medium text-white whitespace-nowrap">{c.title}</td>
                  <td className="px-6 py-3.5 font-mono tabular-nums text-[#22D3EE]">
                    {c.adjustedScore}%
                  </td>
                  <td className="px-6 py-3.5 font-mono tabular-nums text-slate-300">
                    {c.adjustedWeeks} weeks
                  </td>
                  <td className="px-6 py-3.5 text-slate-300">{c.demandTrend}</td>
                  <td className="px-6 py-3.5 font-mono tabular-nums text-slate-300 whitespace-nowrap">
                    {c.entryCompRange}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
