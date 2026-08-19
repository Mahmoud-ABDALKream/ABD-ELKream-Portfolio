'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { CURRENT_ROLE, SECURECODE_URL, XOPERATIONS_URL } from '@/lib/identity';
import SectionHeader from './SectionHeader';

const terminalLines = [
  { text: '$ whoami', type: 'command' as const },
  { text: 'mahmoud-abdelkream', type: 'output' as const },
  { text: '$ cat role.txt', type: 'command' as const },
  { text: CURRENT_ROLE, type: 'output' as const },
  { text: '$ echo $STATUS', type: 'command' as const },
  { text: 'Available for internships · research · collaborations', type: 'output' as const },
  { text: '$ cat mission.txt', type: 'command' as const },
  { text: 'Building technology that serves people', type: 'output' as const },
  { text: '$ echo "Let\'s build something that lasts"', type: 'command' as const },
  { text: "Let's build something that lasts.", type: 'output' as const },
];

const socialLinks = [
  {
    name: 'GitHub',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
      </svg>
    ),
    url: 'https://github.com/Mahmoud-ABDALKream',
    color: '#f0f0f0',
  },
  {
    name: 'LinkedIn',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
    url: 'https://www.linkedin.com/in/mahmoud-ahmed-abdelkream/',
    color: '#0077b5',
  },
  {
    name: 'SecureCode',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
    url: SECURECODE_URL,
    color: '#10B981',
  },
  {
    name: 'XOperations',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    url: XOPERATIONS_URL,
    color: '#0EA5E9',
  },
  {
    name: 'Email',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    url: 'mailto:mahmoudabdelkreambusiness@gmail.com',
    color: '#06B6D4',
  },
];

export default function ContactSection() {
  const [visibleLines, setVisibleLines] = useState<number>(0);
  const [copied, setCopied] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  useEffect(() => {
    if (!isInView || visibleLines >= terminalLines.length) return;
    const timer = setTimeout(
      () => setVisibleLines((prev) => prev + 1),
      visibleLines === 0 ? 200 : 420
    );
    return () => clearTimeout(timer);
  }, [visibleLines, isInView]);

  const copyEmail = () => {
    navigator.clipboard.writeText('mahmoudabdelkreambusiness@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" ref={sectionRef} className="section-shell">
      <div className="section-inner max-w-5xl">
        <SectionHeader
          index="07"
          label="Contact"
          title="Let's build something"
          highlight="that matters"
          description="Co-Founder | AI & Business Researcher @ SecureCode. Open to internships, research, and collaborations."
        />

        <div className="grid gap-5 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.025]"
          >
            <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3">
              <div className="flex gap-1.5">
                <div className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <div className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <div className="h-2.5 w-2.5 rounded-full bg-white/15" />
              </div>
              <span className="ml-2 text-[11px] text-white/30">whoami</span>
            </div>

            <div className="min-h-[260px] p-4 font-mono text-[12px] leading-6 sm:p-5 sm:text-[13px]">
              <AnimatePresence>
                {terminalLines.slice(0, visibleLines).map((line, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.25 }}
                    className={`mb-1.5 break-words ${line.type === 'command' ? 'text-[#7DD3FC]' : 'text-white/50'}`}
                  >
                    {line.text}
                  </motion.div>
                ))}
              </AnimatePresence>
              {visibleLines >= terminalLines.length && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-[#7DD3FC] terminal-cursor"
                >
                  $
                </motion.span>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="space-y-4"
          >
            <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5">
              <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.16em] text-white/35">Email</p>
              <div className="flex items-start justify-between gap-3">
                <span className="break-all text-sm leading-6 text-white/70">
                  mahmoudabdelkreambusiness@gmail.com
                </span>
                <button
                  onClick={copyEmail}
                  className="shrink-0 rounded-lg border border-white/[0.08] px-3 py-1.5 text-xs text-white/45 transition-colors hover:text-white/80"
                  data-cursor-pointer
                >
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5">
              <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.16em] text-white/35">Availability</p>
              <p className="text-sm leading-6 text-white/55">
                Internships · Research · Collaborations · University applications
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5">
              <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.16em] text-white/35">Links</p>
              <div className="grid grid-cols-2 gap-2">
                {socialLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-w-0 items-center gap-2.5 rounded-xl border border-white/[0.06] px-2.5 py-2.5 text-xs text-white/50 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/15 hover:text-white/80 sm:px-3 sm:text-sm"
                    data-cursor-pointer
                  >
                    <span className="text-white/40">{link.icon}</span>
                    {link.name}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <footer className="mt-16 border-t border-white/[0.06] pt-8">
          <div className="flex flex-col items-start justify-between gap-3 text-xs text-white/30 md:flex-row md:items-center">
            <span>Mahmoud Abd Elkream · {new Date().getFullYear()}</span>
            <span>Designed & built as a working product, not a template.</span>
          </div>
        </footer>
      </div>
    </section>
  );
}
