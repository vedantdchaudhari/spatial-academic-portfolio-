import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Command, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { PROFILE_DATA, ROUTES_META } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';

interface TopBarProps {
  onOpenCommandPalette: () => void;
  mobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  onOpenCommandPalette,
  mobileMenuOpen,
  onToggleMobileMenu,
}) => {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const currentRoute = ROUTES_META.find((r) => r.path === location.pathname);

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border-color)] bg-[var(--bg-primary)]/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            to="/"
            className="flex items-center gap-2.5 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
          >
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-70" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#10B981]" />
            </span>
            <span className="truncate font-heading text-sm font-bold tracking-tight text-[var(--text-primary)]">
              {PROFILE_DATA.name}
            </span>
          </Link>

          <span className="hidden sm:inline-block text-[var(--border-color)]">/</span>
          <span className="hidden sm:inline-flex items-center rounded border border-[var(--border-color)] bg-[var(--bg-secondary)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
            {currentRoute
              ? `${currentRoute.code}/11 // ${currentRoute.shortLabel.toUpperCase()}`
              : '404 // NOT FOUND'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-cobalt)] hover:text-[var(--text-primary)]"
            aria-label="Open global search and command palette"
          >
            <Search className="h-3.5 w-3.5 text-[var(--accent-cobalt)]" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden md:inline-flex items-center gap-0.5 rounded border border-[var(--border-color)] bg-[var(--bg-secondary)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
              <Command className="h-2.5 w-2.5" />K
            </kbd>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-orange)] hover:text-[var(--accent-orange)]"
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            title={`Switch to ${theme === 'light' ? 'Deep Carbon dark' : 'Warm Archival Paper'} mode`}
          >
            {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onToggleMobileMenu}
            className="inline-flex lg:hidden h-8 items-center gap-1.5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] px-2.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-cobalt)]"
            aria-label="Toggle route directory"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            <span>Routes</span>
          </button>
        </div>
      </div>

      {/* Responsive mobile route grid */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[var(--border-color)] bg-[var(--bg-surface)] px-4 py-3 lg:hidden"
        >
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {ROUTES_META.map((route) => {
              const active = location.pathname === route.path;
              return (
                <Link
                  key={route.path}
                  to={route.path}
                  onClick={onToggleMobileMenu}
                  className={`flex items-center justify-between rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                    active
                      ? 'border-[var(--accent-orange)] bg-[var(--accent-orange)]/10 text-[var(--accent-orange)]'
                      : 'border-[var(--border-color)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:border-[var(--accent-cobalt)]'
                  }`}
                >
                  <span className="truncate">{route.label}</span>
                  <span className="font-mono text-[10px] opacity-70">{route.code}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
};
