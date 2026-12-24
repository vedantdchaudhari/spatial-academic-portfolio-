import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Briefcase, ChevronDown, GraduationCap, Layers, RotateCw } from 'lucide-react';
import { CAREER_MILESTONES } from '../data/portfolioData';
import { CareerMilestone } from '../types/portfolio';
import { PageHeader } from '../components/PageHeader';
import { FlipCard3D } from '../components/MotionPrimitives';

type SwitcherMode = 'all' | 'career' | 'education';

interface TimelineCardProps {
  item: CareerMilestone;
  flipped: boolean;
  expanded: boolean;
  onToggleFlip: () => void;
  onToggleExpand: () => void;
  onActivateYear: () => void;
  isActivePeriod: boolean;
}

const TimelineMilestoneRow = React.forwardRef<HTMLDivElement, TimelineCardProps>(
  (
    {
      item,
      flipped,
      expanded,
      onToggleFlip,
      onToggleExpand,
      onActivateYear,
      isActivePeriod,
    },
    ref,
  ) => {
    const isCareer = item.kind === 'career';

    const frontFace = (
      <div
        className={`flex h-full flex-col justify-between rounded-2xl border bg-[var(--bg-surface)] p-6 shadow-sm transition-colors ${
          isActivePeriod
            ? 'border-[var(--accent-cobalt)]'
            : 'border-[var(--border-color)] hover:border-[var(--accent-cobalt)]/70'
        }`}
      >
        <div>
          <div className="mb-3 flex items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-[11px] font-medium ${
                isCareer
                  ? 'bg-[var(--accent-orange)]/15 text-[var(--accent-orange)]'
                  : 'bg-[var(--accent-cobalt)]/15 text-[var(--accent-cobalt)]'
              }`}
            >
              {isCareer ? (
                <Briefcase className="h-3.5 w-3.5" />
              ) : (
                <GraduationCap className="h-3.5 w-3.5" />
              )}
              {item.statusTag}
            </span>
            <span className="font-mono text-xs text-[var(--text-muted)]">{item.period}</span>
          </div>

          <h3 className="font-heading text-lg font-bold text-[var(--text-primary)]">
            {item.roleOrDegree}
          </h3>
          <p className="mt-1 font-mono text-xs text-[var(--accent-cobalt)]">
            {item.institution} • {item.location}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
            {item.summary}
          </p>
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border-color)] pt-3 font-mono text-[11px] text-[var(--text-muted)]">
          <span>{item.focusArea}</span>
          <span className="inline-flex items-center gap-1 text-[var(--accent-orange)]">
            <RotateCw className="h-3.5 w-3.5" /> Flip Card
          </span>
        </div>
      </div>
    );

    const backFace = (
      <div className="flex h-full flex-col justify-between rounded-2xl border border-[var(--accent-cobalt)] bg-[var(--bg-secondary)] p-6 shadow-md">
        <div>
          <div className="mb-3 flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-cobalt)]">
              Milestone Specification
            </span>
            <span className="font-mono text-[11px] text-[var(--text-muted)]">{item.period}</span>
          </div>

          <h4 className="font-heading text-base font-bold text-[var(--text-primary)]">
            {item.roleOrDegree}
          </h4>

          <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
            {item.details.map((detail, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-orange)]" />
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border-color)] pt-3 font-mono text-[11px] text-[var(--text-muted)]">
          <span>{item.institution}</span>
          <span className="inline-flex items-center gap-1 text-[var(--accent-cobalt)]">
            <RotateCw className="h-3.5 w-3.5" /> Front View
          </span>
        </div>
      </div>
    );

    return (
      <motion.div
        ref={ref}
        layout
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.25 }}
        onMouseEnter={onActivateYear}
        className="relative"
      >
        <motion.span
          aria-hidden="true"
          animate={{ scale: isActivePeriod ? 1.25 : 1 }}
          transition={{ type: 'spring', stiffness: 320, damping: 20 }}
          className={`hidden md:flex absolute -left-10 top-6 h-4 w-4 items-center justify-center rounded-full border-2 border-[var(--bg-primary)] ${
            isCareer ? 'bg-[var(--accent-orange)]' : 'bg-[var(--accent-cobalt)]'
          }`}
        />

        <FlipCard3D
          front={frontFace}
          back={backFace}
          flipped={flipped}
          onToggle={onToggleFlip}
          axis="y"
          heightClass="h-72"
          highlighted={isActivePeriod}
          ariaLabel={`${item.roleOrDegree} at ${item.institution}. Click to flip for details.`}
        />

        {/* Interactive milestone expansion drawer below card */}
        <div className="mt-2">
          <button
            type="button"
            onClick={onToggleExpand}
            aria-expanded={expanded}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-cobalt)] hover:text-[var(--text-primary)]"
          >
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                expanded ? 'rotate-180' : ''
              }`}
            />
            <span>{expanded ? 'Hide Inline Notes' : 'Expand Inline Notes'}</span>
          </button>

          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.22 }}
                className="overflow-hidden"
              >
                <div className="mt-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-4 text-sm text-[var(--text-secondary)]">
                  <div className="mb-2 font-mono text-[11px] uppercase text-[var(--accent-cobalt)]">
                    Focus: {item.focusArea} // {item.period}
                  </div>
                  <ul className="space-y-1.5">
                    {item.details.map((d, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#10B981]" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    );
  },
);
TimelineMilestoneRow.displayName = 'TimelineMilestoneRow';

export const CareerPage: React.FC = () => {
  const [filter, setFilter] = useState<SwitcherMode>('all');
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [activeId, setActiveId] = useState<string>(CAREER_MILESTONES[0]?.id ?? '');

  const visibleMilestones = useMemo(() => {
    if (filter === 'all') return CAREER_MILESTONES;
    return CAREER_MILESTONES.filter((m) => m.kind === filter);
  }, [filter]);

  const activeMilestone =
    visibleMilestones.find((m) => m.id === activeId) ?? visibleMilestones[0];

  const toggleFlip = (id: string) => {
    setActiveId(id);
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleExpand = (id: string) => {
    setActiveId(id);
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const resetAllFlips = () => {
    setFlippedIds({});
    setExpandedIds({});
  };

  return (
    <div className="space-y-10">
      <PageHeader
        code="03"
        routePath="/career"
        title="Career & Education"
        subtitle="Interactive academic progression and educational timeline. Click any milestone card to flip for full specifications or expand inline notes."
        actions={
          <button
            type="button"
            onClick={resetAllFlips}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-xs text-[var(--text-secondary)] hover:border-[var(--accent-cobalt)] hover:text-[var(--text-primary)]"
          >
            <RotateCw className="h-3.5 w-3.5" />
            <span>Reset Flipped Cards</span>
          </button>
        }
      />

      {/* Interactive Career & Education Switcher + Active Year Indicator */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Career and education switcher"
          className="inline-flex rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-1"
        >
          {(
            [
              { id: 'all', label: 'All Milestones', icon: Layers },
              { id: 'career', label: 'Career Progression', icon: Briefcase },
              { id: 'education', label: 'Education History', icon: GraduationCap },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={`relative inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm ${
                  active
                    ? 'text-white'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="career-switcher-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-lg bg-[var(--accent-orange)] shadow-sm"
                  />
                )}
                <Icon className="relative z-10 h-4 w-4" />
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active-year indicator */}
        <div className="flex items-center gap-3 font-mono text-xs">
          {activeMilestone && (
            <AnimatePresence mode="wait">
              <motion.span
                key={activeMilestone.period}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16 }}
                className="rounded-lg border border-[var(--accent-cobalt)]/40 bg-[var(--accent-cobalt)]/10 px-3 py-1.5 text-[var(--accent-cobalt)]"
              >
                Active Period: {activeMilestone.period}
              </motion.span>
            </AnimatePresence>
          )}
          <span className="text-[var(--text-muted)]">
            Showing {visibleMilestones.length} timeline record(s)
          </span>
        </div>
      </div>

      {/* Animated Timeline Drawing + Progressive Milestone Cards */}
      <div className="relative space-y-6 md:pl-12">
        {/* Animated drawing rail */}
        <motion.div
          aria-hidden="true"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: 'top center' }}
          className="pointer-events-none absolute top-4 bottom-4 left-4 hidden w-px bg-gradient-to-b from-[var(--accent-orange)] via-[var(--accent-cobalt)] to-[var(--border-color)] md:block"
        />

        <AnimatePresence mode="popLayout">
          {visibleMilestones.map((item) => (
            <TimelineMilestoneRow
              key={item.id}
              item={item}
              flipped={Boolean(flippedIds[item.id])}
              expanded={Boolean(expandedIds[item.id])}
              onToggleFlip={() => toggleFlip(item.id)}
              onToggleExpand={() => toggleExpand(item.id)}
              onActivateYear={() => setActiveId(item.id)}
              isActivePeriod={activeMilestone?.id === item.id}
            />
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};
