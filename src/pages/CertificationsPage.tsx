import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileBadge2,
  Maximize2,
  RotateCw,
  ShieldCheck,
  X,
} from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { PageHeader } from '../components/PageHeader';

export const CertificationsPage: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const total = CERTIFICATIONS.length;
  const activeCert = CERTIFICATIONS[activeIndex];

  const goPrev = useCallback(() => {
    setIsFlipped(false);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    setIsFlipped(false);
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const bringToFront = (idx: number) => {
    if (idx === activeIndex) {
      setIsFlipped((prev) => !prev);
    } else {
      setIsFlipped(false);
      setActiveIndex(idx);
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') goPrev();
      else if (e.key === 'ArrowRight') goNext();
      else if (e.key === 'Escape' && lightboxOpen) setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goPrev, goNext, lightboxOpen]);

  return (
    <div className="space-y-10">
      <PageHeader
        code="09"
        routePath="/certifications"
        title="Certifications Deck"
        subtitle="Interactive 3D fanned certificate deck. Click any background card to bring it to front, click the front card to flip, or inspect in full-screen lightbox."
        actions={
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsFlipped((f) => !f)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-xs text-[var(--text-primary)] hover:border-[var(--accent-orange)]"
            >
              <RotateCw className="h-3.5 w-3.5" />
              <span>{isFlipped ? 'Show Front' : 'Flip Active Card'}</span>
            </button>
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-cobalt)] px-3 py-1.5 font-mono text-xs text-white hover:opacity-95"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              <span>Full-Screen Lightbox</span>
            </button>
          </div>
        }
      />

      {/* 3D Fanned Certificate Deck */}
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div
            style={{ perspective: 1200 }}
            className="relative mx-auto flex h-[390px] max-w-lg items-center justify-center"
          >
            {CERTIFICATIONS.map((cert, idx) => {
              const offset = idx - activeIndex;
              let rel = offset;
              if (rel > total / 2) rel -= total;
              if (rel < -total / 2) rel += total;

              const isFront = idx === activeIndex;
              const rotateDeg = rel * 8;
              const translateX = rel * 44;
              const translateY = isFront ? -12 : Math.abs(rel) * 12;
              const scale = isFront ? 1.02 : Math.max(0.84, 1 - Math.abs(rel) * 0.08);
              const zIndex = total - Math.abs(rel);

              return (
                <motion.div
                  key={cert.id}
                  onClick={() => bringToFront(idx)}
                  animate={{
                    x: translateX,
                    y: translateY,
                    rotateZ: isFront && isFlipped ? 0 : rotateDeg,
                    rotateY: isFront && isFlipped ? 180 : 0,
                    scale,
                  }}
                  whileHover={isFront ? undefined : { y: translateY - 6 }}
                  transition={{ type: 'spring', stiffness: 210, damping: 22 }}
                  style={{ zIndex, transformStyle: 'preserve-3d' }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      bringToFront(idx);
                    }
                  }}
                  aria-label={`${cert.title}. ${isFront ? 'Click to flip.' : 'Click to bring to front.'}`}
                  className="absolute h-[300px] w-[92%] max-w-[420px] cursor-pointer rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
                >
                  {/* Card Front */}
                  <div
                    style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
                    className={`absolute inset-0 flex flex-col justify-between rounded-2xl border p-6 transition-shadow ${
                      isFront
                        ? 'border-[var(--accent-orange)] bg-[var(--bg-surface)] shadow-2xl'
                        : 'border-[var(--border-color)] bg-[var(--bg-secondary)] shadow-md'
                    }`}
                  >
                    <div>
                      <div className="mb-3 flex items-center justify-between font-mono text-xs">
                        <span className="inline-flex items-center gap-1.5 rounded bg-[var(--accent-cobalt)]/15 px-2.5 py-0.5 text-[var(--accent-cobalt)]">
                          <FileBadge2 className="h-3.5 w-3.5" />
                          {cert.code}
                        </span>
                        <span className="text-[var(--text-muted)]">{cert.issuedDate}</span>
                      </div>
                      <h2 className="font-heading text-lg font-bold text-[var(--text-primary)]">
                        {cert.title}
                      </h2>
                      <p className="mt-1 font-mono text-xs text-[var(--accent-orange)]">
                        {cert.issuer}
                      </p>
                      <p className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {cert.summary}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-[var(--border-color)] pt-3 font-mono text-[11px] text-[var(--text-muted)]">
                      <span>ID: {cert.credentialId}</span>
                      <span className="text-[var(--accent-cobalt)]">
                        {isFront ? 'Click to flip ↻' : 'Click to front ↑'}
                      </span>
                    </div>
                  </div>

                  {/* Card Back */}
                  <div
                    style={{
                      backfaceVisibility: 'hidden',
                      WebkitBackfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)',
                    }}
                    className="absolute inset-0 flex flex-col justify-between rounded-2xl border border-[var(--accent-cobalt)] bg-[var(--bg-secondary)] p-6 shadow-2xl"
                  >
                    <div>
                      <div className="mb-3 flex items-center justify-between font-mono text-xs">
                        <span className="text-[var(--accent-cobalt)]">CREDENTIAL SYLLABUS</span>
                        <span className="text-[var(--text-muted)]">{cert.domain}</span>
                      </div>
                      <h3 className="font-heading text-base font-bold text-[var(--text-primary)]">
                        Verified Competencies
                      </h3>
                      <ul className="mt-3 space-y-2 text-xs text-[var(--text-secondary)]">
                        {cert.competenciesCovered.map((comp) => (
                          <li key={comp} className="flex items-start gap-2">
                            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#10B981]" />
                            <span>{comp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex items-center justify-between border-t border-[var(--border-color)] pt-3">
                      <a
                        href={cert.verificationUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 font-mono text-xs text-[var(--accent-cobalt)] hover:underline"
                      >
                        <ShieldCheck className="h-3.5 w-3.5" />
                        <span>Verify Record</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">
                        Click to flip front
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Previous / Next Navigation */}
          <div className="mt-4 flex items-center justify-center gap-4">
            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={goPrev}
              aria-label="Previous certificate"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-4 py-2 font-mono text-xs text-[var(--text-primary)] hover:border-[var(--accent-cobalt)]"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Previous</span>
            </motion.button>
            <span className="font-mono text-xs text-[var(--text-muted)]">
              {activeIndex + 1} / {total}
            </span>
            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={goNext}
              aria-label="Next certificate"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-4 py-2 font-mono text-xs text-[var(--text-primary)] hover:border-[var(--accent-cobalt)]"
            >
              <span>Next</span>
              <ChevronRight className="h-4 w-4" />
            </motion.button>
          </div>
        </div>

        {/* Active Card Inspector Sidebar */}
        <aside className="space-y-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 lg:col-span-5">
          <div className="font-mono text-xs uppercase tracking-widest text-[var(--accent-orange)]">
            Active Plate // {activeCert.code}
          </div>
          <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
            {activeCert.title}
          </h2>
          <p className="font-mono text-xs text-[var(--accent-cobalt)]">
            {activeCert.issuer} • {activeCert.issuedDate}
          </p>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {activeCert.summary}
          </p>

          <div className="space-y-2 border-t border-[var(--border-color)] pt-4">
            <div className="font-mono text-[11px] uppercase text-[var(--text-muted)]">
              Deck Index (Click to focus)
            </div>
            <div className="grid grid-cols-2 gap-2">
              {CERTIFICATIONS.map((c, idx) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    setIsFlipped(false);
                    setActiveIndex(idx);
                  }}
                  className={`rounded-lg border px-3 py-2 text-left font-mono text-xs transition-colors ${
                    idx === activeIndex
                      ? 'border-[var(--accent-orange)] bg-[var(--accent-orange)]/10 text-[var(--accent-orange)]'
                      : 'border-[var(--border-color)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:border-[var(--accent-cobalt)]'
                  }`}
                >
                  {c.code}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[var(--accent-cobalt)] px-4 py-2 font-mono text-xs text-white hover:opacity-95"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              <span>Inspect in Lightbox</span>
            </button>
            <a
              href={activeCert.verificationUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-primary)] px-4 py-2 font-mono text-xs text-[var(--text-primary)] hover:border-[var(--accent-cobalt)]"
            >
              <span>Verify</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </aside>
      </div>

      {/* Full-Screen Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Certificate Lightbox: ${activeCert.title}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 8 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl rounded-2xl border border-[var(--accent-cobalt)] bg-[var(--bg-surface)] p-6 shadow-2xl sm:p-10"
            >
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close lightbox"
                className="absolute top-4 right-4 rounded-lg border border-[var(--border-color)] p-2 text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="rounded-xl border-2 border-dashed border-[var(--border-color)] bg-[var(--bg-primary)] p-6 sm:p-8">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                  <span className="font-bold text-[var(--accent-orange)]">
                    ARCHIVAL CREDENTIAL SPECIMEN // {activeCert.code}
                  </span>
                  <span className="text-[var(--text-muted)]">
                    Credential ID: {activeCert.credentialId}
                  </span>
                </div>

                <h2 className="font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                  {activeCert.title}
                </h2>
                <p className="mt-2 font-mono text-sm text-[var(--accent-cobalt)]">
                  Issued by {activeCert.issuer} • {activeCert.issuedDate}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {activeCert.summary}
                </p>

                <div className="mt-6 border-t border-[var(--border-color)] pt-4">
                  <div className="mb-2 font-mono text-xs uppercase text-[var(--text-muted)]">
                    Verified Competencies &amp; Scope
                  </div>
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {activeCert.competenciesCovered.map((item) => (
                      <li
                        key={item}
                        className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] px-3 py-2 text-xs text-[var(--text-primary)]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={goPrev}
                    className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-color)] px-3 py-1.5 font-mono text-xs hover:border-[var(--accent-cobalt)]"
                  >
                    <ChevronLeft className="h-4 w-4" /> Prev
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-color)] px-3 py-1.5 font-mono text-xs hover:border-[var(--accent-cobalt)]"
                  >
                    Next <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                <a
                  href={activeCert.verificationUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-orange)] px-4 py-2 font-mono text-xs text-white"
                >
                  <span>External Verification</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
