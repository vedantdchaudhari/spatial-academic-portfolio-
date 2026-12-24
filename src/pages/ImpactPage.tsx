import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowUpRight,
  BookOpen,
  FlaskConical,
  GraduationCap,
  TrendingUp,
} from 'lucide-react';
import {
  ACADEMIC_MILESTONE_VISUALIZATION,
  COURSES,
  IMPACT_METRIC_SLOTS,
  PROJECTS,
  PUBLICATIONS,
} from '../data/portfolioData';
import { PageHeader } from '../components/PageHeader';
import { RevealSection, TiltCard } from '../components/MotionPrimitives';

const AnimatedNumber: React.FC<{ target: number }> = ({ target }) => {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let frame = 0;
    const totalFrames = 28;
    const id = setInterval(() => {
      frame += 1;
      const progress = Math.min(1, frame / totalFrames);
      setDisplay(Math.round(target * progress));
      if (progress >= 1) clearInterval(id);
    }, 24);
    return () => clearInterval(id);
  }, [target]);

  return <span>{display.toLocaleString()}</span>;
};

export const ImpactPage: React.FC = () => {
  const pubCategories = [
    'Journal Article',
    'Conference Paper',
    'Book Chapter',
    'Preprint / Working Paper',
  ] as const;

  const projectStatuses = ['Active', 'Completed', 'In Review'] as const;
  const courseLevels = ['UG', 'PG', 'Doctoral'] as const;

  return (
    <div className="space-y-10">
      <PageHeader
        code="10"
        routePath="/impact"
        title="Academic Impact"
        subtitle="Structured academic metrics dashboard, scholarly inventory breakdown, and milestone progression visualization. Editable in src/data/portfolioData.ts without invented statistics."
      />

      {/* Verified Metric Placeholders with 3D Tilt */}
      <RevealSection className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[var(--accent-orange)]">
            <Activity className="h-4 w-4" />
            <span>Verified Bibliometric &amp; Impact Slots</span>
          </div>
          <span className="font-mono text-xs text-[var(--text-muted)]">
            Set numeric values in IMPACT_METRIC_SLOTS to animate real counts
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {IMPACT_METRIC_SLOTS.map((slot) => (
            <TiltCard key={slot.id} maxTilt={5} className="rounded-2xl">
              <div className="h-full rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5">
                <div className="font-mono text-[11px] uppercase text-[var(--text-muted)]">
                  {slot.label}
                </div>
                <div className="mt-2 font-display text-2xl font-bold text-[var(--text-primary)]">
                  {slot.value !== null ? (
                    <AnimatedNumber target={slot.value} />
                  ) : (
                    <span className="text-[var(--accent-cobalt)]">{slot.placeholder}</span>
                  )}
                </div>
                <div className="mt-1 font-mono text-[11px] text-[var(--accent-orange)]">
                  {slot.unit}
                </div>
                <p className="mt-2 text-xs text-[var(--text-secondary)]">{slot.note}</p>
              </div>
            </TiltCard>
          ))}
        </div>
      </RevealSection>

      {/* Portfolio Configured Records Overview */}
      <RevealSection className="grid gap-6 md:grid-cols-3">
        <TiltCard maxTilt={4} className="rounded-2xl">
          <div className="h-full rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2 font-mono text-xs uppercase text-[var(--accent-cobalt)]">
                <BookOpen className="h-4 w-4" />
                <span>Publication Overview</span>
              </div>
              <Link
                to="/publications"
                className="inline-flex items-center gap-1 font-mono text-xs text-[var(--accent-orange)] hover:underline"
              >
                <span>Explore</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="mb-4 font-display text-3xl font-bold text-[var(--text-primary)]">
              <AnimatedNumber target={PUBLICATIONS.length} />{' '}
              <span className="font-mono text-xs font-normal text-[var(--text-muted)]">
                template entries
              </span>
            </div>
            <div className="space-y-3">
              {pubCategories.map((cat) => {
                const count = PUBLICATIONS.filter((p) => p.category === cat).length;
                const pct = PUBLICATIONS.length ? (count / PUBLICATIONS.length) * 100 : 0;
                return (
                  <div key={cat}>
                    <div className="mb-1 flex justify-between font-mono text-xs text-[var(--text-secondary)]">
                      <span>{cat}</span>
                      <span>{count}</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-[var(--bg-secondary)]">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.6 }}
                        className="h-full rounded-full bg-[var(--accent-cobalt)]"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </TiltCard>

        <TiltCard maxTilt={4} className="rounded-2xl">
          <div className="h-full rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2 font-mono text-xs uppercase text-[#10B981]">
                <FlaskConical className="h-4 w-4" />
                <span>Research Projects</span>
              </div>
              <Link
                to="/projects"
                className="inline-flex items-center gap-1 font-mono text-xs text-[var(--accent-orange)] hover:underline"
              >
                <span>Lab</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="mb-4 font-display text-3xl font-bold text-[var(--text-primary)]">
              <AnimatedNumber target={PROJECTS.length} />{' '}
              <span className="font-mono text-xs font-normal text-[var(--text-muted)]">
                lab dossiers
              </span>
            </div>
            <div className="space-y-3">
              {projectStatuses.map((status) => {
                const count = PROJECTS.filter((p) => p.status === status).length;
                const pct = PROJECTS.length ? (count / PROJECTS.length) * 100 : 0;
                return (
                  <div key={status}>
                    <div className="mb-1 flex justify-between font-mono text-xs text-[var(--text-secondary)]">
                      <span>{status}</span>
                      <span>{count}</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-[var(--bg-secondary)]">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.6 }}
                        className="h-full rounded-full bg-[#10B981]"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </TiltCard>

        <TiltCard maxTilt={4} className="rounded-2xl">
          <div className="h-full rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2 font-mono text-xs uppercase text-[var(--accent-orange)]">
                <GraduationCap className="h-4 w-4" />
                <span>Teaching Experience</span>
              </div>
              <Link
                to="/teaching"
                className="inline-flex items-center gap-1 font-mono text-xs text-[var(--accent-cobalt)] hover:underline"
              >
                <span>Syllabi</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="mb-4 font-display text-3xl font-bold text-[var(--text-primary)]">
              <AnimatedNumber target={COURSES.length} />{' '}
              <span className="font-mono text-xs font-normal text-[var(--text-muted)]">
                course modules
              </span>
            </div>
            <div className="space-y-3">
              {courseLevels.map((lvl) => {
                const count = COURSES.filter((c) => c.level === lvl).length;
                const pct = COURSES.length ? (count / COURSES.length) * 100 : 0;
                return (
                  <div key={lvl}>
                    <div className="mb-1 flex justify-between font-mono text-xs text-[var(--text-secondary)]">
                      <span>{lvl} Curriculum</span>
                      <span>{count}</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-[var(--bg-secondary)]">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.6 }}
                        className="h-full rounded-full bg-[var(--accent-orange)]"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </TiltCard>
      </RevealSection>

      {/* Academic Milestone Visualization */}
      <RevealSection className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 sm:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[var(--accent-cobalt)]">
            <TrendingUp className="h-4 w-4" />
            <span>Academic Milestone Progression (Qualitative Template)</span>
          </div>
          <span className="font-mono text-xs text-[var(--text-muted)]">
            Replace phase years &amp; descriptors in portfolioData.ts
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          {ACADEMIC_MILESTONE_VISUALIZATION.map((phase, idx) => (
            <div
              key={phase.period}
              className="flex flex-col justify-between rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] p-4"
            >
              <div>
                <div className="font-mono text-xs text-[var(--accent-orange)]">{phase.period}</div>
                <h3 className="mt-1 font-heading text-base font-bold text-[var(--text-primary)]">
                  {phase.label}
                </h3>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">{phase.focus}</p>
              </div>
              <div className="mt-4">
                <div className="flex h-24 items-end rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] p-2">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${phase.activityLevel}%` }}
                    transition={{ duration: 0.55, delay: idx * 0.08 }}
                    className="w-full rounded-md bg-gradient-to-t from-[var(--accent-cobalt)] to-[var(--accent-orange)]"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </RevealSection>
    </div>
  );
};
