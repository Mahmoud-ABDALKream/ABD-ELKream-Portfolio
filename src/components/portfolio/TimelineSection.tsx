'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import SectionHeader from './SectionHeader';
import SecureCodeLogo from './SecureCodeLogo';

const timelineEvents = [
  {
    year: '2021',
    title: 'Freelance Journey Begins',
    description: 'Started building websites on Upwork at age 16, learned to deliver real solutions for real clients across different industries and time zones. Built custom WordPress solutions on Freelancer.com.',
    icon: '💼',
    color: '#0EA5E9',
  },
  {
    year: '2022',
    title: 'WordPress & Full-Stack Growth',
    description: 'Expanded into WordPress development on Freelancer.com. Built custom themes, plugins, and full-stack solutions. Deepened expertise in web technologies and client communication.',
    icon: '🌐',
    color: '#06B6D4',
  },
  {
    year: '2023',
    title: 'Competitive Programming & Science Fairs',
    description: 'Competed in ECPC (Top 9 in Egypt for 3 consecutive years). Represented Egypt at Intel ISEF & ISF. Selected for WorldSkills Egypt twice. Started solving algorithmic challenges under pressure.',
    icon: '🏆',
    color: '#f59e0b',
  },
  {
    year: '2024',
    title: 'AquaFlow & International Recognition',
    description: 'Built AquaFlow, a smart IoT water management system supporting SDG 6. Won Finalist at Fanni Mobtaker 2024, featured on ON TV & Al-Hayat TV. Qualified for IEEE YESIST12 World Finals in Tunisia (5th in Egypt). Aqua Flow selected to represent WE Schools at EduTech/NASS Academy.',
    icon: '💧',
    color: '#10B981',
  },
  {
    year: '2025',
    title: 'XOperations & AAFFIAT Victory',
    description: 'Co-founded XOperations, built 10+ real-world projects across sectors. Won 1st place representing Egypt at AAFFIAT (Afro-Asian Forum), honored by the Minister of Communications. Won Most Promising Project Award at iSchool Startup Teens Finals with Medoniq.',
    icon: '🚀',
    color: '#0EA5E9',
  },
  {
    year: '2025',
    title: 'Design Leadership & Community Impact',
    description: 'Led UI/UX for TEDx Dokki Youth and IEEE EUI SB. Represented XOperations at TEDx, announced free Programming & Software Development course. Competed at TechTank with Medoniq. IEEE YESIST12 Malaysia Finals (Top 1000 Worldwide).',
    icon: '🎨',
    color: '#06B6D4',
  },
  {
    year: '2026',
    title: 'EdTech & Open Source Impact',
    description: 'Launched Prepify, EdTech platform serving 1,000+ university students with 670+ questions and admin analytics. Built AccessMap Egypt, open-source accessibility map with bilingual support and production-grade testing. Participated in Creativa AI Hackathon.',
    icon: '📚',
    color: '#10B981',
  },
  {
    year: '2026',
    title: 'Co-Founder @ SecureCode',
    description: 'Current role: Co-Founder | AI & Business Researcher at SecureCode. Full-time in Alexandria, building the product at usesecurecode.tech so teams can ship AI-assisted code without giving up security.',
    icon: '🛡️',
    color: '#22C55E',
  },
  {
    year: 'Future',
    title: 'Global Impact Vision',
    description: 'Applying to top international universities. Scaling SecureCode and Medoniq. Building AI-powered healthcare solutions. Expanding XOperations into a student community powerhouse.',
    icon: '🌟',
    color: '#0EA5E9',
  },
];

function TimelineItem({ event, index }: { event: typeof timelineEvents[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const isLeft = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
      transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`relative mb-10 flex items-center pl-8 md:mb-14 md:pl-0 ${
        isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
      }`}
    >
      <div className={`w-full md:w-5/12 ${isLeft ? 'md:pr-10' : 'md:pl-10'}`}>
        <motion.div
          whileHover={{ y: -3 }}
          transition={{ duration: 0.25 }}
          className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5 md:p-6"
        >
          <div className="mb-3 flex items-center gap-3">
            {event.title.includes('SecureCode') ? (
              <SecureCodeLogo size={22} />
            ) : (
              <span className="text-lg leading-none">{event.icon}</span>
            )}
            <span
              className="rounded-full px-2.5 py-0.5 text-[11px] font-medium tracking-wide"
              style={{
                color: event.color,
                backgroundColor: `${event.color}14`,
              }}
            >
              {event.year}
            </span>
          </div>

          <h3 className="mb-2 text-lg font-semibold tracking-tight text-white md:text-xl">
            {event.title}
          </h3>
          <p className="text-sm leading-6 text-white/50">
            {event.description}
          </p>
        </motion.div>
      </div>

      <div className="relative hidden w-2/12 justify-center md:flex">
        <motion.div
          initial={{ scale: 0 }}
          animate={isInView ? { scale: 1 } : { scale: 0 }}
          transition={{ delay: 0.2, duration: 0.4, type: 'spring' }}
          className="relative z-10 h-3 w-3 rounded-full"
          style={{
            backgroundColor: event.color,
            boxShadow: `0 0 0 4px ${event.color}22`,
          }}
        />
      </div>

      {/* Spacer */}
      <div className="hidden md:block w-5/12" />
    </motion.div>
  );
}

export default function TimelineSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  return (
    <section id="journey" ref={containerRef} className="section-shell">
      <div className="section-inner mb-12 md:mb-16">
        <SectionHeader
          index="01"
          label="Journey"
          title="From freelance work to"
          highlight="shipped products"
          description="Started at 16 on Upwork. Today: 1st place for Egypt at AAFFIAT, and products used by 1,000+ people."
        />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-1 md:px-0">
        {/* Central line - desktop */}
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2">
          <div className="absolute inset-0 bg-white/5" />
          <motion.div
            className="absolute top-0 w-full bg-gradient-to-b from-[#0EA5E9] to-[#06B6D4] origin-top"
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{ duration: 2, ease: [0.25, 0.46, 0.45, 0.94] }}
          />
        </div>

        {/* Mobile line */}
        <div className="md:hidden absolute left-4 top-0 bottom-0 w-px bg-white/5" />

        {timelineEvents.map((event, index) => (
          <TimelineItem key={`${event.year}-${index}`} event={event} index={index} />
        ))}
      </div>
    </section>
  );
}
