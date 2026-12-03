import React, { useState } from 'react';
import { CheckCircle2, Copy, Github, Globe, Linkedin, Loader2, Sparkles } from 'lucide-react';
import { useCareerOS } from '../context/CareerOSContext';
import { useToast } from '../context/ToastContext';

interface ResumeSuggestion {
  section: string;
  priority: string;
  recommendation: string;
  exampleRewrite: string;
}

export function IdentityPage() {
  const { state, metrics, aiConfigured, updateProfile } = useCareerOS();
  const { showToast } = useToast();

  const [name, setName] = useState(state.profile.name);
  const [headline, setHeadline] = useState(state.profile.headline);
  const [university, setUniversity] = useState(state.profile.university);
  const [location, setLocation] = useState(state.profile.location);
  const [bio, setBio] = useState(state.profile.bio);
  const [githubUrl, setGithubUrl] = useState(state.profile.githubUrl);
  const [linkedinUrl, setLinkedinUrl] = useState(state.profile.linkedinUrl);
  const [portfolioUrl, setPortfolioUrl] = useState(state.profile.portfolioUrl);
  const [error, setError] = useState('');

  const [reviewLoading, setReviewLoading] = useState(false);
  const [summaryFeedback, setSummaryFeedback] = useState('');
  const [suggestions, setSuggestions] = useState<ResumeSuggestion[]>([]);
  const [reviewProvider, setReviewProvider] = useState<'gemini' | 'demo' | null>(null);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !headline.trim()) {
      setError('Full name and professional headline are required.');
      return;
    }
    setError('');
    updateProfile({
      name: name.trim(),
      headline: headline.trim(),
      university: university.trim(),
      location: location.trim(),
      bio: bio.trim(),
      githubUrl: githubUrl.trim(),
      linkedinUrl: linkedinUrl.trim(),
      portfolioUrl: portfolioUrl.trim(),
    });
    showToast('Identity saved', 'Profile, links, and resume summary updated.');
  };

  const handleAnalyzeResume = async () => {
    setReviewLoading(true);
    try {
      if (aiConfigured) {
        const res = await fetch('/api/ai/resume-review', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            resumeSummary: bio,
            targetRole: state.profile.targetRole,
            skills: state.skills,
            projects: state.projects,
          }),
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || 'Resume analysis failed.');
        }
        setSummaryFeedback(data.summaryFeedback || '');
        setSuggestions(data.suggestions || []);
        setReviewProvider('gemini');
      } else {
        await new Promise((r) => setTimeout(r, 350));
        setSummaryFeedback(
          `Your profile aligns well with ${state.profile.targetRole} roles. Quantifying latency/throughput impact on your active projects and linking live deployments will strengthen recruiter screening.`
        );
        setSuggestions([
          {
            section: 'Professional Summary',
            priority: 'High',
            recommendation: 'Lead with concrete systems metrics and production stack rather than general coursework.',
            exampleRewrite:
              'Final-year CS engineer building fault-tolerant Java 21 & Spring Boot microservices with PostgreSQL, Redis, and React + TypeScript.',
          },
          {
            section: 'Project Proof',
            priority: 'Medium',
            recommendation: 'Add a live deployment URL or architecture diagram to StagePass alongside test coverage stats.',
            exampleRewrite:
              'Engineered concurrent seat-reservation engine with Redis TTL locks preventing 100% of simulated double-bookings under 500 req/s load.',
          },
        ]);
        setReviewProvider('demo');
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Unable to analyze resume.';
      showToast('Resume review error', msg, 'error');
    } finally {
      setReviewLoading(false);
    }
  };

  const handleCopyMarkdownResume = async () => {
    const md = [
      `# ${name}`,
      `${headline} | ${location}`,
      `GitHub: ${githubUrl} | LinkedIn: ${linkedinUrl} | Portfolio: ${portfolioUrl}`,
      '',
      '## Summary',
      bio,
      '',
      '## Technical Skills',
      state.skills.map((s) => `- ${s.name} (${s.current}%)`).join('\n'),
      '',
      '## Engineering Projects',
      ...state.projects.map(
        (p) => `- **${p.title}** (${p.status}) — ${p.summary} [${p.stack.join(', ')}]`
      ),
    ].join('\n');

    try {
      await navigator.clipboard.writeText(md);
      showToast('Resume copied', 'Copied Markdown resume to clipboard.');
    } catch {
      showToast('Copy unavailable', 'Clipboard access was blocked by the browser.', 'error');
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-white/[0.08]">
        <div>
          <p className="text-xs font-medium text-[#22D3EE]">Professional Identity & Resume</p>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Live portfolio synced with your shipped work
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleCopyMarkdownResume}
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#111827] px-3.5 py-2 text-xs font-medium text-slate-100 hover:bg-white/[0.06] transition-colors whitespace-nowrap"
          >
            <Copy className="h-3.5 w-3.5" />
            Copy Markdown Resume
          </button>
          <button
            type="button"
            onClick={handleAnalyzeResume}
            disabled={reviewLoading}
            className="inline-flex items-center gap-2 rounded-lg bg-[#8B5CF6] px-4 py-2 text-xs font-medium text-white hover:bg-[#7C3AED] disabled:opacity-50 transition-colors whitespace-nowrap"
          >
            {reviewLoading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Sparkles className="h-3.5 w-3.5" />
            )}
            Analyze & Suggest Improvements
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Editable Profile Form */}
        <form
          onSubmit={handleSaveProfile}
          className="lg:col-span-6 rounded-xl border border-white/[0.08] bg-[#111827] p-6 space-y-4"
        >
          <h2 className="font-display text-lg font-semibold text-white">Profile & Links</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="id-name" className="block text-xs font-medium text-slate-300 mb-1">
                Full Name
              </label>
              <input
                id="id-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-[#080B14] px-3 py-2 text-sm text-white focus:border-[#8B5CF6] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="id-uni" className="block text-xs font-medium text-slate-300 mb-1">
                University / Institution
              </label>
              <input
                id="id-uni"
                type="text"
                value={university}
                onChange={(e) => setUniversity(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-[#080B14] px-3 py-2 text-sm text-white focus:border-[#8B5CF6] focus:outline-none"
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="id-headline" className="block text-xs font-medium text-slate-300 mb-1">
                Headline
              </label>
              <input
                id="id-headline"
                type="text"
                value={headline}
                onChange={(e) => setHeadline(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-[#080B14] px-3 py-2 text-sm text-white focus:border-[#8B5CF6] focus:outline-none"
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="id-location" className="block text-xs font-medium text-slate-300 mb-1">
                Location
              </label>
              <input
                id="id-location"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-[#080B14] px-3 py-2 text-sm text-white focus:border-[#8B5CF6] focus:outline-none"
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="id-bio" className="block text-xs font-medium text-slate-300 mb-1">
                Resume Summary
              </label>
              <textarea
                id="id-bio"
                rows={3}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-[#080B14] px-3 py-2 text-sm text-white focus:border-[#8B5CF6] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="id-git" className="block text-xs font-medium text-slate-300 mb-1">
                GitHub URL
              </label>
              <input
                id="id-git"
                type="url"
                value={githubUrl}
                onChange={(e) => setGithubUrl(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-[#080B14] px-3 py-2 text-sm text-white focus:border-[#8B5CF6] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="id-li" className="block text-xs font-medium text-slate-300 mb-1">
                LinkedIn URL
              </label>
              <input
                id="id-li"
                type="url"
                value={linkedinUrl}
                onChange={(e) => setLinkedinUrl(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-[#080B14] px-3 py-2 text-sm text-white focus:border-[#8B5CF6] focus:outline-none"
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="id-port" className="block text-xs font-medium text-slate-300 mb-1">
                Portfolio URL
              </label>
              <input
                id="id-port"
                type="url"
                value={portfolioUrl}
                onChange={(e) => setPortfolioUrl(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-[#080B14] px-3 py-2 text-sm text-white focus:border-[#8B5CF6] focus:outline-none"
              />
            </div>
          </div>

          {error && <p className="text-xs text-rose-400">{error}</p>}

          <button
            type="submit"
            className="rounded-lg bg-[#8B5CF6] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#7C3AED] transition-colors"
          >
            Save Identity Changes
          </button>
        </form>

        {/* Live Resume Preview */}
        <div className="lg:col-span-6 rounded-xl border border-white/[0.08] bg-[#111827] p-6 space-y-6">
          <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/[0.08]">
            <div>
              <h2 className="font-display text-xl font-bold text-white">{state.profile.name}</h2>
              <p className="text-sm text-[#22D3EE] mt-0.5">{state.profile.headline}</p>
              <p className="text-xs text-slate-400 mt-1">
                {state.profile.university} · {state.profile.location}
              </p>
            </div>
            <div className="text-right font-mono tabular-nums text-xs text-slate-400">
              Readiness {metrics.readinessScore}%
            </div>
          </div>

          <div className="flex flex-wrap gap-4 text-xs text-slate-300">
            <a href={state.profile.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-white">
              <Github className="h-3.5 w-3.5" /> GitHub
            </a>
            <a href={state.profile.linkedinUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-white">
              <Linkedin className="h-3.5 w-3.5" /> LinkedIn
            </a>
            <a href={state.profile.portfolioUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-white">
              <Globe className="h-3.5 w-3.5" /> Portfolio
            </a>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Summary</h3>
            <p className="mt-1.5 text-sm text-slate-200 leading-relaxed">{state.profile.bio}</p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Verified Skill Matrix
            </h3>
            <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
              {state.skills.map((s) => (
                <div key={s.id} className="flex items-center justify-between text-xs py-1 border-b border-white/[0.05]">
                  <span className="text-slate-200">{s.name}</span>
                  <span className="font-mono tabular-nums text-[#22D3EE]">{s.current}%</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Portfolio Projects (Synced from Build & Showcase)
            </h3>
            <div className="mt-2 space-y-3">
              {state.projects.map((p) => (
                <div key={p.id} className="border-b border-white/[0.05] pb-3 last:border-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-medium text-white">{p.title}</p>
                    <span className="text-xs text-slate-400">{p.status}</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-300">{p.summary}</p>
                  <p className="mt-1 text-xs text-slate-500">{p.stack.join(' · ')}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* AI Resume Improvement Suggestions */}
      {suggestions.length > 0 && (
        <section className="rounded-xl border border-white/[0.08] bg-[#111827] p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-white">
              Resume Improvement Suggestions
            </h2>
            <span className="text-xs text-[#22D3EE]">
              {reviewProvider === 'gemini'
                ? 'Gemini AI Resume Audit'
                : 'Demo Resume Audit (Rule-Based Preview)'}
            </span>
          </div>
          <p className="text-sm text-slate-300">{summaryFeedback}</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {suggestions.map((sug, i) => (
              <div key={i} className="rounded-xl border border-white/[0.07] bg-[#080B14] p-4 space-y-2">
                <p className="text-xs font-medium text-[#22D3EE]">
                  {sug.section} · {sug.priority} Priority
                </p>
                <p className="text-sm text-slate-200">{sug.recommendation}</p>
                <div className="pt-2 border-t border-white/[0.06]">
                  <p className="text-xs text-slate-400">Suggested Rewrite:</p>
                  <p className="mt-1 text-xs text-slate-200 italic">&ldquo;{sug.exampleRewrite}&rdquo;</p>
                  {sug.section.toLowerCase().includes('summary') && (
                    <button
                      type="button"
                      onClick={() => {
                        setBio(sug.exampleRewrite);
                        updateProfile({ bio: sug.exampleRewrite });
                        showToast('Summary applied', 'Updated your resume summary with the suggested rewrite.');
                      }}
                      className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[#C4B5FD] hover:text-white"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Apply Rewrite to Summary
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
