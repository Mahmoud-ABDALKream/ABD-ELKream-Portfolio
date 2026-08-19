'use client';

import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const dotPos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });
  const ringSize = useRef({ w: 40, h: 40 });
  const targetRingSize = useRef({ w: 40, h: 40 });
  const isPointer = useRef(false);
  const isClicking = useRef(false);
  const isVisible = useRef(false);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    // Skip on touch devices
    if (typeof window !== 'undefined' && !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const handleMouseMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (!isVisible.current) {
        isVisible.current = true;
        dot.style.opacity = '1';
        ring.style.opacity = '1';
      }
    };

    const handleMouseDown = () => { isClicking.current = true; };
    const handleMouseUp = () => { isClicking.current = false; };
    const handleMouseLeave = () => {
      isVisible.current = false;
      dot.style.opacity = '0';
      ring.style.opacity = '0';
    };
    const handleMouseEnter = () => {
      isVisible.current = true;
      dot.style.opacity = '1';
      ring.style.opacity = '1';
    };

    const handlePointerOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('a, button, [role="button"], input, textarea, select, [data-cursor-pointer]')) {
        isPointer.current = true;
        targetRingSize.current = { w: 48, h: 48 };
      }
    };

    const handlePointerOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('a, button, [role="button"], input, textarea, select, [data-cursor-pointer]')) {
        isPointer.current = false;
        targetRingSize.current = { w: 40, h: 40 };
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseover', handlePointerOver, { passive: true });
    document.addEventListener('mouseout', handlePointerOut, { passive: true });

    // Animation loop with lerp (no React re-renders!)
    document.documentElement.classList.add('cursor-hide');

    const animate = () => {
      // Lerp dot position (fast follow)
      dotPos.current.x += (pos.current.x - dotPos.current.x) * 0.25;
      dotPos.current.y += (pos.current.y - dotPos.current.y) * 0.25;

      // Lerp ring position (slower follow for trailing effect)
      ringPos.current.x += (pos.current.x - ringPos.current.x) * 0.12;
      ringPos.current.y += (pos.current.y - ringPos.current.y) * 0.12;

      // Lerp ring size
      ringSize.current.w += (targetRingSize.current.w - ringSize.current.w) * 0.15;
      ringSize.current.h += (targetRingSize.current.h - ringSize.current.h) * 0.15;

      // Apply transforms (direct DOM manipulation, no React state)
      const clickScale = isClicking.current ? 0.5 : 1;
      const ringClickScale = isClicking.current ? 0.8 : 1;

      dot.style.transform = `translate(${dotPos.current.x - 4}px, ${dotPos.current.y - 4}px) scale(${clickScale})`;
      ring.style.transform = `translate(${ringPos.current.x - ringSize.current.w / 2}px, ${ringPos.current.y - ringSize.current.h / 2}px)`;
      ring.style.width = `${ringSize.current.w * ringClickScale}px`;
      ring.style.height = `${ringSize.current.h * ringClickScale}px`;
      ring.style.opacity = isPointer.current ? '0.6' : '0.3';
      ring.style.borderColor = isPointer.current ? '#0EA5E9' : 'rgba(255,255,255,0.4)';
      ring.style.boxShadow = isPointer.current ? '0 0 15px rgba(14,165,233,0.3)' : 'none';

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseover', handlePointerOver);
      document.removeEventListener('mouseout', handlePointerOut);
      cancelAnimationFrame(rafRef.current);
      document.documentElement.classList.remove('cursor-hide');
    };
  }, []);

  // Don't render on touch devices
  if (typeof window !== 'undefined' && !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return null;

  return (
    <>
      {/* Main cursor dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference"
        style={{ opacity: 0, willChange: 'transform' }}
      >
        <div className="w-2 h-2 bg-white rounded-full" />
      </div>

      {/* Outer ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 pointer-events-none z-[9998]"
        style={{ opacity: 0, willChange: 'transform, width, height' }}
      >
        <div
          className="w-full h-full rounded-full border"
          style={{ borderColor: 'rgba(255,255,255,0.4)' }}
        />
      </div>
    </>
  );
}
