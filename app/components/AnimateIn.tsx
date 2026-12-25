'use client';

import { useEffect, useRef, useState, type ReactNode, type CSSProperties } from 'react';

type Variant = 'fade-up' | 'fade' | 'scale';

const VARIANT_HIDDEN: Record<Variant, string> = {
  'fade-up': 'opacity-0 translate-y-4',
  fade: 'opacity-0',
  scale: 'opacity-0 scale-[0.98]',
};

/**
 * Scroll-reveal wrapper with progressive enhancement:
 * - Server HTML is always fully visible (no blank page without JS / before hydration).
 * - Elements already in the viewport on mount are left alone (no flash).
 * - Only elements below the fold are hidden, then revealed on intersection.
 * - Honors prefers-reduced-motion by never hiding anything.
 */
export function AnimateIn({
  children,
  variant = 'fade-up',
  delay = 0,
  duration = 650,
  className = '',
  style,
}: {
  children: ReactNode;
  variant?: Variant;
  delay?: number;
  duration?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<'idle' | 'hidden' | 'shown'>('idle');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    const raf = window.requestAnimationFrame(() => setPhase('hidden'));
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPhase('shown');
          obs.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );
    obs.observe(el);
    return () => {
      window.cancelAnimationFrame(raf);
      obs.disconnect();
    };
  }, []);

  const stateClass =
    phase === 'hidden'
      ? VARIANT_HIDDEN[variant]
      : phase === 'shown'
        ? 'opacity-100 translate-y-0 scale-100 transition-[opacity,translate,scale] ease-out'
        : '';

  const merged: CSSProperties =
    phase === 'shown'
      ? { transitionDuration: `${duration}ms`, transitionDelay: `${delay}ms`, ...style }
      : { ...style };

  return (
    <div ref={ref} className={`${stateClass} ${className}`.trim()} style={merged}>
      {children}
    </div>
  );
}
