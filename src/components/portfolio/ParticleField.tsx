'use client';

import { useCallback, useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  hue: number;
}

export default function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particles = useRef<Particle[]>([]);
  const mouse = useRef({ x: 0, y: 0 });
  const animationRef = useRef<number>(0);
  const isVisible = useRef(true);
  const lastFrame = useRef(0);
  const FRAME_INTERVAL = 22;

  const initParticles = useCallback((width: number, height: number) => {
    // Fewer particles for better performance
    const count = Math.min(90, Math.floor((width * height) / 18000));
    particles.current = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.2,
      vy: (Math.random() - 0.5) * 0.2,
      size: Math.random() * 1.5 + 0.5,
      opacity: Math.random() * 0.4 + 0.08,
      hue: Math.random() > 0.5 ? 199 : 189,
    }));
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles(canvas.width, canvas.height);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const handleMouseMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Pause animation when tab is not visible
    const handleVisibility = () => {
      isVisible.current = !document.hidden;
    };
    document.addEventListener('visibilitychange', handleVisibility);

    // Pause when hero is not in viewport (scroll past hero)
    const observer = new IntersectionObserver(
      ([entry]) => { isVisible.current = entry.isIntersecting; },
      { threshold: 0 }
    );
    // Observe the hero section
    const heroEl = document.getElementById('hero');
    if (heroEl) observer.observe(heroEl);

    const animate = (time: number) => {
      animationRef.current = requestAnimationFrame(animate);

      // Throttle to ~30fps
      if (time - lastFrame.current < FRAME_INTERVAL) return;
      lastFrame.current = time;

      // Skip if not visible
      if (!isVisible.current || !ctx || !canvas) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const ps = particles.current;
      const len = ps.length;

      for (let i = 0; i < len; i++) {
        const p = ps[i];

        // Mouse interaction (only when close)
        const dx = mouse.current.x - p.x;
        const dy = mouse.current.y - p.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < 40000) { // 200px radius squared
          const dist = Math.sqrt(distSq);
          const force = (200 - dist) / 200;
          p.vx += (dx / dist) * force * 0.015;
          p.vy += (dy / dist) * force * 0.015;
        }

        // Update position
        p.x += p.vx;
        p.y += p.vy;

        // Damping
        p.vx *= 0.99;
        p.vy *= 0.99;

        // Wrap around
        if (p.x < 0) p.x = canvas.width;
        else if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        else if (p.y > canvas.height) p.y = 0;

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue},100%,70%,${p.opacity})`;
        ctx.fill();

        // Draw connections (only check next 5 particles to avoid O(n²))
        const maxJ = Math.min(i + 6, len);
        for (let j = i + 1; j < maxJ; j++) {
          const p2 = ps[j];
          const cdx = p.x - p2.x;
          const cdy = p.y - p2.y;
          const d = Math.sqrt(cdx * cdx + cdy * cdy);
          if (d < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `hsla(${p.hue},100%,70%,${(1 - d / 120) * 0.08})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('visibilitychange', handleVisibility);
      observer.disconnect();
      cancelAnimationFrame(animationRef.current);
    };
  }, [initParticles]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.7 }}
    />
  );
}
