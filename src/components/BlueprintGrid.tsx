import React, { useEffect, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import { PROFILE_DATA } from '../data/portfolioData';
import { useDisablePointerMotion } from './MotionPrimitives';

export const BlueprintGrid: React.FC = () => {
  const disabled = useDisablePointerMotion();
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  const cursorX = useMotionValue(50);
  const cursorY = useMotionValue(30);
  const shiftX = useSpring(useMotionValue(0), { stiffness: 90, damping: 24 });
  const shiftY = useSpring(useMotionValue(0), { stiffness: 90, damping: 24 });

  const radialGlow = useMotionTemplate`radial-gradient(520px circle at ${cursorX}% ${cursorY}%, rgba(37, 99, 235, 0.08), rgba(217, 93, 57, 0.04) 40%, transparent 72%)`;

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      setCoords({ x: Math.round(e.clientX), y: Math.round(e.clientY) });
      if (disabled) return;
      const vw = window.innerWidth || 1;
      const vh = window.innerHeight || 1;
      const nx = (e.clientX / vw) * 100;
      const ny = (e.clientY / vh) * 100;
      cursorX.set(nx);
      cursorY.set(ny);
      shiftX.set((0.5 - e.clientX / vw) * 14);
      shiftY.set((0.5 - e.clientY / vh) * 14);
    };
    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [disabled, cursorX, cursorY, shiftX, shiftY]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Fine architectural dot matrix */}
      <motion.div
        style={disabled ? undefined : { x: shiftX, y: shiftY }}
        className="absolute -inset-6 opacity-55"
      >
        <div
          className="h-full w-full"
          style={{
            backgroundImage: 'radial-gradient(var(--grid-line-major) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />
      </motion.div>

      {/* Minor 24px blueprint grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--grid-line) 1px, transparent 1px), linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      {/* Major 120px structural grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--grid-line-major) 1px, transparent 1px), linear-gradient(to bottom, var(--grid-line-major) 1px, transparent 1px)',
          backgroundSize: '120px 120px',
        }}
      />

      {/* Low-opacity decorative blueprint compass geometry */}
      <svg
        viewBox="0 0 800 800"
        className="absolute -top-32 -right-32 h-[540px] w-[540px] text-[var(--accent-cobalt)] opacity-[0.06]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      >
        <circle cx="400" cy="400" r="320" strokeDasharray="6 6" />
        <circle cx="400" cy="400" r="220" />
        <circle cx="400" cy="400" r="120" strokeDasharray="3 5" />
        <line x1="400" y1="40" x2="400" y2="760" />
        <line x1="40" y1="400" x2="760" y2="400" />
      </svg>

      {/* Soft cursor-reactive radial glow */}
      {!disabled && (
        <motion.div
          style={{ background: radialGlow }}
          className="absolute inset-0 transition-opacity duration-300"
        />
      )}

      {/* Corner architectural registration marks */}
      <div className="hidden md:flex fixed top-20 left-5 items-center gap-2 font-mono text-[10px] tracking-widest text-[var(--text-muted)] opacity-75">
        <span>+</span>
        <span>{PROFILE_DATA.blueprintCode}</span>
      </div>
      <div className="hidden md:flex fixed top-20 right-5 items-center gap-2 font-mono text-[10px] tracking-widest text-[var(--text-muted)] opacity-75">
        <span>
          X:{String(coords.x).padStart(4, '0')} Y:{String(coords.y).padStart(4, '0')}
        </span>
        <span>+</span>
      </div>

      {/* Soft paper/carbon vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 20%, transparent 48%, var(--bg-primary) 100%)',
          opacity: 0.55,
        }}
      />
    </div>
  );
};
