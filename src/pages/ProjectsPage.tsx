import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  Code2,
  ExternalLink,
  FlaskConical,
  Layers,
  X,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { ProjectItem } from '../types/portfolio';
import { PageHeader } from '../components/PageHeader';
import { TiltCard } from '../components/MotionPrimitives';

export const ProjectsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [statusFilter, setStatusFilter] = useState<'All' | ProjectItem['status']>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(() => {
    const id = searchParams.get('project');
    return id ? PROJECTS.find((p) => p.id === id) ?? null : null;
  });

  useEffect(() => {
    const id = searchParams.get('project');
    if (id) {
      const found = PROJECTS.find((p) => p.id === id);
      if (found) setActiveProject(found);
    }
  }, [searchParams]);

  useEffect(() => {
    if (!activeProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveProject(null);
        setSearchParams({}, { replace: true });
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeProject, setSearchParams]);

  const filtered = useMemo(() => {
    if (statusFilter === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.status === statusFilter);
  }, [statusFilter]);

  const openDossier = (proj: ProjectItem) => {
    setActiveProject(proj);
    setSearchParams({ project: proj.id }, { replace: true });
  };

  const closeDossier = () => {
    setActiveProject(null);
    setSearchParams({}, { replace: true });
  };

  return (
    <div className="space-y-8">
      <PageHeader
        code="06"
        routePath="/projects"
        title="Projects Laboratory"
        subtitle="Academic project laboratory documenting experimental prototypes, research methodology, verified outcomes, and external artifacts."
      />

      {/* Animated Status filter */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(['All', 'Active', 'Completed', 'In Review'] as const).map((status) => {
            const active = statusFilter === status;
            return (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`relative rounded-lg border px-3.5 py-1.5 font-mono text-xs transition-colors ${
                  active
                    ? 'border-[var(--accent-orange)] text-white'
                    : 'border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent-cobalt)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="project-status-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-lg bg-[var(--accent-orange)]"
                  />
                )}
                <span className="relative z-10">{status}</span>
              </button>
            );
          })}
        </div>
        <span className="font-mono text-xs text-[var(--text-muted)]">
          Click any laboratory card to inspect full methodology &amp; outcomes
        </span>
      </div>

      {/* 3D Tilt Project Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((proj, idx) => (
          <motion.div
            key={proj.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: idx * 0.05 }}
          >
            <TiltCard maxTilt={6} className="rounded-2xl">
              <div className="flex h-full flex-col justify-between rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 transition-colors hover:border-[var(--accent-cobalt)]">
                <div>
                  <div className="mb-3 flex items-center justify-between font-mono text-xs">
                    <span className="rounded bg-[var(--bg-secondary)] px-2 py-0.5 text-[var(--accent-orange)]">
                      {proj.code}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                        proj.status === 'Active'
                          ? 'bg-[#10B981]/15 text-[#10B981]'
                          : proj.status === 'Completed'
                            ? 'bg-[var(--accent-cobalt)]/15 text-[var(--accent-cobalt)]'
                            : 'bg-[var(--accent-orange)]/15 text-[var(--accent-orange)]'
                      }`}
                    >
                      {proj.status}
                    </span>
                  </div>

                  <h2 className="font-heading text-lg font-bold text-[var(--text-primary)]">
                    {proj.title}
                  </h2>
                  <p className="mt-1 font-mono text-[11px] text-[var(--text-muted)]">
                    {proj.domain} • {proj.timeframe}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {proj.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {proj.toolsAndStack.map((tool) => (
                      <span
                        key={tool}
                        className="rounded border border-[var(--border-color)] bg-[var(--bg-primary)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-2 border-t border-[var(--border-color)] pt-4">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={() => openDossier(proj)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[var(--accent-cobalt)] px-3 py-2 font-mono text-xs font-medium text-white transition-opacity hover:opacity-95"
                  >
                    <FlaskConical className="h-3.5 w-3.5" />
                    <span>Inspect Dossier</span>
                  </motion.button>
                  <a
                    href={proj.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open external demo for ${proj.title}`}
                    className="inline-flex items-center justify-center rounded-lg border border-[var(--border-color)] bg-[var(--bg-primary)] p-2 text-[var(--text-secondary)] hover:border-[var(--accent-orange)] hover:text-[var(--accent-orange)]"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>

      {/* Project Dossier Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeProject.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDossier}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 shadow-2xl sm:p-8"
            >
              <div className="mb-4 flex items-start justify-between gap-4">
                <div>
                  <div className="font-mono text-xs text-[var(--accent-orange)]">
                    {activeProject.code} // {activeProject.status.toUpperCase()}
                  </div>
                  <h2 className="mt-1 font-display text-2xl font-bold text-[var(--text-primary)]">
                    {activeProject.title}
                  </h2>
                  <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
                    {activeProject.domain} • {activeProject.timeframe}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeDossier}
                  aria-label="Close project dossier"
                  className="rounded-lg border border-[var(--border-color)] p-1.5 text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {activeProject.summary}
              </p>

              <div className="mt-6 space-y-5">
                <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] p-4">
                  <div className="mb-2.5 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent-cobalt)]">
                    <Layers className="h-4 w-4" />
                    <span>Research Methodology</span>
                  </div>
                  <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
                    {activeProject.methodology.map((step, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="font-mono text-xs text-[var(--accent-orange)]">
                          0{i + 1}.
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] p-4">
                  <div className="mb-2.5 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#10B981]">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Project Outcomes</span>
                  </div>
                  <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
                    {activeProject.outcomes.map((out, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#10B981]" />
                        <span>{out}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border-color)] pt-5">
                <a
                  href={activeProject.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-orange)] px-4 py-2 text-xs font-medium text-white hover:bg-[var(--accent-orange-hover)]"
                >
                  <span>External Demo</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <a
                  href={activeProject.repositoryUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-color)] bg-[var(--bg-primary)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-cobalt)]"
                >
                  <Code2 className="h-3.5 w-3.5" />
                  <span>Artifact Repository</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
