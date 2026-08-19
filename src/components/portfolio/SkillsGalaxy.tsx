'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeader from './SectionHeader';
import { setSmoothScrollLocked } from '@/lib/scroll';

interface Skill {
  name: string;
  category: string;
  level: number;
  color: string;
  years: string;
  description: string;
}

const skills: Skill[] = [
  { name: 'JavaScript (ES6+)', category: 'Languages', level: 95, color: '#f7df1e', years: '4+ yrs', description: 'Primary language across product UIs, APIs, and tooling, from ES modules to async-heavy client work.' },
  { name: 'TypeScript', category: 'Languages', level: 92, color: '#3178c6', years: '3+ yrs', description: 'Typed contracts for Next.js apps, design-system components, and safer refactors on shipped products.' },
  { name: 'Python', category: 'Languages', level: 80, color: '#3776ab', years: '3+ yrs', description: 'Scripts, data pipelines, and competition work, used wherever a fast prototype or analysis is needed.' },
  { name: 'PHP', category: 'Languages', level: 78, color: '#777bb4', years: '3+ yrs', description: 'Laravel and WordPress backends for client work, forms, auth, and content systems that actually ship.' },
  { name: 'Dart', category: 'Languages', level: 82, color: '#0175c2', years: '2+ yrs', description: 'Flutter apps for Medoniq and companion products, shared models with the web stack.' },
  { name: 'C', category: 'Languages', level: 72, color: '#a8b9cc', years: '3+ yrs', description: 'Competitive programming and embedded/IoT foundations, memory, performance, and low-level control.' },
  { name: 'React', category: 'Frontend', level: 94, color: '#61dafb', years: '4+ yrs', description: 'Component architecture, state, and interaction design for dashboards, marketing sites, and product UIs.' },
  { name: 'Next.js', category: 'Frontend', level: 90, color: '#ffffff', years: '3+ yrs', description: 'App Router, SSR/SSG, and production deploys, Medoniq, this portfolio, and client products.' },
  { name: 'HTML5', category: 'Frontend', level: 96, color: '#e34f26', years: '5+ yrs', description: 'Semantic structure, accessibility, and markup that holds up in real browsers, not just demos.' },
  { name: 'CSS3', category: 'Frontend', level: 94, color: '#1572b6', years: '5+ yrs', description: 'Layout, motion, and visual systems, from custom properties to production-grade responsive CSS.' },
  { name: 'Tailwind CSS', category: 'Frontend', level: 93, color: '#38bdf8', years: '3+ yrs', description: 'Fast, consistent UI implementation with a token-like utility layer across product and marketing surfaces.' },
  { name: 'Bootstrap', category: 'Frontend', level: 85, color: '#7952b3', years: '4+ yrs', description: 'Rapid client sites and admin layouts where a proven grid and components beat a custom system.' },
  { name: 'Redux', category: 'Frontend', level: 78, color: '#764abc', years: '2+ yrs', description: 'Predictable client state for multi-view apps when local state and context are no longer enough.' },
  { name: 'Framer Motion', category: 'Frontend', level: 88, color: '#bb4b96', years: '2+ yrs', description: 'Interaction, page transitions, and micro-motion that make product UI feel intentional, used throughout this site.' },
  { name: 'Three.js', category: 'Frontend', level: 70, color: '#049ef4', years: '1+ yr', description: '3D product storytelling for AquaFlow, GLB scenes and lightweight WebGL without drowning the page.' },
  { name: 'Node.js', category: 'Backend', level: 88, color: '#3c873a', years: '3+ yrs', description: 'APIs, auth, and real-time services, SecureChat, Medoniq, and internal XOperations tooling.' },
  { name: 'Laravel', category: 'Backend', level: 80, color: '#ff2d20', years: '2+ yrs', description: 'Structured PHP backends for client products, routing, Eloquent, and admin workflows.' },
  { name: 'REST APIs', category: 'Backend', level: 90, color: '#0EA5E9', years: '4+ yrs', description: 'Clear resource contracts between web, mobile, and IoT clients, versioned, documented, and tested.' },
  { name: 'Firebase', category: 'Backend', level: 82, color: '#ffca28', years: '3+ yrs', description: 'Auth, realtime data, and fast MVPs when a product needs to be in users’ hands this week.' },
  { name: 'Supabase', category: 'Backend', level: 84, color: '#3ecf8e', years: '2+ yrs', description: 'Postgres + auth + storage as a product backend, used when we want SQL without standing up a full stack.' },
  { name: 'PostgreSQL', category: 'Backend', level: 86, color: '#336791', years: '3+ yrs', description: 'Relational models for health records, users, and analytics, integrity first, then speed.' },
  { name: 'MySQL', category: 'Backend', level: 84, color: '#4479a1', years: '4+ yrs', description: 'Client databases, e-commerce, and WordPress-era backends still running in production.' },
  { name: 'Postman', category: 'Backend', level: 88, color: '#ff6c37', years: '3+ yrs', description: 'Collections, environments, and regression checks before an API ever hits a UI.' },
  { name: 'Figma', category: 'Design', level: 94, color: '#f24e1e', years: '4+ yrs', description: 'Product UI, prototypes, and design systems, from TEDx and IEEE work to HealthTech flows.' },
  { name: 'UI Design', category: 'Design', level: 92, color: '#0EA5E9', years: '4+ yrs', description: 'Layout, type, and visual hierarchy for interfaces people actually use under stress, clinics, water, exams.' },
  { name: 'UX Research', category: 'Design', level: 86, color: '#06B6D4', years: '3+ yrs', description: 'Interviews, flows, and assumption-testing before pixels, especially for elderly and family-care products.' },
  { name: 'Prototyping', category: 'Design', level: 90, color: '#10B981', years: '4+ yrs', description: 'Clickable Figma and coded prototypes that sell the idea in a pitch and de-risk build decisions.' },
  { name: 'Design Systems', category: 'Design', level: 85, color: '#a78bfa', years: '2+ yrs', description: 'Tokens, components, and documentation so a product can grow without visual drift.' },
  { name: 'Wireframing', category: 'Design', level: 90, color: '#94a3b8', years: '4+ yrs', description: 'Low-fidelity structure first, information architecture before decoration.' },
  { name: 'Photoshop', category: 'Design', level: 80, color: '#31a8ff', years: '4+ yrs', description: 'Asset prep, retouching, and campaign visuals for products and competition pitches.' },
  { name: 'Illustrator', category: 'Design', level: 76, color: '#ff9a00', years: '3+ yrs', description: 'Marks, icons, and vector systems that stay sharp from a favicon to a stage screen.' },
  { name: 'Vercel', category: 'Cloud', level: 90, color: '#ffffff', years: '3+ yrs', description: 'Preview deploys, production Next.js, and the loop from PR to live URL.' },
  { name: 'Git & GitHub', category: 'Cloud', level: 93, color: '#f05032', years: '5+ yrs', description: 'Branching, reviews, and open-source work, AccessMap, product repos, and team collaboration.' },
  { name: 'Cloudflare', category: 'Cloud', level: 78, color: '#f6821f', years: '2+ yrs', description: 'DNS, caching, and edge protection for public product domains.' },
  { name: 'AWS', category: 'Cloud', level: 70, color: '#ff9900', years: '1+ yr', description: 'S3, compute, and the pieces you need when a product outgrows a single PaaS.' },
  { name: 'Google Cloud', category: 'Cloud', level: 68, color: '#4285f4', years: '1+ yr', description: 'Cloud services for data and hosting experiments around IoT and analytics.' },
  { name: 'Azure', category: 'Cloud', level: 64, color: '#0078d4', years: '1+ yr', description: 'Familiarity from academic and enterprise-facing work, not the daily driver, but not foreign.' },
  { name: 'Flutter', category: 'Mobile & IoT', level: 84, color: '#02569b', years: '2+ yrs', description: 'Cross-platform mobile for Medoniq, one codebase, native-feeling health workflows.' },
  { name: 'Arduino', category: 'Mobile & IoT', level: 82, color: '#00979c', years: '3+ yrs', description: 'Sensors, actuators, and firmware for AquaFlow and energy prototypes.' },
  { name: 'IoT', category: 'Mobile & IoT', level: 86, color: '#06B6D4', years: '3+ yrs', description: 'MQTT, edge alerts, and hardware-to-dashboard loops for water and energy systems.' },
  { name: 'WordPress', category: 'Mobile & IoT', level: 88, color: '#21759b', years: '4+ yrs', description: 'Custom themes and client sites from the freelance years, still a reliable delivery vehicle.' },
  { name: 'Jira', category: 'Mobile & IoT', level: 80, color: '#0052cc', years: '2+ yrs', description: 'Sprint boards and issue hygiene for multi-person product work at XOperations.' },
  { name: 'Agile / Scrum', category: 'Mobile & IoT', level: 84, color: '#10B981', years: '3+ yrs', description: 'Short cycles, demos, and shipping in public, competitions and startup delivery, not ceremony.' },
];

const categories = ['All', 'Languages', 'Frontend', 'Backend', 'Design', 'Cloud', 'Mobile & IoT'];

const tallIndexes = new Set([0, 3, 8, 11, 16, 21, 27, 32]);

function MarqueeRow({ items, reverse = false, duration = 42 }: { items: string[]; reverse?: boolean; duration?: number }) {
  const loop = [...items, ...items];

  return (
    <div className="relative overflow-hidden py-1 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
      <motion.div
        className="flex w-max gap-2.5"
        animate={{ x: reverse ? ['-50%', '0%'] : ['0%', '-50%'] }}
        transition={{ duration, repeat: Infinity, ease: 'linear' }}
      >
        {loop.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="shrink-0 rounded-full border border-white/[0.07] bg-white/[0.03] px-3 py-1 text-[11px] text-white/40"
          >
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

function SkillCard({
  skill,
  index,
  isTall,
  onClick,
}: {
  skill: Skill;
  index: number;
  isTall: boolean;
  onClick: () => void;
}) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const [spot, setSpot] = useState({ x: 0, y: 0, active: false });

  const onMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setSpot({ x: e.clientX - rect.left, y: e.clientY - rect.top, active: true });
  };

  return (
    <motion.button
      ref={cardRef}
      type="button"
      data-cursor-pointer
      onClick={onClick}
      onMouseMove={onMove}
      onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.03, 0.35) }}
      whileHover={{ y: -4 }}
      className="group relative h-full overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.025] text-left transition-colors hover:border-white/[0.14]"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: spot.active
            ? `radial-gradient(220px circle at ${spot.x}px ${spot.y}px, ${skill.color}22, transparent 55%)`
            : 'transparent',
        }}
      />
      <div className={`relative flex h-full flex-col p-4 md:p-5 ${isTall ? 'min-h-[184px]' : 'min-h-[148px]'}`}>
        <div className="mb-3 flex items-start justify-between gap-3">
          <span
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.08] text-[11px] font-semibold"
            style={{ color: skill.color, background: `${skill.color}14` }}
          >
            {skill.name.slice(0, 2).toUpperCase()}
          </span>
          <span className="text-[10px] uppercase tracking-[0.14em] text-white/30">{skill.years}</span>
        </div>
        <h3 className="text-sm font-medium tracking-tight text-white break-words leading-snug">{skill.name}</h3>
        <p className="mt-1 text-[11px] text-white/35">{skill.category}</p>
        {isTall && (
          <p className="mt-3 line-clamp-3 text-[12px] leading-5 text-white/40">{skill.description}</p>
        )}
        <div className="mt-auto pt-4">
          <div className="mb-1.5 flex items-center justify-between text-[10px] text-white/35">
            <span>Proficiency</span>
            <span>{skill.level}%</span>
          </div>
          <div className="h-[3px] overflow-hidden rounded-full bg-white/[0.06]">
            <motion.div
              className="h-full rounded-full"
              style={{ background: skill.color }}
              initial={{ width: 0 }}
              whileInView={{ width: `${skill.level}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
            />
          </div>
        </div>
      </div>
    </motion.button>
  );
}

function SkillDetailSheet({ skill, onClose }: { skill: Skill; onClose: () => void }) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))]"
      data-lenis-prevent
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onPointerDown={(e) => {
          e.preventDefault();
          onClose();
        }}
      />
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.97 }}
        transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="relative w-full max-w-md max-h-[min(90dvh,40rem)] overflow-y-auto rounded-2xl border border-white/[0.1] bg-[#0a0a0a] p-5 shadow-2xl sm:p-6"
      >
        <div
          className="pointer-events-none absolute -top-24 right-0 h-48 w-48 rounded-full blur-3xl"
          style={{ background: `${skill.color}22` }}
        />
        <div className="relative mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="mb-1 text-[11px] uppercase tracking-[0.16em] text-white/35">{skill.category}</p>
            <h3 className="text-xl font-semibold tracking-tight text-white">{skill.name}</h3>
          </div>
          <button
            onPointerDown={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onClose();
            }}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-white/40 transition-colors hover:border-white/20 hover:text-white"
            aria-label="Close skill details"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <p className="relative mb-6 text-sm leading-6 text-white/55">{skill.description}</p>
        <div className="relative mb-2 flex items-center justify-between text-xs text-white/40">
          <span>{skill.years} in use</span>
          <span>{skill.level}%</span>
        </div>
        <div className="relative h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
          <motion.div
            className="h-full rounded-full"
            style={{ background: skill.color }}
            initial={{ width: 0 }}
            animate={{ width: `${skill.level}%` }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}

function CategoryFilter({
  active,
  onChange,
}: {
  active: string;
  onChange: (category: string) => void;
}) {
  return (
    <div className="mb-8 flex flex-wrap gap-2">
      {categories.map((category) => {
        const isActive = active === category;
        return (
          <button
            key={category}
            type="button"
            data-cursor-pointer
            onClick={() => onChange(category)}
            className={`relative rounded-full min-h-9 px-3 py-1.5 text-[12px] transition-colors ${
              isActive ? 'text-white' : 'text-white/40 hover:text-white/70'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="skill-filter"
                className="absolute inset-0 rounded-full border border-white/15 bg-white/[0.08]"
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
              />
            )}
            <span className="relative z-10">{category}</span>
          </button>
        );
      })}
    </div>
  );
}

function FloatingOrbs() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#0EA5E9]/10 blur-3xl"
        animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -right-16 top-40 h-80 w-80 rounded-full bg-[#06B6D4]/10 blur-3xl"
        animate={{ x: [0, -30, 0], y: [0, 40, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-[#10B981]/8 blur-3xl"
        animate={{ x: [0, 24, 0], y: [0, -28, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  );
}

export default function SkillsGalaxy() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const filtered = activeCategory === 'All' ? skills : skills.filter((s) => s.category === activeCategory);

  useEffect(() => {
    if (selectedSkill) {
      document.body.style.overflow = 'hidden';
      setSmoothScrollLocked(true);
    } else {
      document.body.style.overflow = '';
      setSmoothScrollLocked(false);
    }
    return () => {
      document.body.style.overflow = '';
      setSmoothScrollLocked(false);
    };
  }, [selectedSkill]);

  useEffect(() => {
    if (!selectedSkill) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedSkill(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedSkill]);

  const totalSkills = skills.length;
  const avgProficiency = Math.round(skills.reduce((a, s) => a + s.level, 0) / skills.length);
  const closeSkill = useCallback(() => setSelectedSkill(null), []);

  const marqueeA = skills.slice(0, 14).map((s) => s.name);
  const marqueeB = skills.slice(14, 28).map((s) => s.name);
  const marqueeC = skills.slice(28).map((s) => s.name);

  return (
    <section ref={sectionRef} id="skills" className="section-shell overflow-hidden">
      <FloatingOrbs />

      <div className="section-inner">
        <SectionHeader
          index="04"
          label="Skills"
          title="A working stack across"
          highlight="product & engineering"
          description={`Frontend, backend, design systems, cloud, and IoT, ${categories.length - 1} domains used on shipped work.`}
        />

        <motion.div
          className="mb-10 space-y-1.5"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <MarqueeRow items={marqueeA} duration={48} />
          <MarqueeRow items={marqueeB} reverse duration={54} />
          <MarqueeRow items={marqueeC} duration={44} />
        </motion.div>

        <CategoryFilter active={activeCategory} onChange={setActiveCategory} />

        <motion.div layout className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((skill, index) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                className={`h-full ${tallIndexes.has(skills.indexOf(skill)) && activeCategory === 'All' ? 'md:row-span-2' : ''}`}
              >
                <SkillCard
                  skill={skill}
                  index={index}
                  isTall={tallIndexes.has(skills.indexOf(skill)) && activeCategory === 'All'}
                  onClick={() => setSelectedSkill(skill)}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-12 flex flex-wrap gap-8 md:gap-12">
          {[
            { label: 'Tools in stack', value: `${totalSkills}` },
            { label: 'Avg. proficiency', value: `${avgProficiency}%` },
            { label: 'Domains', value: `${categories.length - 1}` },
          ].map((stat) => (
            <div key={stat.label} className="text-left">
              <motion.div
                className="text-2xl font-semibold tracking-tight md:text-[1.75rem]"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                {stat.value}
              </motion.div>
              <div className="mt-1 text-[11px] uppercase tracking-[0.14em] text-white/35">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedSkill && <SkillDetailSheet skill={selectedSkill} onClose={closeSkill} />}
      </AnimatePresence>
    </section>
  );
}
