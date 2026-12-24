import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, ExternalLink, RotateCw, ShieldCheck, Sparkles, X } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolioData';
import { AchievementItem } from '../types/portfolio';
import { PageHeader } from '../components/PageHeader';
import { FlipCard3D } from '../components/MotionPrimitives';

type FlipAxis = 'y' | 'x';

interface SpotlightAwardCardProps {
  item: AchievementItem;
  axis: FlipAxis;
  flipped: boolean;
  isSpotlighted: boolean;
  hasSpotlight: boolean;
  onToggleFlip: () => void;
  onFocusSpotlight: () => void;
}

const SpotlightAwardCard: React.FC<SpotlightAwardCardProps> = ({
  item,
  axis,
  flipped,
  isSpotlighted,
  hasSpotlight,
  onToggleFlip,
  onFocusSpotlight,
}) => {
  const frontFace = (
    <div
      className={`flex h-full flex-col justify-between rounded-2xl border bg-[var(--bg-surface)] p-6 shadow-sm transition-colors ${
        isSpotlighted
          ? 'border-[var(--accent-orange)] ring-2 ring-[var(--accent-orange)]/25'
          : 'border-[var(--border-color)] hover:border-[var(--accent-cobalt)]'
      }`}
    >
      <div>
        <div className="mb-3 flex items-center justify-between font-mono text-xs">
          <span className="inline-flex items-center gap-1.5 rounded bg-[var(--accent-orange)]/15 px-2.5 py-1 text-[var(--accent-orange)]">
            <Award className="h-3.5 w-3.5" />
            {item.category}
          </span>
          <span className="text-[var(--text-muted)]">{item.year}</span>
        </div>

        <h2 className="font-heading text-lg font-bold text-[var(--text-primary)]">
          {item.title}
        </h2>
        <p className="mt-1 font-mono text-xs text-[var(--accent-cobalt)]">{item.issuer}</p>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          {item.summary}
        </p>
      </div>

      <div className="flex items-center justify-between border-t border-[var(--border-color)] pt-3 font-mono text-[11px] text-[var(--text-muted)]">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onFocusSpotlight();
          }}
          className="inline-flex items-center gap-1 text-[var(--accent-cobalt)] hover:underline"
        >
          <Sparkles className="h-3 w-3" />
          <span>{isSpotlighted ? 'Spotlighted' : 'Spotlight'}</span>
        </button>
        <span className="inline-flex items-center gap-1 text-[var(--accent-orange)]">
          <RotateCw className="h-3.5 w-3.5" /> Flip ({axis.toUpperCase()})
        </span>
      </div>
    </div>
  );

  const backFace = (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-[var(--accent-cobalt)] bg-[var(--bg-secondary)] p-6 shadow-md">
      <div>
        <div className="mb-3 flex items-center justify-between font-mono text-xs">
          <span className="text-[var(--accent-cobalt)]">AWARD DOSSIER</span>
          <span className="text-[var(--text-muted)]">{item.year}</span>
        </div>

        <h3 className="font-heading text-base font-bold text-[var(--text-primary)]">
          {item.title}
        </h3>

        <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
          {item.details.map((d, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-orange)]" />
              <span>{d}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex items-center justify-between border-t border-[var(--border-color)] pt-3">
        <a
          href={item.verificationUrl}
          target="_blank"
          rel="noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-cobalt)] px-3 py-1.5 font-mono text-xs text-white hover:opacity-95"
        >
          <ShieldCheck className="h-3.5 w-3.5" />
          <span>{item.verificationLabel}</span>
          <ExternalLink className="h-3 w-3" />
        </a>
        <span className="font-mono text-[11px] text-[var(--text-muted)]">Click to return</span>
      </div>
    </div>
  );

  return (
    <FlipCard3D
      front={frontFace}
      back={backFace}
      flipped={flipped}
      onToggle={() => {
        onFocusSpotlight();
        onToggleFlip();
      }}
      axis={axis}
      heightClass="h-72"
      highlighted={isSpotlighted}
      dimmed={hasSpotlight && !isSpotlighted}
      ariaLabel={`${item.title}. Click to flip along ${axis.toUpperCase()} axis.`}
    />
  );
};

export const AchievementsPage: React.FC = () => {
  const [axis, setAxis] = useState<FlipAxis>('y');
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const [spotlightId, setSpotlightId] = useState<string | null>(null);

  const spotlightItem = ACHIEVEMENTS.find((a) => a.id === spotlightId) ?? null;

  const toggleCard = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-10">
      <PageHeader
        code="08"
        routePath="/achievements"
        title="Achievements & Honors"
        subtitle="Multi-axis 3D interactive award cards with spotlight presentation, chronological achievement timeline, and external verification records."
        actions={
          <div className="flex flex-wrap items-center gap-2">
            {spotlightId && (
              <button
                type="button"
                onClick={() => setSpotlightId(null)}
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] px-2.5 py-1.5 font-mono text-xs text-[var(--text-secondary)] hover:border-[var(--accent-orange)]"
              >
                <X className="h-3.5 w-3.5" />
                <span>Clear Spotlight</span>
              </button>
            )}
            <div className="inline-flex rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] p-1 font-mono text-xs">
              <button
                type="button"
                onClick={() => setAxis('y')}
                className={`rounded-md px-2.5 py-1 transition-colors ${
                  axis === 'y'
                    ? 'bg-[var(--accent-orange)] text-white'
                    : 'text-[var(--text-secondary)]'
                }`}
              >
                Y-Axis Flip
              </button>
              <button
                type="button"
                onClick={() => setAxis('x')}
                className={`rounded-md px-2.5 py-1 transition-colors ${
                  axis === 'x'
                    ? 'bg-[var(--accent-orange)] text-white'
                    : 'text-[var(--text-secondary)]'
                }`}
              >
                X-Axis Flip
              </button>
            </div>
          </div>
        }
      />

      {/* Spotlight Award Details Panel */}
      <AnimatePresence>
        {spotlightItem && (
          <motion.section
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="rounded-2xl border border-[var(--accent-orange)]/60 bg-[var(--bg-surface)] p-6 shadow-md"
          >
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase text-[var(--accent-orange)]">
                <Sparkles className="h-3.5 w-3.5" />
                Spotlight Award Panel // {spotlightItem.year}
              </span>
              <button
                type="button"
                onClick={() => setSpotlightId(null)}
                className="font-mono text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                Dismiss
              </button>
            </div>
            <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
              {spotlightItem.title}
            </h2>
            <p className="mt-1 font-mono text-xs text-[var(--accent-cobalt)]">
              {spotlightItem.issuer} • {spotlightItem.category}
            </p>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {spotlightItem.details.map((d, i) => (
                <li
                  key={i}
                  className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-primary)] px-3 py-2 text-xs text-[var(--text-secondary)]"
                >
                  {d}
                </li>
              ))}
            </ul>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Multi-axis 3D flip cards with Spotlight focus */}
      <section className="grid gap-6 md:grid-cols-2">
        {ACHIEVEMENTS.map((item) => (
          <SpotlightAwardCard
            key={item.id}
            item={item}
            axis={axis}
            flipped={Boolean(flippedIds[item.id])}
            isSpotlighted={spotlightId === item.id}
            hasSpotlight={Boolean(spotlightId)}
            onToggleFlip={() => toggleCard(item.id)}
            onFocusSpotlight={() => setSpotlightId(item.id)}
          />
        ))}
      </section>

      {/* Achievement Timeline with interactive spotlight navigation */}
      <section className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 sm:p-8">
        <div className="mb-6 font-mono text-xs uppercase tracking-widest text-[var(--accent-cobalt)]">
          Chronological Achievement Timeline (Click entry to spotlight)
        </div>
        <div className="relative space-y-5 pl-9 before:absolute before:top-2 before:bottom-2 before:left-3 before:w-px before:bg-[var(--border-color)]">
          {ACHIEVEMENTS.map((item) => {
            const active = spotlightId === item.id;
            return (
              <div
                key={item.id}
                className="relative flex flex-wrap items-center justify-between gap-3"
              >
                <span
                  aria-hidden="true"
                  className={`absolute -left-7 top-1.5 h-3 w-3 rounded-full transition-transform ${
                    active
                      ? 'scale-125 bg-[var(--accent-cobalt)]'
                      : 'bg-[var(--accent-orange)]'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setSpotlightId(item.id)}
                  className="text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)] rounded-lg p-1 -m-1"
                >
                  <div className="font-mono text-xs text-[var(--text-muted)]">
                    {item.year} • {item.category}
                  </div>
                  <div
                    className={`font-heading text-base font-bold transition-colors ${
                      active ? 'text-[var(--accent-orange)]' : 'text-[var(--text-primary)]'
                    }`}
                  >
                    {item.title}
                  </div>
                  <div className="text-xs text-[var(--text-secondary)]">{item.issuer}</div>
                </button>
                <a
                  href={item.verificationUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-primary)] px-3 py-1.5 font-mono text-xs text-[var(--accent-cobalt)] hover:border-[var(--accent-cobalt)]"
                >
                  <span>Verify</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
