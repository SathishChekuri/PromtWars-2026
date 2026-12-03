import React, { useState } from 'react';
import { Bookmark, ChevronDown, ChevronUp, Search } from 'lucide-react';
import { ApplicationStatus } from '../types/careeros';
import { INTERVIEW_PREP_BANK } from '../data/initialData';
import { useCareerOS } from '../context/CareerOSContext';
import { useToast } from '../context/ToastContext';

const STATUS_OPTIONS: ApplicationStatus[] = [
  'Not Applied',
  'Saved',
  'Applied',
  'Interviewing',
  'Offer',
];

export function JobsPage() {
  const { state, toggleSaveInternship, updateInternshipStatus, addTodayTask } = useCareerOS();
  const { showToast } = useToast();

  const [query, setQuery] = useState('');
  const [workMode, setWorkMode] = useState<'All' | 'Remote' | 'Hybrid' | 'On-site'>('All');
  const [openPrepId, setOpenPrepId] = useState<string | null>(INTERVIEW_PREP_BANK[0]?.id ?? null);

  const filteredJobs = state.internships.filter((job) => {
    const matchesQuery =
      !query.trim() ||
      job.role.toLowerCase().includes(query.toLowerCase()) ||
      job.company.toLowerCase().includes(query.toLowerCase()) ||
      job.skills.some((s) => s.toLowerCase().includes(query.toLowerCase()));
    const matchesMode = workMode === 'All' || job.workMode === workMode;
    return matchesQuery && matchesMode;
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-white/[0.08]">
        <div>
          <p className="text-xs font-medium text-[#22D3EE]">
            Internships & Jobs · Clearly Labeled Demo Listings
          </p>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Explore roles, track applications, and prep interviews
          </h1>
        </div>
        <div className="font-mono tabular-nums text-xs text-slate-300">
          {state.internships.filter((j) => j.status === 'Interviewing').length} Interviewing ·{' '}
          {state.internships.filter((j) => j.saved).length} Saved
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search demo roles, companies, or skills..."
            className="w-full rounded-lg border border-white/10 bg-[#111827] pl-10 pr-4 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#8B5CF6] focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-1 p-1 rounded-xl bg-[#111827] border border-white/[0.08] w-fit">
          {(['All', 'Remote', 'Hybrid', 'On-site'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setWorkMode(mode)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                workMode === mode ? 'bg-[#8B5CF6] text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      {/* Listings & Application Tracker */}
      <section className="space-y-4">
        {filteredJobs.length === 0 ? (
          <div className="rounded-xl border border-dashed border-white/15 bg-[#111827] p-8 text-center text-sm text-slate-400">
            No demo listings match your current search criteria.
          </div>
        ) : (
          filteredJobs.map((job) => (
            <article
              key={job.id}
              className="rounded-xl border border-white/[0.08] bg-[#111827] p-6 space-y-4"
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                <div>
                  <p className="text-xs text-[#22D3EE]">
                    {job.company} · {job.workMode} · {job.location} ·{' '}
                    <span className="font-mono tabular-nums">{job.matchScore}% Stack Match</span>
                  </p>
                  <h2 className="mt-1 font-display text-lg font-semibold text-white">{job.role}</h2>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed max-w-3xl">
                    {job.description}
                  </p>
                  <p className="mt-2 text-xs text-slate-400">
                    Required: {job.skills.join(' · ')} · Compensation: {job.stipend} · Deadline:{' '}
                    {job.deadline}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      toggleSaveInternship(job.id);
                      showToast(
                        job.saved ? 'Removed from saved' : 'Internship saved',
                        job.saved
                          ? `${job.role} removed from Opportunities.`
                          : `${job.role} synced to Opportunities Hub.`
                      );
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                      job.saved
                        ? 'border-[#8B5CF6]/50 bg-[#8B5CF6]/15 text-[#C4B5FD]'
                        : 'border-white/10 bg-[#080B14] text-slate-300 hover:text-white'
                    }`}
                  >
                    <Bookmark className="h-3.5 w-3.5" />
                    {job.saved ? 'Saved' : 'Save Role'}
                  </button>

                  <select
                    value={job.status}
                    onChange={(e) => {
                      const next = e.target.value as ApplicationStatus;
                      updateInternshipStatus(job.id, next);
                      showToast('Application status updated', `${job.role} → ${next}`);
                    }}
                    aria-label={`Application status for ${job.role}`}
                    className="rounded-lg border border-white/10 bg-[#080B14] px-3 py-2 text-xs font-medium text-white focus:border-[#8B5CF6] focus:outline-none"
                  >
                    {STATUS_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        Status: {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="pt-3 border-t border-white/[0.06] flex flex-col sm:flex-row sm:items-center gap-3">
                <input
                  type="text"
                  value={job.notes ?? ''}
                  onChange={(e) => updateInternshipStatus(job.id, job.status, e.target.value)}
                  placeholder="Add application notes, referral contact, or interview dates..."
                  aria-label={`Notes for ${job.role}`}
                  className="flex-1 rounded-lg border border-white/10 bg-[#080B14] px-3 py-1.5 text-xs text-slate-200 placeholder:text-slate-500 focus:border-[#8B5CF6] focus:outline-none"
                />
                {job.appliedDate && (
                  <span className="font-mono tabular-nums text-xs text-slate-400 shrink-0">
                    Applied {job.appliedDate}
                  </span>
                )}
              </div>
            </article>
          ))
        )}
      </section>

      {/* Interview Preparation Bank */}
      <section className="rounded-xl border border-white/[0.08] bg-[#111827] p-6 space-y-4">
        <div className="pb-4 border-b border-white/[0.07]">
          <h2 className="font-display text-lg font-semibold text-white">Interview Preparation</h2>
          <p className="text-xs text-slate-400 mt-0.5">
            High-frequency architecture and full-stack questions for Java & React internship loops
          </p>
        </div>

        <div className="divide-y divide-white/[0.07]">
          {INTERVIEW_PREP_BANK.map((item) => {
            const expanded = openPrepId === item.id;
            return (
              <div key={item.id} className="py-4">
                <button
                  type="button"
                  onClick={() => setOpenPrepId(expanded ? null : item.id)}
                  className="w-full flex items-center justify-between gap-4 text-left"
                >
                  <div>
                    <p className="text-xs text-[#22D3EE]">{item.topic}</p>
                    <p className="mt-1 text-sm font-medium text-white">{item.question}</p>
                  </div>
                  {expanded ? (
                    <ChevronUp className="h-4 w-4 text-slate-400 shrink-0" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-slate-400 shrink-0" />
                  )}
                </button>

                {expanded && (
                  <div className="mt-3 pl-1 space-y-2">
                    <ul className="space-y-1.5 text-xs text-slate-300 list-disc pl-4">
                      {item.keyPoints.map((pt, i) => (
                        <li key={i}>{pt}</li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={() => {
                        addTodayTask(`Drill interview Q: ${item.topic}`, 'Interview Prep', '30 min');
                        showToast('Added to Today', `Scheduled "${item.topic}" review.`);
                      }}
                      className="mt-2 inline-block text-xs font-medium text-[#C4B5FD] hover:text-white"
                    >
                      + Schedule Review in Today&apos;s Tasks
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
