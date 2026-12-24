import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';

/**
 * Detects coarse touch pointers or reduced-motion user preference
 * so magnetic/tilt effects stay comfortable and accessible.
 */
export function useDisablePointerMotion(): boolean {
  const prefersReduced = useReducedMotion();
  const [isCoarse, setIsCoarse] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(pointer: coarse)');
    const update = () => setIsCoarse(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return Boolean(prefersReduced || isCoarse);
}

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  spotlight?: boolean;
}

/**
 * Subtle 3D mouse-follow perspective card with soft reflective highlight.
 * Automatically disables pointer tilt on touch devices and reduced motion.
 */
export const TiltCard: React.FC<TiltCardProps> = ({
  children,
  className = '',
  maxTilt = 6,
  spotlight = true,
}) => {
  const disabled = useDisablePointerMotion();
  const cardRef = useRef<HTMLDivElement>(null);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);
  const [hovered, setHovered] = useState(false);

  const rotateX = useSpring(rawRotateX, { stiffness: 240, damping: 22, mass: 0.5 });
  const rotateY = useSpring(rawRotateY, { stiffness: 240, damping: 22, mass: 0.5 });

  const glareBg = useMotionTemplate`radial-gradient(320px circle at ${glowX}% ${glowY}%, rgba(37, 99, 235, 0.12), rgba(217, 93, 57, 0.06) 45%, transparent 72%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disabled || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rawRotateX.set((0.5 - py) * maxTilt * 2);
    rawRotateY.set((px - 0.5) * maxTilt * 2);
    glowX.set(px * 100);
    glowY.set(py * 100);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <div style={{ perspective: 1000 }} className="h-full">
      <motion.div
        ref={cardRef}
        onMouseEnter={() => !disabled && setHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          disabled
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        className={`relative h-full transition-shadow duration-200 ${
          hovered ? 'shadow-lg' : 'shadow-sm'
        } ${className}`}
      >
        {spotlight && !disabled && (
          <motion.div
            aria-hidden="true"
            style={{ background: glareBg }}
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-none absolute inset-0 z-10 rounded-[inherit]"
          />
        )}
        {children}
      </motion.div>
    </div>
  );
};

interface FlipCard3DProps {
  front: React.ReactNode;
  back: React.ReactNode;
  flipped: boolean;
  onToggle: () => void;
  axis?: 'x' | 'y';
  heightClass?: string;
  ariaLabel: string;
  dimmed?: boolean;
  highlighted?: boolean;
}

/**
 * Keyboard-accessible, tap-friendly 3D flip card with spring physics.
 */
export const FlipCard3D: React.FC<FlipCard3DProps> = ({
  front,
  back,
  flipped,
  onToggle,
  axis = 'y',
  heightClass = 'h-72',
  ariaLabel,
  dimmed = false,
  highlighted = false,
}) => {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      animate={{
        opacity: dimmed ? 0.52 : 1,
        scale: dimmed ? 0.98 : highlighted ? 1.015 : 1,
      }}
      transition={{ duration: 0.25 }}
      style={{ perspective: 1200 }}
      className="w-full"
    >
      <motion.div
        role="button"
        tabIndex={0}
        onClick={onToggle}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onToggle();
          }
        }}
        aria-pressed={flipped}
        aria-label={ariaLabel}
        animate={{
          rotateY: axis === 'y' ? (flipped ? 180 : 0) : 0,
          rotateX: axis === 'x' ? (flipped ? 180 : 0) : 0,
        }}
        transition={
          prefersReduced
            ? { duration: 0.01 }
            : { type: 'spring', stiffness: 210, damping: 22, mass: 0.8 }
        }
        style={{ transformStyle: 'preserve-3d' }}
        className={`relative ${heightClass} w-full cursor-pointer rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)]`}
      >
        <div
          style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
          className="absolute inset-0"
        >
          {front}
        </div>
        <div
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: axis === 'y' ? 'rotateY(180deg)' : 'rotateX(180deg)',
          }}
          className="absolute inset-0"
        >
          {back}
        </div>
      </motion.div>
    </motion.div>
  );
};

interface DecryptedTextProps {
  text: string;
  className?: string;
}

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/-_#';

/**
 * Brief character-by-character decryption effect on mount for technical codes & labels.
 */
export const DecryptedText: React.FC<DecryptedTextProps> = ({ text, className = '' }) => {
  const prefersReduced = useReducedMotion();
  const [output, setOutput] = useState(text);

  useEffect(() => {
    if (prefersReduced) {
      setOutput(text);
      return;
    }
    let iteration = 0;
    const total = text.length;
    const timer = window.setInterval(() => {
      iteration += 0.65;
      const next = text
        .split('')
        .map((char, idx) => {
          if (char === ' ') return ' ';
          if (idx < iteration) return text[idx];
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        })
        .join('');
      setOutput(next);
      if (iteration >= total) {
        window.clearInterval(timer);
        setOutput(text);
      }
    }, 22);

    return () => window.clearInterval(timer);
  }, [text, prefersReduced]);

  return <span className={className}>{output}</span>;
};

interface RevealSectionProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Scroll-triggered entrance reveal with minimal vertical travel.
 */
export const RevealSection: React.FC<RevealSectionProps> = ({
  children,
  className = '',
  delay = 0,
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <section className={className}>{children}</section>;
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.35, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.section>
  );
};
