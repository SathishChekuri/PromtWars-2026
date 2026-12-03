import React, { useState } from 'react';
import {
  CheckCircle2,
  Circle,
  ExternalLink,
  FolderPlus,
  Github,
  Trash2,
} from 'lucide-react';
import { ProjectItem } from '../types/careeros';
import { RECOMMENDED_PROJECT_TEMPLATES } from '../data/initialData';
import { useCareerOS } from '../context/CareerOSContext';
import { useToast } from '../context/ToastContext';

export function ProjectsPage() {
  const { state, addProject, toggleProjectMilestone, updateProjectStatus, deleteProject } =
    useCareerOS();
  const { showToast } = useToast();

  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [stackInput, setStackInput] = useState('Java 21, Spring Boot, PostgreSQL, React');
  const [githubUrl, setGithubUrl] = useState('');
  const [deployUrl, setDeployUrl] = useState('');
  const [milestoneText, setMilestoneText] = useState(
    'Design schema & API contract\nImplement core backend service\nBuild frontend & deploy'
  );
  const [error, setError] = useState('');

  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !summary.trim()) {
      setError('Project title and summary are required.');
      return;
    }
    setError('');
    const stack = stackInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const milestones = milestoneText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line, i) => ({
        id: `pm-${Date.now()}-${i}`,
        title: line,
        done: false,
      }));

    addProject({
      title: title.trim(),
      summary: summary.trim(),
      status: 'Planning',
      stack: stack.length > 0 ? stack : ['Java 21', 'Spring Boot'],
      githubUrl: githubUrl.trim(),
      deployUrl: deployUrl.trim(),
      milestones,
    });

    setTitle('');
    setSummary('');
    setGithubUrl('');
    setDeployUrl('');
    showToast('Project created', 'Synced to Build & Showcase and Professional Identity.');
  };

  const handleAdoptTemplate = (tpl: (typeof RECOMMENDED_PROJECT_TEMPLATES)[number]) => {
    addProject({
      title: tpl.title,
      summary: tpl.summary,
      status: 'Planning',
      stack: tpl.stack,
      githubUrl: '',
      deployUrl: '',
      milestones: tpl.milestones.map((m, idx) => ({
        id: `pm-${Date.now()}-${idx}`,
        title: m,
        done: false,
      })),
    });
    showToast('Blueprint added', `"${tpl.title}" is now in your active workspace.`);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-white/[0.08]">
        <div>
          <p className="text-xs font-medium text-[#22D3EE]">Build & Showcase</p>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Ship proof-of-work engineering projects
          </h1>
          <p className="mt-1 text-sm text-slate-300">
            Projects created here automatically populate your Professional Identity resume and Dashboard readiness score.
          </p>
        </div>
        <span className="font-mono tabular-nums text-xs text-slate-300">
          {state.projects.filter((p) => p.status === 'Shipped').length} Shipped · {state.projects.length} Total
        </span>
      </div>

      {/* Add Project Form + Recommended Blueprints */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <form
          onSubmit={handleAddProject}
          className="lg:col-span-7 rounded-xl border border-white/[0.08] bg-[#111827] p-6 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-white">Add New Project</h2>
            <FolderPlus className="h-4 w-4 text-[#8B5CF6]" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="sm:col-span-2">
              <label htmlFor="proj-title" className="block text-xs font-medium text-slate-300 mb-1">
                Project Title
              </label>
              <input
                id="proj-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Distributed Job Queue & Worker Monitor"
                className="w-full rounded-lg border border-white/10 bg-[#080B14] px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#8B5CF6] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="proj-summary" className="block text-xs font-medium text-slate-300 mb-1">
                Architecture Summary
              </label>
              <textarea
                id="proj-summary"
                rows={2}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="Describe the engineering problem, core architecture, and measurable outcome."
                className="w-full rounded-lg border border-white/10 bg-[#080B14] px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#8B5CF6] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="proj-stack" className="block text-xs font-medium text-slate-300 mb-1">
                Technology Stack (comma-separated)
              </label>
              <input
                id="proj-stack"
                type="text"
                value={stackInput}
                onChange={(e) => setStackInput(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-[#080B14] px-3.5 py-2 text-sm text-white focus:border-[#8B5CF6] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="proj-git" className="block text-xs font-medium text-slate-300 mb-1">
                GitHub Repository URL
              </label>
              <input
                id="proj-git"
                type="url"
                value={githubUrl}
                onChange={(e) => setGithubUrl(e.target.value)}
                placeholder="https://github.com/username/repo"
                className="w-full rounded-lg border border-white/10 bg-[#080B14] px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#8B5CF6] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="proj-live" className="block text-xs font-medium text-slate-300 mb-1">
                Deployment URL (optional)
              </label>
              <input
                id="proj-live"
                type="url"
                value={deployUrl}
                onChange={(e) => setDeployUrl(e.target.value)}
                placeholder="https://demo.vercel.app"
                className="w-full rounded-lg border border-white/10 bg-[#080B14] px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#8B5CF6] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="proj-milestones" className="block text-xs font-medium text-slate-300 mb-1">
                Milestones (one per line)
              </label>
              <textarea
                id="proj-milestones"
                rows={3}
                value={milestoneText}
                onChange={(e) => setMilestoneText(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-[#080B14] px-3.5 py-2 text-xs text-slate-200 focus:border-[#8B5CF6] focus:outline-none"
              />
            </div>
          </div>

          {error && <p className="text-xs text-rose-400">{error}</p>}

          <button
            type="submit"
            className="rounded-lg bg-[#8B5CF6] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#7C3AED] transition-colors"
          >
            Add to Project Workspace
          </button>
        </form>

        <div className="lg:col-span-5 rounded-xl border border-white/[0.08] bg-[#111827] p-6 space-y-4">
          <div>
            <h2 className="font-display text-lg font-semibold text-white">Recommended Blueprints</h2>
            <p className="text-xs text-slate-400 mt-0.5">
              High-signal projects aligned with {state.profile.targetRole} interviews
            </p>
          </div>

          <div className="divide-y divide-white/[0.07]">
            {RECOMMENDED_PROJECT_TEMPLATES.map((tpl) => (
              <div key={tpl.title} className="py-4 first:pt-1 last:pb-0 space-y-2">
                <p className="text-sm font-semibold text-white">{tpl.title}</p>
                <p className="text-xs text-slate-300 leading-relaxed">{tpl.summary}</p>
                <p className="text-xs text-slate-500">{tpl.stack.join(' · ')}</p>
                <button
                  type="button"
                  onClick={() => handleAdoptTemplate(tpl)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C4B5FD] hover:text-white transition-colors"
                >
                  + Start Blueprint in Workspace
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Active Workspace Projects */}
      <section className="space-y-4">
        <h2 className="font-display text-xl font-semibold text-white">Project Workspace</h2>

        {state.projects.length === 0 ? (
          <div className="rounded-xl border border-dashed border-white/15 bg-[#111827] p-8 text-center text-sm text-slate-400">
            No projects in your workspace yet. Add a project above or adopt a recommended blueprint.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {state.projects.map((proj) => {
              const doneCount = proj.milestones.filter((m) => m.done).length;
              return (
                <article
                  key={proj.id}
                  className="rounded-xl border border-white/[0.08] bg-[#111827] p-6 flex flex-col justify-between space-y-5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-mono text-[#22D3EE]">
                          {proj.status} · {doneCount}/{proj.milestones.length} milestones
                        </p>
                        <h3 className="mt-1 font-display text-lg font-semibold text-white">
                          {proj.title}
                        </h3>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <select
                          value={proj.status}
                          onChange={(e) =>
                            updateProjectStatus(proj.id, e.target.value as ProjectItem['status'])
                          }
                          aria-label={`Status for ${proj.title}`}
                          className="rounded-lg border border-white/10 bg-[#080B14] px-2.5 py-1 text-xs text-slate-200 focus:border-[#8B5CF6] focus:outline-none"
                        >
                          <option value="Planning">Planning</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Shipped">Shipped</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => {
                            deleteProject(proj.id);
                            showToast('Project removed', `${proj.title} deleted from workspace.`, 'info');
                          }}
                          className="p-1.5 text-slate-500 hover:text-rose-400 transition-colors"
                          aria-label={`Delete ${proj.title}`}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    <p className="mt-2 text-sm text-slate-300 leading-relaxed">{proj.summary}</p>
                    <p className="mt-2 text-xs text-slate-400">{proj.stack.join(' · ')}</p>

                    <div className="mt-4 pt-4 border-t border-white/[0.07] space-y-2">
                      {proj.milestones.map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => toggleProjectMilestone(proj.id, m.id)}
                          className="w-full flex items-start gap-2.5 text-left group"
                        >
                          {m.done ? (
                            <CheckCircle2 className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" />
                          ) : (
                            <Circle className="h-4 w-4 text-slate-500 group-hover:text-[#8B5CF6] mt-0.5 shrink-0" />
                          )}
                          <span
                            className={`text-xs leading-relaxed ${
                              m.done ? 'text-slate-500 line-through' : 'text-slate-200'
                            }`}
                          >
                            {m.title}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/[0.07] flex flex-wrap items-center gap-4 text-xs">
                    {proj.githubUrl ? (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-slate-200 hover:text-white"
                      >
                        <Github className="h-3.5 w-3.5" />
                        Repository
                      </a>
                    ) : (
                      <span className="text-slate-500">GitHub URL not linked yet</span>
                    )}
                    {proj.deployUrl && (
                      <a
                        href={proj.deployUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#22D3EE] hover:text-white"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Live Deployment
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
