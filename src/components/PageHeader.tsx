import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { DecryptedText } from './MotionPrimitives';

interface PageHeaderProps {
  code: string;
  routePath: string;
  title: string;
  subtitle: string;
  actions?: React.ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  code,
  routePath,
  title,
  subtitle,
  actions,
}) => {
  return (
    <header className="relative mb-10 pb-7">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded border border-[var(--border-color)] bg-[var(--bg-surface)] px-2.5 py-1 text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-cobalt)] hover:text-[var(--accent-cobalt)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Home</span>
          </Link>
          <span className="font-bold text-[var(--accent-orange)]">
            <DecryptedText text={`SEC-${code}`} />
          </span>
          <span>//</span>
          <span className="text-[var(--accent-cobalt)]">{routePath}</span>
        </div>
        {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
      </div>

      <motion.h1
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: 'easeOut' }}
        className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl"
      >
        {title}
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.06, ease: 'easeOut' }}
        className="mt-3 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
      >
        {subtitle}
      </motion.p>

      {/* Animated blueprint underline drawing */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: 'left center' }}
        className="mt-7 h-px w-full bg-gradient-to-r from-[var(--accent-orange)] via-[var(--accent-cobalt)]/60 to-[var(--border-color)]"
      />
    </header>
  );
};
