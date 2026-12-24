import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useSearchParams } from 'react-router-dom';
import {
  BookOpen,
  Calendar,
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  FileText,
  ListFilter,
  Search,
  X,
} from 'lucide-react';
import { PUBLICATIONS } from '../data/portfolioData';
import { CitationStyle, PublicationCategory, PublicationItem } from '../types/portfolio';
import { PageHeader } from '../components/PageHeader';
import { TiltCard } from '../components/MotionPrimitives';

const CATEGORIES: ('All' | PublicationCategory)[] = [
  'All',
  'Journal Article',
  'Conference Paper',
  'Book Chapter',
  'Preprint / Working Paper',
];

const CITATION_STYLES: CitationStyle[] = ['APA', 'IEEE', 'MLA', 'BibTeX'];

function formatCitation(pub: PublicationItem, style: CitationStyle): string {
  switch (style) {
    case 'APA':
      return `${pub.authors} (${pub.year}). ${pub.title}. ${pub.venue}. https://doi.org/${pub.doi}`;
    case 'IEEE':
      return `${pub.authors}, "${pub.title}," in ${pub.venue}, ${pub.year}, doi: ${pub.doi}.`;
    case 'MLA':
      return `${pub.authors}. "${pub.title}." ${pub.venue}, ${pub.year}. DOI: ${pub.doi}.`;
    case 'BibTeX':
      return `@article{${pub.id},\n  author = {${pub.authors}},\n  title = {${pub.title}},\n  journal = {${pub.venue}},\n  year = {${pub.year}},\n  doi = {${pub.doi}}\n}`;
  }
}

export const PublicationsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(() => searchParams.get('q') || '');
  const [category, setCategory] = useState<'All' | PublicationCategory>('All');
  const [citationStyle, setCitationStyle] = useState<CitationStyle>('APA');
  const [viewMode, setViewMode] = useState<'cards' | 'timeline'>('cards');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [searchFocused, setSearchFocused] = useState(false);
  const [expandedAbstracts, setExpandedAbstracts] = useState<Record<string, boolean>>({});
  const [drawerPub, setDrawerPub] = useState<PublicationItem | null>(null);

  useEffect(() => {
    if (!drawerPub) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerPub(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerPub]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PUBLICATIONS.filter((p) => {
      const catMatch = category === 'All' || p.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        p.id.toLowerCase().includes(q) ||
        p.title.toLowerCase().includes(q) ||
        p.authors.toLowerCase().includes(q) ||
        p.venue.toLowerCase().includes(q) ||
        p.doi.toLowerCase().includes(q) ||
        p.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [query, category]);

  const handleCopy = async (pub: PublicationItem, styleOverride?: CitationStyle) => {
    const style = styleOverride ?? citationStyle;
    const text = formatCitation(pub, style);
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = document.createElement('textarea');
      area.value = text;
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
    }
    setCopiedId(pub.id);
    setToastMessage(`${style} citation copied for ${pub.id.toUpperCase()}`);
    setTimeout(() => {
      setCopiedId((prev) => (prev === pub.id ? null : prev));
      setToastMessage(null);
    }, 2400);
  };

  const toggleAbstract = (id: string) => {
    setExpandedAbstracts((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-8">
      <PageHeader
        code="05"
        routePath="/publications"
        title="Publications Explorer"
        subtitle="Searchable scholarly archive with animated category filters, DOI references, dynamic citation formatting (APA, IEEE, MLA, BibTeX), detail drawer, and timeline mode."
        actions={
          <div className="inline-flex rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] p-1 font-mono text-xs">
            <button
              type="button"
              onClick={() => setViewMode('cards')}
              className={`rounded-md px-2.5 py-1 transition-colors ${
                viewMode === 'cards'
                  ? 'bg-[var(--accent-cobalt)] text-white'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              Explorer
            </button>
            <button
              type="button"
              onClick={() => setViewMode('timeline')}
              className={`rounded-md px-2.5 py-1 transition-colors ${
                viewMode === 'timeline'
                  ? 'bg-[var(--accent-cobalt)] text-white'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              Timeline
            </button>
          </div>
        }
      />

      {/* Search with focus animation + Citation Style Selector */}
      <div className="grid gap-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-4 sm:p-5 lg:grid-cols-12">
        <motion.div
          animate={{
            boxShadow: searchFocused
              ? '0 0 0 3px rgba(37, 99, 235, 0.16)'
              : '0 0 0 0px rgba(37, 99, 235, 0)',
          }}
          transition={{ duration: 0.18 }}
          className="relative rounded-xl lg:col-span-7"
        >
          <Search
            className={`pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 transition-colors ${
              searchFocused ? 'text-[var(--accent-cobalt)]' : 'text-[var(--text-muted)]'
            }`}
          />
          <input
            type="text"
            value={query}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            onChange={(e) => {
              const val = e.target.value;
              setQuery(val);
              if (val) setSearchParams({ q: val }, { replace: true });
              else setSearchParams({}, { replace: true });
            }}
            placeholder="Search by title, author, venue, keyword, or DOI..."
            aria-label="Search publications"
            className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] py-2.5 pr-4 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-cobalt)] focus:outline-none"
          />
        </motion.div>

        <div className="flex flex-wrap items-center justify-between gap-2 lg:col-span-5">
          <span className="font-mono text-xs text-[var(--text-muted)]">Citation Style:</span>
          <div
            role="group"
            aria-label="Citation style selector"
            className="inline-flex rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] p-1 font-mono text-xs"
          >
            {CITATION_STYLES.map((style) => {
              const active = citationStyle === style;
              return (
                <button
                  key={style}
                  type="button"
                  onClick={() => setCitationStyle(style)}
                  className={`relative rounded-lg px-2.5 py-1.5 transition-colors ${
                    active
                      ? 'text-white'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="citation-style-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-lg bg-[var(--accent-orange)]"
                    />
                  )}
                  <span className="relative z-10">{style}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Animated Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <ListFilter className="h-4 w-4 text-[var(--text-muted)]" />
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`relative rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors ${
                  active
                    ? 'border-[var(--accent-cobalt)] text-white'
                    : 'border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent-cobalt)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="pub-category-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-lg bg-[var(--accent-cobalt)]"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>
        <span className="font-mono text-xs text-[var(--text-muted)]">
          {filtered.length} of {PUBLICATIONS.length} records
        </span>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[var(--border-color)] bg-[var(--bg-surface)] p-10 text-center">
          <p className="font-heading text-base font-semibold text-[var(--text-primary)]">
            No matching publications found
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategory('All');
              setSearchParams({}, { replace: true });
            }}
            className="mt-3 rounded-lg bg-[var(--accent-orange)] px-4 py-2 font-mono text-xs text-white"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div
          className={
            viewMode === 'timeline'
              ? 'relative space-y-6 pl-11'
              : 'space-y-5'
          }
        >
          {viewMode === 'timeline' && (
            <motion.div
              aria-hidden="true"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.45 }}
              style={{ transformOrigin: 'top center' }}
              className="pointer-events-none absolute top-4 bottom-4 left-4 w-px bg-gradient-to-b from-[var(--accent-orange)] via-[var(--accent-cobalt)] to-[var(--border-color)]"
            />
          )}

          {filtered.map((pub, idx) => {
            const formatted = formatCitation(pub, citationStyle);
            const copied = copiedId === pub.id;
            const abstractExpanded = Boolean(expandedAbstracts[pub.id]);

            return (
              <motion.div
                key={pub.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: idx * 0.05 }}
                className="relative"
              >
                {viewMode === 'timeline' && (
                  <span
                    aria-hidden="true"
                    className="absolute -left-9 top-7 z-10 h-4 w-4 rounded-full border-2 border-[var(--bg-primary)] bg-[var(--accent-orange)]"
                  />
                )}

                <TiltCard maxTilt={3} className="rounded-2xl">
                  <article className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 transition-colors hover:border-[var(--accent-cobalt)]">
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                        <span className="rounded bg-[var(--accent-cobalt)]/12 px-2.5 py-0.5 text-[var(--accent-cobalt)]">
                          {pub.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[var(--text-muted)]">
                          <Calendar className="h-3.5 w-3.5" />
                          {pub.year}
                        </span>
                      </div>
                      <span className="font-mono text-xs text-[var(--text-muted)]">
                        Impact: {pub.citationsPlaceholder}
                      </span>
                    </div>

                    <h2 className="font-heading text-lg font-bold text-[var(--text-primary)] sm:text-xl">
                      {pub.title}
                    </h2>
                    <p className="mt-1.5 text-sm font-medium text-[var(--text-secondary)]">
                      {pub.authors}
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-[var(--accent-orange)]">
                      {pub.venue}
                    </p>

                    {/* Expandable Abstract Section */}
                    <div className="mt-3">
                      <button
                        type="button"
                        onClick={() => toggleAbstract(pub.id)}
                        aria-expanded={abstractExpanded}
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--accent-cobalt)] hover:underline"
                      >
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform ${
                            abstractExpanded ? 'rotate-180' : ''
                          }`}
                        />
                        <span>{abstractExpanded ? 'Collapse Abstract' : 'Expand Abstract'}</span>
                      </button>

                      <AnimatePresence initial={false}>
                        {abstractExpanded ? (
                          <motion.p
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.2 }}
                            className="mt-2 overflow-hidden text-sm leading-relaxed text-[var(--text-secondary)]"
                          >
                            {pub.abstract}
                          </motion.p>
                        ) : (
                          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                            {pub.abstract}
                          </p>
                        )}
                      </AnimatePresence>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {pub.keywords.map((kw) => (
                        <span
                          key={kw}
                          className="rounded border border-[var(--border-color)] bg-[var(--bg-secondary)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                        >
                          {kw}
                        </span>
                      ))}
                    </div>

                    {/* Live formatted citation preview */}
                    <div className="mt-4 rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] p-3.5">
                      <div className="mb-1 flex items-center justify-between font-mono text-[10px] uppercase text-[var(--text-muted)]">
                        <span>{citationStyle} Citation Preview</span>
                        <span>DOI: {pub.doi}</span>
                      </div>
                      <pre className="whitespace-pre-wrap break-words font-mono text-xs text-[var(--text-secondary)]">
                        {formatted}
                      </pre>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.96 }}
                        onClick={() => handleCopy(pub)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-orange)] px-3.5 py-2 font-mono text-xs font-medium text-white transition-colors hover:bg-[var(--accent-orange-hover)]"
                      >
                        {copied ? (
                          <Check className="h-3.5 w-3.5" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                        <span>{copied ? 'Citation Copied' : `Copy ${citationStyle} Citation`}</span>
                      </motion.button>

                      <button
                        type="button"
                        onClick={() => setDrawerPub(pub)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-primary)] px-3.5 py-2 font-mono text-xs text-[var(--text-primary)] transition-colors hover:border-[var(--accent-cobalt)] hover:text-[var(--accent-cobalt)]"
                      >
                        <FileText className="h-3.5 w-3.5" />
                        <span>Publication Drawer</span>
                      </button>

                      <motion.a
                        href={pub.doiUrl}
                        target="_blank"
                        rel="noreferrer"
                        whileHover={{ x: 2 }}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-primary)] px-3.5 py-2 font-mono text-xs text-[var(--text-primary)] transition-colors hover:border-[var(--accent-cobalt)] hover:text-[var(--accent-cobalt)]"
                      >
                        <BookOpen className="h-3.5 w-3.5" />
                        <span>DOI Record</span>
                        <ExternalLink className="h-3 w-3" />
                      </motion.a>
                    </div>
                  </article>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Copy Citation Success Toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            className="fixed right-5 bottom-24 z-50 flex items-center gap-2 rounded-xl border border-[#10B981]/50 bg-[var(--bg-surface)] px-4 py-2.5 font-mono text-xs text-[var(--text-primary)] shadow-xl backdrop-blur-md"
          >
            <Check className="h-4 w-4 text-[#10B981]" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Publication Detail Slide-over Drawer */}
      <AnimatePresence>
        {drawerPub && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Publication details: ${drawerPub.title}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDrawerPub(null)}
            className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-sm"
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 280, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="h-full w-full max-w-lg overflow-y-auto border-l border-[var(--border-color)] bg-[var(--bg-surface)] p-6 shadow-2xl sm:p-8"
            >
              <div className="mb-5 flex items-start justify-between gap-4">
                <div>
                  <span className="rounded bg-[var(--accent-cobalt)]/15 px-2.5 py-0.5 font-mono text-xs text-[var(--accent-cobalt)]">
                    {drawerPub.category} // {drawerPub.year}
                  </span>
                  <h2 className="mt-2 font-display text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                    {drawerPub.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerPub(null)}
                  aria-label="Close publication drawer"
                  className="rounded-lg border border-[var(--border-color)] p-1.5 text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-4 text-sm">
                <div>
                  <div className="font-mono text-[10px] uppercase text-[var(--text-muted)]">
                    Authors
                  </div>
                  <div className="mt-0.5 font-medium text-[var(--text-primary)]">
                    {drawerPub.authors}
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase text-[var(--text-muted)]">
                    Venue
                  </div>
                  <div className="mt-0.5 font-mono text-xs text-[var(--accent-orange)]">
                    {drawerPub.venue}
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase text-[var(--text-muted)]">
                    Abstract
                  </div>
                  <p className="mt-1 leading-relaxed text-[var(--text-secondary)]">
                    {drawerPub.abstract}
                  </p>
                </div>

                <div className="space-y-2 border-t border-[var(--border-color)] pt-4">
                  <div className="font-mono text-[10px] uppercase text-[var(--text-muted)]">
                    All Citation Formats
                  </div>
                  {CITATION_STYLES.map((style) => (
                    <div
                      key={style}
                      className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] p-3"
                    >
                      <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] text-[var(--text-muted)]">
                        <span>{style}</span>
                        <button
                          type="button"
                          onClick={() => handleCopy(drawerPub, style)}
                          className="text-[var(--accent-cobalt)] hover:underline"
                        >
                          Copy {style}
                        </button>
                      </div>
                      <pre className="whitespace-pre-wrap break-words font-mono text-[11px] text-[var(--text-secondary)]">
                        {formatCitation(drawerPub, style)}
                      </pre>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
