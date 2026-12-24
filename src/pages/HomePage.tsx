import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Compass,
  Cpu,
  Layers,
  MapPin,
  Network,
  Radio,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { PROFILE_DATA, ROUTES_META } from '../data/portfolioData';
import { MagneticButton } from '../components/MagneticButton';
import {
  DecryptedText,
  RevealSection,
  TiltCard,
  useDisablePointerMotion,
} from '../components/MotionPrimitives';

type MorphMode = 'portrait' | 'wireframe' | 'telemetry';

export const HomePage: React.FC = () => {
  const [morphMode, setMorphMode] = useState<MorphMode>('portrait');
  const [isAvatarMorphed, setIsAvatarMorphed] = useState(false);
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });
  const [now, setNow] = useState(() => new Date());
  const disablePointerMotion = useDisablePointerMotion();
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handlePortraitMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disablePointerMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 14;
    setPointerOffset({ x: nx, y: ny });
  };

  const utcTime = now.toISOString().slice(11, 19) + ' UTC';
  const localTime = now.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative grid items-center gap-10 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[var(--border-color)] bg-[var(--bg-surface)] px-3.5 py-1.5 font-mono text-xs shadow-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
            </span>
            <span className="text-[var(--text-primary)]">{PROFILE_DATA.availabilityStatus}</span>
          </motion.div>

          <div className="space-y-3">
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: 0.05 }}
              className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-cobalt)]"
            >
              <DecryptedText
                text={`${PROFILE_DATA.department} • ${PROFILE_DATA.university}`}
              />
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.34, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl"
            >
              {PROFILE_DATA.name}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, delay: 0.16 }}
              className="font-heading text-lg font-medium text-[var(--accent-orange)] sm:text-xl"
            >
              {PROFILE_DATA.title}
            </motion.p>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, delay: 0.22 }}
            className="max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
          >
            {PROFILE_DATA.tagline}
          </motion.p>

          {/* Subtle academic credential badges */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.26 }}
            className="flex flex-wrap gap-2"
          >
            {PROFILE_DATA.researchExpertise.map((area) => (
              <Link
                key={area.id}
                to="/research"
                className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)]/90 px-3 py-1 font-mono text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-cobalt)] hover:text-[var(--accent-cobalt)]"
              >
                {area.title}
              </Link>
            ))}
          </motion.div>

          {/* Magnetic CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, delay: 0.3 }}
            className="flex flex-wrap items-center gap-3 pt-1"
          >
            <MagneticButton to="/research" variant="primary">
              <Network className="h-4 w-4" />
              <span>Explore Research Graph</span>
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton to="/publications" variant="cobalt">
              <BookOpen className="h-4 w-4" />
              <span>Publications Explorer</span>
            </MagneticButton>
            <MagneticButton to="/contact" variant="outline">
              <span>Academic Inquiry</span>
            </MagneticButton>
          </motion.div>

          <div className="flex flex-wrap items-center gap-4 pt-1 font-mono text-xs text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[var(--accent-orange)]" />
              {PROFILE_DATA.location}
            </span>
            <span>ORCID: {PROFILE_DATA.orcidPlaceholder}</span>
          </div>
        </div>

        {/* Interactive Portrait Morph */}
        <div className="lg:col-span-5">
          <div
            onMouseMove={handlePortraitMove}
            onMouseLeave={() => setPointerOffset({ x: 0, y: 0 })}
            className="relative overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-lg"
          >
            <div className="mb-4 flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                Portrait Morph // {isAvatarMorphed ? 'avatar' : morphMode}
              </span>
              <div className="flex rounded-lg border border-[var(--border-color)] bg-[var(--bg-secondary)] p-0.5 font-mono text-[10px]">
                {(['portrait', 'wireframe', 'telemetry'] as MorphMode[]).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setMorphMode(mode)}
                    className={`rounded-md px-2 py-1 capitalize transition-colors ${
                      morphMode === mode
                        ? 'bg-[var(--accent-orange)] text-white'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            <div
              role="button"
              tabIndex={0}
              onClick={() => setIsAvatarMorphed((prev) => !prev)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setIsAvatarMorphed((prev) => !prev);
                }
              }}
              aria-pressed={isAvatarMorphed}
              aria-label="Toggle portrait morph between editorial frame and circular avatar with quick biography"
              className="group relative flex h-72 cursor-pointer items-center justify-center overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
            >
              {/* Emerald status halo when morphed */}
              <motion.div
                aria-hidden="true"
                animate={{
                  opacity: isAvatarMorphed ? 0.55 : 0,
                  scale: isAvatarMorphed ? 1.08 : 0.85,
                }}
                transition={{ duration: 0.35 }}
                className="pointer-events-none absolute h-52 w-52 rounded-full bg-[#10B981]/20 blur-xl"
              />

              {/* Rotating orbital ring */}
              <motion.div
                aria-hidden="true"
                animate={{
                  rotate:
                    prefersReduced || !isAvatarMorphed
                      ? morphMode === 'wireframe'
                        ? 45
                        : 0
                      : 360,
                  scale: isAvatarMorphed ? 1.06 : 0.96,
                  opacity: isAvatarMorphed || morphMode === 'wireframe' ? 1 : 0.55,
                }}
                transition={
                  isAvatarMorphed && !prefersReduced
                    ? {
                        rotate: { repeat: Infinity, duration: 18, ease: 'linear' },
                        scale: { type: 'spring', stiffness: 160, damping: 18 },
                      }
                    : { type: 'spring', stiffness: 140, damping: 18 }
                }
                style={{ x: pointerOffset.x * 0.35, y: pointerOffset.y * 0.35 }}
                className={`pointer-events-none absolute h-56 w-56 rounded-full border border-dashed ${
                  isAvatarMorphed ? 'border-[#10B981]/70' : 'border-[var(--accent-cobalt)]/40'
                }`}
              />

              {/* Morphing Portrait Container: Rectangular Editorial -> Circular Avatar */}
              <motion.div
                animate={{
                  width: isAvatarMorphed ? 176 : 164,
                  height: isAvatarMorphed ? 176 : 212,
                  borderRadius: isAvatarMorphed
                    ? 9999
                    : morphMode === 'wireframe'
                      ? 28
                      : 16,
                  borderColor: isAvatarMorphed ? '#10B981' : 'var(--accent-orange)',
                }}
                transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                style={{ x: pointerOffset.x, y: pointerOffset.y }}
                className="relative z-10 flex flex-col items-center justify-center overflow-hidden border-2 bg-[var(--bg-surface)]/95 p-4 text-center shadow-inner"
              >
                {morphMode === 'portrait' && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center gap-2"
                  >
                    <svg
                      viewBox="0 0 80 80"
                      className={`h-20 w-20 transition-colors ${
                        isAvatarMorphed ? 'text-[#10B981]' : 'text-[var(--accent-cobalt)]'
                      }`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                    >
                      <circle cx="40" cy="28" r="14" />
                      <path d="M16 68c2-14 12-20 24-20s22 6 24 20" />
                      <path d="M8 40h8M64 40h8M40 6v6" strokeDasharray="3 3" />
                    </svg>
                    <span className="font-mono text-[10px] text-[var(--text-secondary)]">
                      {isAvatarMorphed ? '[Circular Avatar Active]' : '[Faculty Portrait Frame]'}
                    </span>
                  </motion.div>
                )}

                {morphMode === 'wireframe' && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center gap-2"
                  >
                    <Layers className="h-14 w-14 text-[var(--accent-orange)]" />
                    <span className="font-mono text-[10px] text-[var(--text-secondary)]">
                      STRUCTURAL SCHEMATIC
                    </span>
                  </motion.div>
                )}

                {morphMode === 'telemetry' && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center gap-2"
                  >
                    <Cpu className="h-14 w-14 text-[#10B981]" />
                    <span className="font-mono text-[10px] text-[var(--text-secondary)]">
                      {PROFILE_DATA.blueprintCode} // ACTIVE
                    </span>
                  </motion.div>
                )}
              </motion.div>

              {/* Corner ticks & interactive hint */}
              <span className="absolute top-2 left-2 font-mono text-[10px] text-[var(--text-muted)]">
                ┌ 00,00
              </span>
              <span className="absolute top-2 right-2 rounded border border-[var(--border-color)] bg-[var(--bg-surface)]/80 px-1.5 py-0.5 font-mono text-[9px] text-[var(--accent-cobalt)]">
                {isAvatarMorphed ? 'Click to reset frame' : 'Click portrait to morph'}
              </span>
              <span className="absolute bottom-2 right-2 font-mono text-[10px] text-[var(--text-muted)]">
                {Math.round(pointerOffset.x)},{Math.round(pointerOffset.y)} ┘
              </span>
            </div>

            {/* Quick-biography reveal panel */}
            <AnimatePresence>
              {isAvatarMorphed && (
                <motion.div
                  initial={{ opacity: 0, height: 0, marginTop: 0 }}
                  animate={{ opacity: 1, height: 'auto', marginTop: 12 }}
                  exit={{ opacity: 0, height: 0, marginTop: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  <div className="rounded-xl border border-[#10B981]/40 bg-[#10B981]/10 p-3.5 text-xs">
                    <div className="mb-1 flex items-center justify-between font-mono text-[10px] uppercase text-[#10B981]">
                      <span className="inline-flex items-center gap-1 font-bold">
                        <UserCheck className="h-3.5 w-3.5" /> Quick Biography Snapshot
                      </span>
                      <Link to="/about" className="underline hover:text-[var(--text-primary)]">
                        Full Profile →
                      </Link>
                    </div>
                    <p className="leading-relaxed text-[var(--text-secondary)]">
                      {PROFILE_DATA.biography[0]}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <p className="mt-3 font-mono text-[11px] text-[var(--text-muted)]">
              {PROFILE_DATA.portraitCaption}
            </p>
          </div>
        </div>
      </section>

      {/* Live Academic Telemetry */}
      <RevealSection>
        <div aria-label="Live Academic Telemetry">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
              <Radio className="h-3.5 w-3.5 text-[#10B981]" />
              <span>Live Academic Telemetry</span>
            </div>
            <span className="font-mono text-xs text-[var(--text-muted)]">
              Real-time session clock &amp; editable institutional status
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-4">
              <div className="font-mono text-[11px] uppercase text-[var(--text-muted)]">
                Local / UTC Sync
              </div>
              <div className="mt-1.5 font-mono text-lg font-bold text-[var(--text-primary)]">
                {localTime}
              </div>
              <div className="mt-0.5 font-mono text-[11px] text-[var(--accent-cobalt)]">
                {utcTime}
              </div>
            </div>

            <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-4">
              <div className="font-mono text-[11px] uppercase text-[var(--text-muted)]">
                Institutional Office
              </div>
              <div className="mt-1.5 font-heading text-base font-semibold text-[var(--text-primary)]">
                {PROFILE_DATA.officeRoom}
              </div>
              <div className="mt-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
                {PROFILE_DATA.officeHours}
              </div>
            </div>

            <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-4">
              <div className="font-mono text-[11px] uppercase text-[var(--text-muted)]">
                Architecture Mode
              </div>
              <div className="mt-1.5 font-heading text-base font-semibold text-[var(--text-primary)]">
                11 Independent Routes
              </div>
              <div className="mt-0.5 font-mono text-[11px] text-[#10B981]">
                Multi-Page SPA Active
              </div>
            </div>

            <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-4">
              <div className="font-mono text-[11px] uppercase text-[var(--text-muted)]">
                Profile Readiness
              </div>
              <div className="mt-1.5 font-heading text-base font-semibold text-[var(--text-primary)]">
                Structured Template
              </div>
              <div className="mt-0.5 font-mono text-[11px] text-[var(--accent-orange)]">
                Edit in src/data/portfolioData.ts
              </div>
            </div>
          </div>
        </div>
      </RevealSection>

      {/* Academic Overview / Multi-Page Directory with 3D Tilt Cards */}
      <RevealSection>
        <div aria-label="Academic Overview">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="mb-1 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[var(--accent-cobalt)]">
                <Compass className="h-3.5 w-3.5" />
                <span>Academic Blueprint Directory</span>
              </div>
              <h2 className="font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                Navigate Independent Academic Modules
              </h2>
            </div>
            <Link
              to="/about"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--accent-orange)] hover:underline"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Read Full Biography</span>
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ROUTES_META.filter((r) => r.path !== '/').map((route) => (
              <TiltCard key={route.path} maxTilt={5} className="rounded-xl">
                <Link
                  to={route.path}
                  className="group flex h-full flex-col justify-between rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 transition-colors hover:border-[var(--accent-cobalt)]"
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between font-mono text-xs">
                      <span className="rounded bg-[var(--bg-secondary)] px-2 py-0.5 text-[var(--accent-orange)]">
                        SEC-{route.code}
                      </span>
                      <span className="text-[var(--text-muted)]">{route.path}</span>
                    </div>
                    <h3 className="font-heading text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-cobalt)]">
                      {route.label}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {route.description}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-[var(--border-color)] pt-3 font-mono text-xs text-[var(--text-muted)]">
                    <span>Key [{route.shortcut}]</span>
                    <span className="inline-flex items-center gap-1 text-[var(--accent-cobalt)] transition-transform group-hover:translate-x-0.5">
                      Open Route <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              </TiltCard>
            ))}
          </div>
        </div>
      </RevealSection>
    </div>
  );
};
