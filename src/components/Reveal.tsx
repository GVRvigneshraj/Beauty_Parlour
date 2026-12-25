import type { ReactNode } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface RevealProps {
  children: ReactNode;
  direction?: 'up' | 'left' | 'right' | 'zoom';
  delayMs?: number;
  className?: string;
}

export function Reveal({
  children,
  direction = 'up',
  delayMs = 0,
  className = '',
}: RevealProps) {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>(0.12);

  const variantClass =
    direction === 'left'
      ? 'reveal-left'
      : direction === 'right'
        ? 'reveal-right'
        : direction === 'zoom'
          ? 'reveal-zoom'
          : '';

  return (
    <div
      ref={ref}
      className={`reveal-base ${variantClass} ${isVisible ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      {children}
    </div>
  );
}
