import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Compass,
  FileBadge2,
  FlaskConical,
  GraduationCap,
  Moon,
  Network,
  Search,
  Sun,
  X,
} from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  COURSES,
  PROJECTS,
  PUBLICATIONS,
  RESEARCH_NODES,
  ROUTES_META,
} from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';

interface CommandItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  keywords: string;
  icon: React.ComponentType<{ className?: string }>;
  action: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ open, onClose }) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  const items: CommandItem[] = useMemo(() => {
    const go = (to: string) => {
      navigate(to);
      onClose();
    };

    const routeItems: CommandItem[] = ROUTES_META.map((r) => ({
      id: `route-${r.path}`,
      title: `${r.label}`,
      subtitle: `${r.path} — ${r.description}`,
      category: 'Pages',
      keywords: `${r.label} ${r.path} ${r.description} ${r.code}`,
      icon: Compass,
      action: () => go(r.path),
    }));

    const pubItems: CommandItem[] = PUBLICATIONS.map((p) => ({
      id: `pub-${p.id}`,
      title: p.title,
      subtitle: `${p.category} • ${p.venue} (${p.year})`,
      category: 'Publications',
      keywords: `${p.title} ${p.authors} ${p.venue} ${p.keywords.join(' ')} ${p.doi}`,
      icon: BookOpen,
      action: () => go(`/publications?q=${encodeURIComponent(p.id)}`),
    }));

    const projItems: CommandItem[] = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      title: p.title,
      subtitle: `${p.code} • ${p.status} • ${p.domain}`,
      category: 'Projects',
      keywords: `${p.title} ${p.code} ${p.domain} ${p.summary}`,
      icon: FlaskConical,
      action: () => go(`/projects?project=${encodeURIComponent(p.id)}`),
    }));

    const courseItems: CommandItem[] = COURSES.map((c) => ({
      id: `course-${c.id}`,
      title: `${c.code}: ${c.title}`,
      subtitle: `${c.level} Course • ${c.term}`,
      category: 'Teaching',
      keywords: `${c.code} ${c.title} ${c.level} ${c.overview}`,
      icon: GraduationCap,
      action: () => go(`/teaching?level=${encodeURIComponent(c.level)}&course=${encodeURIComponent(c.id)}`),
    }));

    const graphItems: CommandItem[] = RESEARCH_NODES.map((n) => ({
      id: `node-${n.id}`,
      title: n.label,
      subtitle: `Research Graph (${n.type.toUpperCase()}) • ${n.code}`,
      category: 'Knowledge Graph',
      keywords: `${n.label} ${n.type} ${n.tags.join(' ')} ${n.summary}`,
      icon: Network,
      action: () => go(`/research?node=${encodeURIComponent(n.id)}`),
    }));

    const achItems: CommandItem[] = ACHIEVEMENTS.map((a) => ({
      id: `ach-${a.id}`,
      title: a.title,
      subtitle: `${a.category} • ${a.issuer} (${a.year})`,
      category: 'Achievements',
      keywords: `${a.title} ${a.issuer} ${a.category}`,
      icon: Award,
      action: () => go('/achievements'),
    }));

    const certItems: CommandItem[] = CERTIFICATIONS.map((c) => ({
      id: `cert-${c.id}`,
      title: c.title,
      subtitle: `${c.code} • ${c.issuer}`,
      category: 'Certifications',
      keywords: `${c.title} ${c.code} ${c.issuer} ${c.domain}`,
      icon: FileBadge2,
      action: () => go('/certifications'),
    }));

    const utilityItems: CommandItem[] = [
      {
        id: 'action-theme',
        title: `Switch to ${theme === 'light' ? 'Deep Carbon Dark' : 'Warm Archival Paper'} Theme`,
        subtitle: 'Toggle global color mode (persisted locally)',
        category: 'Actions',
        keywords: 'theme dark light carbon paper mode',
        icon: theme === 'light' ? Moon : Sun,
        action: () => {
          toggleTheme();
          onClose();
        },
      },
    ];

    return [
      ...routeItems,
      ...pubItems,
      ...projItems,
      ...courseItems,
      ...graphItems,
      ...achItems,
      ...certItems,
      ...utilityItems,
    ];
  }, [navigate, onClose, theme, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 14);
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q),
    );
  }, [items, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0,
        );
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].action();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, filtered, selectedIndex, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Global command palette and search"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 px-4 pt-20 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[var(--border-color)] px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-[var(--accent-cobalt)]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search pages, publications, projects, courses, graph nodes..."
                className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="rounded-md p-1 text-[var(--text-muted)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[58vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="px-4 py-10 text-center font-mono text-xs text-[var(--text-muted)]">
                  No matching academic records or routes found for &ldquo;{query}&rdquo;.
                </div>
              ) : (
                <ul role="listbox" className="space-y-1">
                  {filtered.map((item, idx) => {
                    const Icon = item.icon;
                    const selected = idx === selectedIndex;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={item.action}
                          onMouseEnter={() => setSelectedIndex(idx)}
                          className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                            selected
                              ? 'bg-[var(--accent-cobalt)]/12 text-[var(--text-primary)]'
                              : 'text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)]'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div
                              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                                selected
                                  ? 'border-[var(--accent-cobalt)] bg-[var(--accent-cobalt)] text-white'
                                  : 'border-[var(--border-color)] bg-[var(--bg-secondary)] text-[var(--text-secondary)]'
                              }`}
                            >
                              <Icon className="h-4 w-4" />
                            </div>
                            <div className="min-w-0">
                              <div className="truncate text-sm font-medium text-[var(--text-primary)]">
                                {item.title}
                              </div>
                              <div className="truncate font-mono text-[11px] text-[var(--text-muted)]">
                                {item.subtitle}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <span className="rounded border border-[var(--border-color)] bg-[var(--bg-secondary)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                              {item.category}
                            </span>
                            {selected && (
                              <ArrowRight className="h-3.5 w-3.5 text-[var(--accent-cobalt)]" />
                            )}
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-color)] bg-[var(--bg-secondary)]/60 px-4 py-2 font-mono text-[10px] text-[var(--text-muted)]">
              <div className="flex items-center gap-3">
                <span>↑↓ Navigate</span>
                <span>↵ Open</span>
                <span>ESC Close</span>
              </div>
              <span>Shortcuts: Keys 1–9, 0, - jump directly to routes</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
