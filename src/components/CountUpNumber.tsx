import { useEffect, useRef, useState } from 'react';

interface CountUpNumberProps {
  target: number;
  durationMs?: number;
  prefix?: string;
  suffix?: string;
  formatWithCommas?: boolean;
  className?: string;
}

/**
 * Smoothly animates a numeric statistic from 0 to target whenever it scrolls into view.
 * Uses requestAnimationFrame with cubic ease-out and resets cleanly when scrolled out.
 */
export function CountUpNumber({
  target,
  durationMs = 1250,
  prefix = '',
  suffix = '',
  formatWithCommas = false,
  className = '',
}: CountUpNumberProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const [value, setValue] = useState<number>(target);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setValue(target);
      return;
    }

    const cancelAnim = () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };

    const runCountUp = () => {
      cancelAnim();
      const startTime = performance.now();
      setValue(0);

      const step = (now: number) => {
        const elapsed = Math.max(0, now - startTime);
        const progress = Math.min(elapsed / durationMs, 1);
        // Smooth cubic ease-out
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(eased * target);
        setValue(current);

        if (progress < 1) {
          rafRef.current = window.requestAnimationFrame(step);
        } else {
          setValue(target);
          rafRef.current = null;
        }
      };

      rafRef.current = window.requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            runCountUp();
          } else {
            cancelAnim();
            setValue(0);
          }
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnim();
    };
  }, [target, durationMs]);

  const formatted = formatWithCommas ? value.toLocaleString('en-IN') : String(value);

  return (
    <span ref={ref} className={`tabular-nums lining-nums ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
