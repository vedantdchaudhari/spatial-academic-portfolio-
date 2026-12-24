import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, Compass } from 'lucide-react';
import { ROUTES_META } from '../data/portfolioData';

export const NotFoundPage: React.FC = () => {
  const location = useLocation();

  return (
    <div className="mx-auto max-w-2xl py-12 text-center">
      <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-8 sm:p-10 shadow-sm">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--accent-orange)]/40 bg-[var(--accent-orange)]/10 text-[var(--accent-orange)]">
          <AlertTriangle className="h-6 w-6" />
        </div>
        <div className="font-mono text-xs uppercase tracking-widest text-[var(--accent-orange)]">
          ERR-404 // ROUTE NOT REGISTERED
        </div>
        <h1 className="mt-2 font-display text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
          Blueprint Coordinate Not Found
        </h1>
        <p className="mt-3 text-sm text-[var(--text-secondary)]">
          No academic module is mounted at{' '}
          <code className="rounded bg-[var(--bg-secondary)] px-1.5 py-0.5 font-mono text-xs text-[var(--accent-cobalt)]">
            {location.pathname}
          </code>
          . Return to the Home index or jump directly to one of the 11 registered routes below.
        </p>

        <div className="mt-6 flex justify-center">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-orange)] px-5 py-2.5 text-sm font-medium text-white hover:bg-[var(--accent-orange-hover)]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Return to Home (/)</span>
          </Link>
        </div>

        <div className="mt-8 border-t border-[var(--border-color)] pt-6 text-left">
          <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase text-[var(--text-muted)]">
            <Compass className="h-3.5 w-3.5" />
            <span>Registered Routes</span>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {ROUTES_META.map((route) => (
              <Link
                key={route.path}
                to={route.path}
                className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-primary)] px-3 py-2 font-mono text-xs text-[var(--text-secondary)] hover:border-[var(--accent-cobalt)] hover:text-[var(--accent-cobalt)]"
              >
                {route.code} · {route.shortLabel}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
