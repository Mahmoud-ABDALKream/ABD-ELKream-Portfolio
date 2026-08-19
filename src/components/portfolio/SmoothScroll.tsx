'use client';

import { useEffect, useRef } from 'react';
import Lenis from 'lenis';

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (reduceMotion || !finePointer || window.innerWidth < 1024) return;

    const lenis = new Lenis({
      duration: 0.9,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 1.2,
      infinite: false,
      smoothWheel: true,
      autoRaf: true,
    });

    lenisRef.current = lenis;
    (window as Window & { __portfolioLenis?: Lenis }).__portfolioLenis = lenis;

    return () => {
      lenis.destroy();
      const w = window as Window & { __portfolioLenis?: Lenis };
      if (w.__portfolioLenis === lenis) delete w.__portfolioLenis;
    };
  }, []);

  return <>{children}</>;
}
