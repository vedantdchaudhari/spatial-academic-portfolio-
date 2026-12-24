import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { Link } from 'react-router-dom';
import { RoutePath } from '../types/portfolio';
import { useDisablePointerMotion } from './MotionPrimitives';

interface MagneticButtonProps {
  children: React.ReactNode;
  to?: RoutePath;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'cobalt' | 'outline';
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  ariaLabel?: string;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  to,
  href,
  onClick,
  variant = 'primary',
  className = '',
  type = 'button',
  ariaLabel,
}) => {
  const disabled = useDisablePointerMotion();
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 18, mass: 0.4 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disabled) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    x.set(Math.max(-10, Math.min(10, offsetX * 0.2)));
    y.set(Math.max(-8, Math.min(8, offsetY * 0.2)));
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const variantClasses: Record<NonNullable<MagneticButtonProps['variant']>, string> = {
    primary:
      'bg-[var(--accent-orange)] hover:bg-[var(--accent-orange-hover)] text-white border border-transparent shadow-sm',
    cobalt:
      'bg-[var(--accent-cobalt)] hover:opacity-95 text-white border border-transparent shadow-sm',
    outline:
      'bg-[var(--bg-surface)] hover:bg-[var(--bg-secondary)] text-[var(--text-primary)] border border-[var(--border-color)] hover:border-[var(--accent-cobalt)]',
  };

  const baseClasses = `inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cobalt)] ${variantClasses[variant]} ${className}`;

  const content = to ? (
    <Link to={to} className={baseClasses} aria-label={ariaLabel}>
      {children}
    </Link>
  ) : href ? (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={baseClasses}
      aria-label={ariaLabel}
    >
      {children}
    </a>
  ) : (
    <button type={type} onClick={onClick} className={baseClasses} aria-label={ariaLabel}>
      {children}
    </button>
  );

  return (
    <motion.div
      ref={ref}
      style={disabled ? undefined : { x: springX, y: springY }}
      whileTap={disabled ? undefined : { scale: 0.97 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
    >
      {content}
    </motion.div>
  );
};
