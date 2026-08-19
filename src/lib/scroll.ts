const NAV_OFFSET = 104;

type LenisLike = {
  scrollTo: (target: HTMLElement | number | string, options?: { offset?: number; duration?: number }) => void;
  stop: () => void;
  start: () => void;
};

function getLenis(): LenisLike | undefined {
  if (typeof window === 'undefined') return undefined;
  return (window as Window & { __portfolioLenis?: LenisLike }).__portfolioLenis;
}

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;

  const lenis = getLenis();
  const offset = id === 'hero' ? 0 : -NAV_OFFSET;

  if (lenis?.scrollTo) {
    lenis.scrollTo(el, { offset, duration: 1.05 });
    return;
  }

  const top = el.getBoundingClientRect().top + window.scrollY + offset;
  window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
}

export function scrollToTop() {
  const lenis = getLenis();
  if (lenis?.scrollTo) {
    lenis.scrollTo(0, { duration: 1.05 });
    return;
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

export function setSmoothScrollLocked(locked: boolean) {
  const lenis = getLenis();
  if (locked) {
    if (typeof lenis?.stop === 'function') lenis.stop();
    return;
  }
  if (typeof lenis?.start === 'function') lenis.start();
}
