import React, { useState } from 'react';
import { Bookmark, ExternalLink, Search } from 'lucide-react';
import { useCareerOS } from '../context/CareerOSContext';
import { useToast } from '../context/ToastContext';

const TYPE_FILTERS = ['All', 'Hackathon', 'Competition', 'Workshop', 'Open Source', 'Bookmarked'] as const;

export function OpportunitiesPage() {
  const { state, toggleBookmarkOpportunity, toggleSaveInternship } = useCareerOS();
  const { showToast } = useToast();

  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<(typeof TYPE_FILTERS)[number]>('All');

  const filtered = state.opportunities.filter((item) => {
    const matchesSearch =
      !query.trim() ||
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.organizer.toLowerCase().includes(query.toLowerCase()) ||
      item.focusAreas.some((f) => f.toLowerCase().includes(query.toLowerCase()));

    if (!matchesSearch) return false;
    if (typeFilter === 'Bookmarked') return item.bookmarked;
    if (typeFilter === 'All') return true;
    return item.type === typeFilter;
  });

  const savedInternships = state.internships.filter((job) => job.saved);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-white/[0.08]">
        <div>
          <p className="text-xs font-medium text-[#22D3EE]">
            Opportunities Hub · Sample Demo Listings Clearly Labeled
          </p>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Hackathons, competitions, workshops & open source
          </h1>
        </div>
        <span className="font-mono tabular-nums text-xs text-slate-300">
          {state.opportunities.filter((o) => o.bookmarked).length} Bookmarked · {savedInternships.length} Saved Roles
        </span>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search hackathons, organizers, or tech focus..."
            className="w-full rounded-lg border border-white/10 bg-[#111827] pl-10 pr-4 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#8B5CF6] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#111827] border border-white/[0.08]">
          {TYPE_FILTERS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setTypeFilter(tab)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                typeFilter === tab
                  ? 'bg-[#8B5CF6] text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Opportunities Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-white/15 bg-[#111827] p-8 text-center text-sm text-slate-400">
          No demo opportunities match your current search or filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((opp) => (
            <article
              key={opp.id}
              className="rounded-xl border border-white/[0.08] bg-[#111827] p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <p className="text-xs text-[#22D3EE]">
                    {opp.type} · {opp.organizer} · Deadline {opp.deadline}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      toggleBookmarkOpportunity(opp.id);
                      showToast(
                        opp.bookmarked ? 'Bookmark removed' : 'Opportunity bookmarked',
                        opp.title
                      );
                    }}
                    className={`rounded-lg p-1.5 border transition-colors shrink-0 ${
                      opp.bookmarked
                        ? 'border-[#8B5CF6]/50 bg-[#8B5CF6]/15 text-[#C4B5FD]'
                        : 'border-white/10 bg-[#080B14] text-slate-400 hover:text-white'
                    }`}
                    aria-label={`Bookmark ${opp.title}`}
                  >
                    <Bookmark className="h-4 w-4" />
                  </button>
                </div>

                <h2 className="mt-2 font-display text-lg font-semibold text-white">{opp.title}</h2>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">{opp.description}</p>
                <p className="mt-3 text-xs text-slate-400">
                  Focus: {opp.focusAreas.join(' · ')}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-white/[0.07] flex items-center justify-between gap-3 text-xs">
                <span className="text-slate-300">
                  {opp.location} · {opp.outcome}
                </span>
                <a
                  href={opp.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#C4B5FD] hover:text-white whitespace-nowrap"
                >
                  Details
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Cross-Module Sync: Saved Internships surfaced here */}
      <section className="rounded-xl border border-white/[0.08] bg-[#111827] p-6">
        <div className="flex items-center justify-between pb-4 border-b border-white/[0.07]">
          <div>
            <h2 className="font-display text-lg font-semibold text-white">
              Saved Internships & Roles
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Automatically synced from the Internships & Jobs module (Demo Listings)
            </p>
          </div>
        </div>

        {savedInternships.length === 0 ? (
          <p className="py-5 text-sm text-slate-400">
            No saved internships yet. Bookmark any role in Internships & Jobs to see it tracked here.
          </p>
        ) : (
          <div className="mt-4 divide-y divide-white/[0.06]">
            {savedInternships.map((job) => (
              <div
                key={job.id}
                className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <p className="text-sm font-medium text-white">
                    {job.role} — {job.company}
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Status: {job.status} · {job.location} · Deadline {job.deadline}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    toggleSaveInternship(job.id);
                    showToast('Removed from saved', `${job.role} removed from saved roles.`, 'info');
                  }}
                  className="self-start sm:self-center text-xs font-medium text-slate-400 hover:text-rose-400"
                >
                  Unsave
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
