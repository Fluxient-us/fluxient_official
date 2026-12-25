'use client';

import { useEffect, useRef, useState, type ReactNode, type CSSProperties } from 'react';

type Variant = 'fade-up' | 'fade-left' | 'fade-right' | 'scale' | 'fade';

const VARIANT_INITIAL: Record<Variant, string> = {
  'fade-up': 'opacity-0 translate-y-4',
  'fade-left': 'opacity-0 -translate-x-4',
  'fade-right': 'opacity-0 translate-x-4',
  scale: 'opacity-0 scale-95',
  fade: 'opacity-0',
};

const VARIANT_FINAL: Record<Variant, string> = {
  'fade-up': 'opacity-100 translate-y-0',
  'fade-left': 'opacity-100 translate-x-0',
  'fade-right': 'opacity-100 translate-x-0',
  scale: 'opacity-100 scale-100',
  fade: 'opacity-100',
};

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
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      const id = window.requestAnimationFrame(() => setSeen(true));
      return () => window.cancelAnimationFrame(id);
    }

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          obs.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const cls = `transition-all ease-out ${
    seen ? VARIANT_FINAL[variant] : VARIANT_INITIAL[variant]
  } ${className}`;

  const merged: CSSProperties = {
    transitionDuration: `${duration}ms`,
    transitionDelay: `${delay}ms`,
    ...style,
  };

  return (
    <div ref={ref} className={cls} style={merged}>
      {children}
    </div>
  );
}
