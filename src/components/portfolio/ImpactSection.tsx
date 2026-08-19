'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import SectionHeader from './SectionHeader';

interface CounterProps {
  end: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  duration?: number;
  color: string;
}

function AnimatedCounter({ end, suffix = '', prefix = '', decimals = 0, duration = 2, color }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!isInView || hasAnimated.current) return;
    hasAnimated.current = true;

    const startTime = Date.now();
    const durationMs = duration * 1000;

    const animate = () => {
      const now = Date.now();
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);

      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * end;

      setCount(decimals > 0 ? parseFloat(current.toFixed(decimals)) : Math.floor(current));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, end, duration, decimals]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}{decimals > 0 ? count.toFixed(decimals) : count}{suffix}
    </span>
  );
}

const stats = [
  { label: 'ECPC Ranking', value: 9, prefix: 'Top ', suffix: '', color: '#0EA5E9', icon: '🏆', description: 'In Egypt (3 consecutive years)' },
  { label: 'Projects Built', value: 10, suffix: '+', color: '#06B6D4', icon: '🚀', description: 'Real-World & Deployed' },
  { label: 'Technologies', value: 43, suffix: '', color: '#10B981', icon: '⚡', description: 'Languages, Frameworks & Tools' },
  { label: 'Competitions', value: 8, suffix: '+', color: '#f59e0b', icon: '🥇', description: 'National & International' },
  { label: 'Years Experience', value: 4, suffix: '+', color: '#f43f5e', icon: '💼', description: 'Freelance & Professional' },
  { label: 'Prepify Users', value: 1000, suffix: '+', color: '#0EA5E9', icon: '📊', description: 'Active Users on EdTech Platform' },
];

export default function ImpactSection() {
  return (
    <section id="impact" className="section-shell">
      <div className="section-inner">
        <SectionHeader
          index="03"
          label="Impact"
          title="Proof in the"
          highlight="numbers"
          description="Awards, shipped products, and platforms with real users, not placeholders."
        />

        <div className="grid grid-cols-2 gap-2.5 min-[420px]:gap-3 md:grid-cols-3 md:gap-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              transition={{ delay: index * 0.06, duration: 0.45 }}
              className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-3.5 text-left sm:p-5 md:p-6 transition-colors hover:border-white/[0.14]"
            >
              <div
                className="mb-3 text-2xl font-semibold tracking-tight sm:text-3xl md:text-4xl"
                style={{ color: stat.color }}
              >
                <AnimatedCounter
                  end={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  decimals={stat.decimals || 0}
                  color={stat.color}
                />
              </div>
              <div className="text-sm font-medium text-white/75">{stat.label}</div>
              <div className="mt-1 text-xs leading-5 text-white/40">{stat.description}</div>
            </motion.div>
          ))}
        </div>

        <motion.ul
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mt-8 flex flex-wrap gap-2"
        >
          {[
            'AAFFIAT 1st Place, Egypt',
            'iSchool Most Promising Project',
            'IEEE YESIST12 World Finals',
            'Fanni Mobtaker Finalist',
            'ECPC Top 9 in Egypt',
            'WorldSkills Representative ×2',
          ].map((badge) => (
            <li
              key={badge}
              className="rounded-full border border-white/[0.07] bg-white/[0.025] px-3 py-1.5 text-[12px] text-white/45"
            >
              {badge}
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
