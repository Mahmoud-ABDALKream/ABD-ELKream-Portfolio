'use client';

import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { setSmoothScrollLocked } from '@/lib/scroll';

export interface ProjectData {
  title: string;
  tagline: string;
  description: string;
  why?: string;
  audience?: string;
  problem?: string;
  solution?: string;
  outcome?: string;
  keyFeatures?: string[];
  techStack: string[];
  architecture?: { label: string; value: string }[];
  award?: string;
  github?: string;
  liveDemo?: string;
  image: string;
  liveShot?: boolean;
  color: string;
  emoji: string;
}

interface ProjectDetailProps {
  project: ProjectData | null;
  onClose: () => void;
}

export default function ProjectDetail({ project, onClose }: ProjectDetailProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Lock body scroll when detail is open
  useEffect(() => {
    if (project) {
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
  }, [project]);

  // Escape key handler
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] bg-[#050505]/98 backdrop-blur-xl"
        >
          <div
            ref={scrollRef}
            data-lenis-prevent
            className="h-full overflow-y-auto custom-scrollbar"
            style={{ scrollbarWidth: 'thin', scrollbarColor: 'rgba(14,165,233,0.2) transparent' }}
          >
            {/* Close button */}
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ delay: 0.2, duration: 0.3 }}
              onClick={onClose}
              className="fixed top-[max(1rem,env(safe-area-inset-top))] right-4 z-[110] h-11 w-11 rounded-full glass border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-[#0EA5E9]/30 transition-all duration-300 group md:top-6 md:right-6 md:h-12 md:w-12"
              data-cursor-pointer
              aria-label="Close project detail"
            >
              <svg className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </motion.button>

            {/* Back button */}
            <motion.button
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ delay: 0.2, duration: 0.3 }}
              onClick={onClose}
              className="fixed top-[max(1rem,env(safe-area-inset-top))] left-4 z-[110] flex items-center gap-2 rounded-full glass border border-white/10 px-3 py-2 text-white/50 hover:text-white hover:border-[#0EA5E9]/30 transition-all duration-300 group md:top-6 md:left-6 md:px-4"
              data-cursor-pointer
            >
              <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span className="hidden text-xs tracking-wide sm:inline">Back</span>
            </motion.button>

            {/* Hero Image */}
            <motion.div
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.6 }}
              className="relative w-full h-[40vh] md:h-[50vh] overflow-hidden"
            >
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="100vw"
                className="object-cover object-top"
                priority
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/50 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#050505]/30 to-transparent" />

              {/* Color accent glow */}
              <div
                className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full blur-[120px] opacity-20"
                style={{ backgroundColor: project.color }}
              />
            </motion.div>

            {/* Content */}
            <div className="relative z-10 mx-auto max-w-4xl px-4 pb-[max(6rem,calc(env(safe-area-inset-bottom)+4rem))] pt-4 sm:px-6 md:-mt-24 md:pb-24 -mt-12">
              {/* Title & Tagline */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="mb-12"
              >
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span
                    className="rounded-full px-2.5 py-1 text-[11px] tracking-wide"
                    style={{
                      color: project.color,
                      backgroundColor: `${project.color}14`,
                    }}
                  >
                    Project
                  </span>
                  {project.award && (
                    <span className="rounded-full bg-amber-500/10 px-2.5 py-1 text-[11px] text-amber-200/80">
                      Awarded
                    </span>
                  )}
                </div>

                <h1 className="mb-3 text-[1.75rem] font-semibold tracking-tight text-white sm:text-3xl md:text-5xl">
                  {project.title}
                </h1>
                <p className="text-lg font-normal md:text-xl" style={{ color: project.color }}>
                  {project.tagline}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="mb-10"
              >
                <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.16em] text-white/35">Overview</p>
                <p className="max-w-3xl text-[15px] leading-7 text-white/55">
                  {project.description}
                </p>
              </motion.div>

              {project.why && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.45, duration: 0.55 }}
                  className="mb-10 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5 md:p-6"
                >
                  <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.16em] text-white/35">Why it was built</p>
                  <p className="text-[15px] leading-7 text-white/55">{project.why}</p>
                </motion.div>
              )}

              {(project.problem || project.audience) && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.55 }}
                  className="mb-10 grid gap-4 md:grid-cols-2"
                >
                  {project.problem && (
                    <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5">
                      <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.16em] text-white/35">The problem</p>
                      <p className="text-sm leading-6 text-white/50">{project.problem}</p>
                    </div>
                  )}
                  {project.audience && (
                    <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5">
                      <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.16em] text-white/35">Who it serves</p>
                      <p className="text-sm leading-6 text-white/50">{project.audience}</p>
                    </div>
                  )}
                </motion.div>
              )}

              {project.solution && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.55, duration: 0.55 }}
                  className="mb-10 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5 md:p-6"
                >
                  <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.16em] text-white/35">The solution</p>
                  <p className="text-[15px] leading-7 text-white/55">{project.solution}</p>
                </motion.div>
              )}

              {project.outcome && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.58, duration: 0.55 }}
                  className="mb-10 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5 md:p-6"
                >
                  <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.16em] text-white/35">What happened</p>
                  <p className="text-[15px] leading-7 text-white/55">{project.outcome}</p>
                </motion.div>
              )}

              {/* Key Features */}
              {project.keyFeatures && project.keyFeatures.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.6 }}
                  className="mb-10"
                >
                  <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.16em] text-white/35">Key features</p>
                  <div className="grid gap-2.5 md:grid-cols-2">
                    {project.keyFeatures.map((feature, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.55 + index * 0.04, duration: 0.35 }}
                        className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3"
                      >
                        <span className="text-sm leading-6 text-white/55">
                          {feature}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Tech Stack */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.6 }}
                className="mb-10"
              >
                <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.16em] text-white/35">Tech stack</p>
                <div className="flex flex-wrap gap-3">
                  {project.techStack.map((tech, index) => (
                    <motion.div
                      key={tech}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.8 + index * 0.05, duration: 0.3 }}
                      className="px-4 py-2 rounded-xl glass border border-white/5 hover:border-white/10 transition-all group cursor-default"
                    >
                      <span
                        className="text-sm font-mono group-hover:brightness-125 transition-all"
                        style={{ color: project.color }}
                      >
                        {tech}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Architecture */}
              {project.architecture && project.architecture.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.6 }}
                  className="mb-10"
                >
                  <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.16em] text-white/35">Architecture</p>
                  <div className="glass rounded-2xl p-6 md:p-8 relative overflow-hidden">
                    {/* Flow diagram */}
                    <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
                      {project.architecture.map((item, index) => (
                        <div key={item.label} className="flex items-center gap-3 md:gap-4">
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.9 + index * 0.1, duration: 0.4 }}
                            className="glass rounded-xl p-3 text-center min-w-0 w-[calc(50%-0.4rem)] sm:w-auto sm:min-w-[120px] sm:p-4"
                          >
                            <span className="text-[10px] text-white/30 block mb-1 font-mono">{item.label}</span>
                            <span className="text-sm font-mono" style={{ color: project.color }}>{item.value}</span>
                          </motion.div>
                          {index < project.architecture!.length - 1 && (
                            <div className="hidden md:block">
                              <svg className="w-6 h-6 text-white/10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                              </svg>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Award */}
              {project.award && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9, duration: 0.6 }}
                  className="mb-10"
                >
                  <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5 md:p-6">
                    <p className="mb-1 text-[11px] font-medium uppercase tracking-[0.16em] text-white/35">Recognition</p>
                    <p className="text-[15px] leading-7 text-white/70">{project.award}</p>
                  </div>
                </motion.div>
              )}

              {/* Links */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.0, duration: 0.6 }}
                className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap"
              >
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex w-full items-center justify-center gap-3 px-6 py-3 rounded-xl glass border border-white/10 hover:border-white/20 transition-all sm:w-auto"
                    data-cursor-pointer
                  >
                    <svg className="w-5 h-5 text-white/40 group-hover:text-white/70 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                    <span className="text-sm text-white/50 group-hover:text-white/80 transition-colors font-mono">View on GitHub</span>
                    <svg className="w-4 h-4 text-white/20 group-hover:text-white/50 group-hover:translate-x-1 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                )}
                {project.liveDemo && (
                  <a
                    href={project.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative flex w-full items-center justify-center gap-3 px-6 py-3 rounded-xl overflow-hidden transition-all sm:w-auto"
                    data-cursor-pointer
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-[#0EA5E9] to-[#06B6D4] opacity-20 group-hover:opacity-30 transition-opacity" />
                    <div className="absolute inset-0 glass" />
                    <div className="relative z-10 flex items-center gap-3">
                      <svg className="w-5 h-5 text-white/40 group-hover:text-white/70 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                      </svg>
                      <span className="text-sm text-white/50 group-hover:text-white/80 transition-colors font-mono">Live Demo</span>
                      <svg className="w-4 h-4 text-white/20 group-hover:text-white/50 group-hover:translate-x-1 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </div>
                  </a>
                )}
              </motion.div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
