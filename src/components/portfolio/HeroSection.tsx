'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import Image from 'next/image';
import { CURRENT_ROLE } from '@/lib/identity';
import { scrollToId } from '@/lib/scroll';
import SecureCodeLogo from './SecureCodeLogo';

const roles = [
  CURRENT_ROLE,
  'Co-Founder & UI/UX Designer @ XOperations',
  'Front-End Developer',
  'HealthTech & IoT Builder',
  'Product Designer',
  'Problem Solver',
];

function StarField() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `radial-gradient(1px 1px at 20px 30px, rgba(255,255,255,0.15), transparent),
            radial-gradient(1px 1px at 40px 70px, rgba(255,255,255,0.1), transparent),
            radial-gradient(1px 1px at 50px 160px, rgba(255,255,255,0.12), transparent),
            radial-gradient(1px 1px at 90px 40px, rgba(255,255,255,0.08), transparent),
            radial-gradient(1px 1px at 130px 80px, rgba(255,255,255,0.1), transparent),
            radial-gradient(1.5px 1.5px at 160px 120px, rgba(14,165,233,0.15), transparent),
            radial-gradient(1px 1px at 200px 50px, rgba(255,255,255,0.08), transparent),
            radial-gradient(1.5px 1.5px at 250px 90px, rgba(6,182,212,0.12), transparent),
            radial-gradient(1px 1px at 300px 30px, rgba(255,255,255,0.1), transparent)`,
          backgroundSize: '320px 180px',
        }}
      />
      <div
        className="absolute inset-0 animate-twinkle"
        style={{
          backgroundImage: `radial-gradient(1.5px 1.5px at 80px 140px, rgba(14,165,233,0.2), transparent),
            radial-gradient(2px 2px at 200px 200px, rgba(6,182,212,0.15), transparent),
            radial-gradient(1.5px 1.5px at 120px 60px, rgba(255,255,255,0.15), transparent),
            radial-gradient(2px 2px at 280px 150px, rgba(14,165,233,0.1), transparent),
            radial-gradient(1.5px 1.5px at 50px 180px, rgba(6,182,212,0.12), transparent)`,
          backgroundSize: '300px 220px',
          animationDelay: '2s',
        }}
      />
    </div>
  );
}

function FloatingShapes({ mouseX, mouseY }: { mouseX: ReturnType<typeof useMotionValue<number>>; mouseY: ReturnType<typeof useMotionValue<number>> }) {
  const springX = useSpring(mouseX, { stiffness: 30, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 30, damping: 20 });

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      <motion.svg
        viewBox="0 0 500 500"
        className="h-[min(520px,140vw)] w-[min(520px,140vw)] opacity-40 md:h-[720px] md:w-[720px]"
        style={{ x: springX, y: springY }}
      >
        <motion.ellipse
          cx="250" cy="250" rx="200" ry="200"
          fill="none" stroke="#0EA5E9" strokeWidth="0.5" opacity="0.15"
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '250px 250px' }}
        />
        <motion.ellipse
          cx="250" cy="250" rx="230" ry="230"
          fill="none" stroke="#06B6D4" strokeWidth="0.3" opacity="0.1"
          animate={{ rotate: -360 }}
          transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '250px 250px' }}
        />
        <motion.ellipse
          cx="250" cy="250" rx="180" ry="60"
          fill="none" stroke="#0EA5E9" strokeWidth="0.5" opacity="0.12"
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '250px 250px' }}
        />
        <motion.ellipse
          cx="250" cy="250" rx="120" ry="120"
          fill="none" stroke="#06B6D4" strokeWidth="0.4" opacity="0.15"
          animate={{ rotate: -360 }}
          transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '250px 250px' }}
        />
        <motion.polygon
          points="250,200 293,225 293,275 250,300 207,275 207,225"
          fill="none" stroke="#0EA5E9" strokeWidth="0.8" opacity="0.2"
          animate={{ rotate: 360, scale: [1, 1.05, 1] }}
          transition={{ rotate: { duration: 20, repeat: Infinity, ease: 'linear' }, scale: { duration: 4, repeat: Infinity, ease: 'easeInOut' } }}
          style={{ transformOrigin: '250px 250px' }}
        />
        <motion.polygon
          points="250,225 272,237 272,263 250,275 228,263 228,237"
          fill="none" stroke="#06B6D4" strokeWidth="0.8" opacity="0.25"
          animate={{ rotate: -360 }}
          transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '250px 250px' }}
        />
        {[0, 1, 2, 3].map((i) => {
          const startX = 250 + 200 * Math.cos((i * Math.PI) / 2 + 0.5);
          const startY = 250 + 200 * Math.sin((i * Math.PI) / 2 + 0.5);
          const midX = 250 + 200 * Math.cos((i * Math.PI) / 2 + 0.5 + Math.PI);
          const midY = 250 + 200 * Math.sin((i * Math.PI) / 2 + 0.5 + Math.PI);
          return (
            <motion.circle
              key={i}
              r="2"
              cx={startX}
              cy={startY}
              fill={i % 2 === 0 ? '#0EA5E9' : '#06B6D4'}
              opacity="0.4"
              animate={{
                cx: [startX, midX, startX],
                cy: [startY, midY, startY],
              }}
              transition={{ duration: 8 + i * 2, repeat: Infinity, ease: 'easeInOut' }}
            />
          );
        })}
      </motion.svg>
    </div>
  );
}

export default function HeroSection() {
  const [currentRole, setCurrentRole] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 30;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    mouseX.set(x);
    mouseY.set(y);
  }, [mouseX, mouseY]);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [handleMouseMove]);

  useEffect(() => {
    const role = roles[currentRole];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          setDisplayText(role.substring(0, displayText.length + 1));
          if (displayText.length === role.length) {
            setTimeout(() => setIsDeleting(true), 2000);
          }
        } else {
          setDisplayText(role.substring(0, displayText.length - 1));
          if (displayText.length === 0) {
            setIsDeleting(false);
            setCurrentRole((prev) => (prev + 1) % roles.length);
          }
        }
      },
      isDeleting ? 30 : 80
    );

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentRole]);

  return (
    <section
      id="hero"
      className="relative min-h-dvh flex items-center justify-center overflow-x-hidden"
    >
      <div className="absolute inset-0 z-0">
        <StarField />
      </div>
      <div className="absolute inset-0 z-[1]">
        <FloatingShapes mouseX={mouseX} mouseY={mouseY} />
      </div>
      <div className="absolute inset-0 z-[2] bg-gradient-to-b from-transparent via-transparent to-[#050505]" />
      <div className="absolute inset-0 z-[2] bg-[radial-gradient(ellipse_at_center,transparent_0%,#050505_70%)]" />
      <div className="absolute inset-0 z-[2] grid-bg opacity-[0.12]" />

      <div className="relative z-10 flex w-full flex-col">
        <div className="mx-auto flex w-full max-w-3xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6 sm:py-28 md:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 1.7, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="mb-8"
          >
            <div className="relative">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-[3px] rounded-full"
                style={{
                  background: 'conic-gradient(from 0deg, #0EA5E9, #06B6D4, #10b981, #0EA5E9)',
                  padding: '2px',
                  WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                  WebkitMaskComposite: 'xor',
                  maskComposite: 'exclude',
                }}
              />
              <div className="relative h-[5.5rem] w-[5.5rem] overflow-hidden rounded-full md:h-24 md:w-24">
                <Image
                  src="/projects/profile-photo.png"
                  alt="Mahmoud ABD ELKream"
                  fill
                  sizes="96px"
                  className="object-cover object-[center_18%]"
                  priority
                />
              </div>
              <span className="absolute bottom-0.5 right-0.5 h-3 w-3 rounded-full border-2 border-[#050505] bg-emerald-400" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.85, duration: 0.6 }}
            className="mb-6"
          >
            <span className="inline-flex max-w-[22rem] items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-center text-[11px] leading-snug text-white/50 sm:max-w-none sm:px-3.5">
              <SecureCodeLogo size={16} />
              {CURRENT_ROLE}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.0, duration: 0.85, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-[2.15rem] font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[4.25rem]"
          >
            Mahmoud
            <span className="mt-1 block gradient-text">Abd Elkream</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.45, duration: 0.6 }}
            className="mt-6 flex min-h-8 items-center justify-center px-1"
          >
            <p className="max-w-full px-1 text-[13px] leading-6 tracking-wide text-white/55 sm:text-base">
              <span className="text-[#7DD3FC]">{displayText}</span>
              <span className="ml-0.5 inline-block h-[1.05em] w-px translate-y-[2px] animate-pulse bg-[#7DD3FC]" />
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.65, duration: 0.65 }}
            className="mt-5 max-w-lg text-[15px] leading-7 text-white/45"
          >
            Co-Founder | AI & Business Researcher at SecureCode. Building HealthTech, IoT, and product systems from Alexandria. IT student at Borg El Arab University of Technology.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.85, duration: 0.65 }}
            className="mt-9 flex w-full max-w-xs flex-col items-center justify-center gap-3 sm:max-w-none sm:flex-row"
          >
            <button
              onClick={() => scrollToId('projects')}
              className="group relative w-full overflow-hidden rounded-full px-6 py-2.5 text-sm font-medium sm:w-auto"
              data-cursor-pointer
            >
              <span className="absolute inset-0 bg-gradient-to-r from-[#0EA5E9] to-[#06B6D4] opacity-95 transition-opacity group-hover:opacity-100" />
              <span className="relative z-10 flex items-center gap-2 text-[#050505]">
                View work
                <svg className="h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </button>
            <button
              onClick={() => scrollToId('contact')}
              className="w-full rounded-full border border-white/10 bg-white/[0.03] px-6 py-2.5 text-sm text-white/70 transition-colors hover:border-white/20 hover:text-white sm:w-auto"
              data-cursor-pointer
            >
              Get in touch
            </button>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3.05, duration: 0.65 }}
            className="mt-10 flex max-w-xl flex-wrap items-center justify-center gap-2"
          >
            {['AAFFIAT 1st Place, Egypt', 'iSchool Most Promising Project', 'ECPC Top 9', 'IEEE YESIST12 Finals'].map((badge) => (
              <li
                key={badge}
                className="rounded-full border border-white/[0.07] bg-white/[0.025] px-3 py-1.5 text-[11px] leading-none text-white/45"
              >
                {badge}
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.4, duration: 0.8 }}
          className="pointer-events-none flex flex-col items-center gap-2 pb-[max(1.5rem,env(safe-area-inset-bottom))]"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-[10px] uppercase tracking-[0.22em] text-white/25">Scroll</span>
            <div className="h-8 w-px bg-gradient-to-b from-white/25 to-transparent" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
