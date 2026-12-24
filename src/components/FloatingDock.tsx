import React, { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  MotionValue,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import { NavLink, useLocation } from 'react-router-dom';
import {
  Activity,
  Award,
  BookOpen,
  Briefcase,
  FileBadge2,
  FlaskConical,
  GraduationCap,
  Home,
  LayoutGrid,
  Mail,
  Moon,
  Network,
  Search,
  Sun,
  User,
} from 'lucide-react';
import { ROUTES_META } from '../data/portfolioData';
import { RouteMeta, RoutePath } from '../types/portfolio';
import { useTheme } from '../context/ThemeContext';
import { useDisablePointerMotion } from './MotionPrimitives';

const ROUTE_ICONS: Record<RoutePath, React.ComponentType<{ className?: string }>> = {
  '/': Home,
  '/about': User,
  '/career': Briefcase,
  '/research': Network,
  '/publications': BookOpen,
  '/projects': FlaskConical,
  '/teaching': GraduationCap,
  '/achievements': Award,
  '/certifications': FileBadge2,
  '/impact': Activity,
  '/contact': Mail,
};

interface DockItemProps {
  route: RouteMeta;
  mouseX: MotionValue<number>;
  isActive: boolean;
  disableMotion: boolean;
}

const DockItem: React.FC<DockItemProps> = ({ route, mouseX, isActive, disableMotion }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const Icon = ROUTE_ICONS[route.path];

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const sizeSync = useTransform(distance, [-130, 0, 130], [40, 56, 40]);
  const liftSync = useTransform(distance, [-130, 0, 130], [0, -6, 0]);
  const size = useSpring(sizeSync, { mass: 0.12, stiffness: 210, damping: 16 });
  const lift = useSpring(liftSync, { mass: 0.12, stiffness: 210, damping: 16 });

  return (
    <NavLink
      to={route.path}
      aria-label={`${route.label} (${route.path})`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className="group relative flex flex-col items-center rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
    >
      {/* Animated Tooltip */}
      <AnimatePresence>
        {hovered && (
          <motion.span
            initial={{ opacity: 0, y: 4, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 2, scale: 0.96 }}
            transition={{ duration: 0.14 }}
            className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-[var(--border-color)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-primary)] shadow-md"
          >
            {route.label}{' '}
            <span className="text-[var(--text-muted)]">[{route.shortcut}]</span>
          </motion.span>
        )}
      </AnimatePresence>

      <motion.div
        ref={ref}
        style={disableMotion ? { width: 40, height: 40 } : { width: size, height: size, y: lift }}
        whileTap={disableMotion ? undefined : { scale: 0.92 }}
        className={`relative flex items-center justify-center overflow-hidden rounded-xl border transition-colors ${
          isActive
            ? 'border-[var(--accent-orange)] bg-[var(--accent-orange)] text-white shadow-md'
            : 'border-[var(--border-color)] bg-[var(--bg-secondary)]/90 text-[var(--text-secondary)] hover:border-[var(--accent-cobalt)] hover:text-[var(--text-primary)]'
        }`}
      >
        {/* Subtle glass reflection */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/20 to-transparent"
        />
        <Icon className="relative z-10 h-[46%] w-[46%]" />
      </motion.div>

      {/* Active dot */}
      <div className="mt-1 flex h-1.5 items-center justify-center">
        {isActive && (
          <motion.span
            layoutId="dock-active-indicator"
            className="h-1.5 w-1.5 rounded-full bg-[var(--accent-orange)]"
            transition={{ type: 'spring', stiffness: 380, damping: 28 }}
          />
        )}
      </div>
    </NavLink>
  );
};

interface FloatingDockProps {
  onOpenCommandPalette: () => void;
  onToggleMobileMenu: () => void;
}

export const FloatingDock: React.FC<FloatingDockProps> = ({
  onOpenCommandPalette,
  onToggleMobileMenu,
}) => {
  const mouseX = useMotionValue(Infinity);
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();
  const disableMotion = useDisablePointerMotion();

  const mobileQuickRoutes: RoutePath[] = ['/', '/research', '/publications', '/projects', '/contact'];

  return (
    <div className="pointer-events-none fixed bottom-3 left-0 right-0 z-40 flex justify-center px-3">
      {/* Desktop macOS-style magnifying dock */}
      <motion.nav
        aria-label="Primary route dock"
        onMouseMove={(e) => {
          if (!disableMotion) mouseX.set(e.pageX);
        }}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="pointer-events-auto relative hidden lg:flex items-end gap-2 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)]/90 px-3 pt-2.5 pb-1.5 shadow-xl backdrop-blur-xl"
      >
        {/* Top glass hairline reflection */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent"
        />

        {ROUTES_META.map((route) => (
          <DockItem
            key={route.path}
            route={route}
            mouseX={mouseX}
            isActive={location.pathname === route.path}
            disableMotion={disableMotion}
          />
        ))}

        <div className="mx-1 mb-2.5 h-8 w-px bg-[var(--border-color)]" />

        <motion.button
          type="button"
          onClick={onOpenCommandPalette}
          whileHover={disableMotion ? undefined : { y: -3, scale: 1.08 }}
          whileTap={disableMotion ? undefined : { scale: 0.94 }}
          aria-label="Open Command Palette"
          className="group relative mb-2.5 flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)]/90 text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-cobalt)] hover:text-[var(--accent-cobalt)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
        >
          <span className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-[var(--border-color)] bg-[var(--bg-surface)] px-2 py-1 font-mono text-[11px] text-[var(--text-primary)] opacity-0 shadow-md transition-opacity group-hover:opacity-100">
            Command Palette [⌘K]
          </span>
          <Search className="h-4 w-4" />
        </motion.button>

        <motion.button
          type="button"
          onClick={toggleTheme}
          whileHover={disableMotion ? undefined : { y: -3, scale: 1.08 }}
          whileTap={disableMotion ? undefined : { scale: 0.94 }}
          aria-label="Toggle color theme"
          className="group relative mb-2.5 flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)]/90 text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-orange)] hover:text-[var(--accent-orange)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]"
        >
          <span className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-[var(--border-color)] bg-[var(--bg-surface)] px-2 py-1 font-mono text-[11px] text-[var(--text-primary)] opacity-0 shadow-md transition-opacity group-hover:opacity-100">
            {theme === 'light' ? 'Deep Carbon Dark' : 'Warm Archival Paper'}
          </span>
          {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
        </motion.button>
      </motion.nav>

      {/* Mobile / Tablet compact dock */}
      <nav
        aria-label="Mobile quick dock"
        className="pointer-events-auto flex lg:hidden items-center gap-1.5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)]/95 px-2.5 py-2 shadow-xl backdrop-blur-xl"
      >
        {mobileQuickRoutes.map((path) => {
          const meta = ROUTES_META.find((r) => r.path === path)!;
          const Icon = ROUTE_ICONS[path];
          const active = location.pathname === path;
          return (
            <NavLink
              key={path}
              to={path}
              aria-label={meta.label}
              className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-colors ${
                active
                  ? 'border-[var(--accent-orange)] bg-[var(--accent-orange)] text-white'
                  : 'border-[var(--border-color)] bg-[var(--bg-secondary)] text-[var(--text-secondary)]'
              }`}
            >
              <Icon className="h-4 w-4" />
            </NavLink>
          );
        })}

        <div className="mx-0.5 h-6 w-px bg-[var(--border-color)]" />

        <button
          type="button"
          onClick={onToggleMobileMenu}
          aria-label="All 11 pages"
          className="flex h-10 items-center gap-1 rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] px-2.5 font-mono text-[11px] text-[var(--text-primary)]"
        >
          <LayoutGrid className="h-4 w-4 text-[var(--accent-cobalt)]" />
          <span>11</span>
        </button>

        <button
          type="button"
          onClick={onOpenCommandPalette}
          aria-label="Search"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] text-[var(--text-secondary)]"
        >
          <Search className="h-4 w-4" />
        </button>
      </nav>
    </div>
  );
};
