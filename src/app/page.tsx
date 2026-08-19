'use client';

import { useState, useCallback } from 'react';
import dynamic from 'next/dynamic';
import { AnimatePresence } from 'framer-motion';
import SmoothScroll from '@/components/portfolio/SmoothScroll';
import CustomCursor from '@/components/portfolio/CustomCursor';
import ParticleField from '@/components/portfolio/ParticleField';
import Navigation from '@/components/portfolio/Navigation';
import ScrollProgress from '@/components/portfolio/ScrollProgress';
import HeroSection from '@/components/portfolio/HeroSection';
import TimelineSection from '@/components/portfolio/TimelineSection';
import ResearchSection from '@/components/portfolio/ResearchSection';
import ImpactSection from '@/components/portfolio/ImpactSection';
import SkillsGalaxy from '@/components/portfolio/SkillsGalaxy';
import ProjectsSection from '@/components/portfolio/ProjectsSection';
import WhyMeSection from '@/components/portfolio/WhyMeSection';
import ContactSection from '@/components/portfolio/ContactSection';
import type { ProjectData } from '@/components/portfolio/ProjectDetail';

const Preloader = dynamic(() => import('@/components/portfolio/Preloader'), {
  ssr: false,
});

const ProjectDetail = dynamic(() => import('@/components/portfolio/ProjectDetail'), {
  ssr: false,
});

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);

  const handleLoadComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  const handleProjectClick = useCallback((project: ProjectData) => {
    setSelectedProject(project);
  }, []);

  const handleCloseProject = useCallback(() => {
    setSelectedProject(null);
  }, []);

  return (
    <SmoothScroll>
      <div className="relative min-h-dvh flex flex-col bg-[#050505] overflow-x-hidden">
        <AnimatePresence>
          {isLoading && <Preloader key="preloader" onComplete={handleLoadComplete} />}
        </AnimatePresence>
        <CustomCursor />
        <ScrollProgress />
        <ParticleField />
        <Navigation />
        <main className="flex-1">
          <HeroSection />
          <TimelineSection />
          <ResearchSection />
          <ImpactSection />
          <SkillsGalaxy />
          <ProjectsSection onProjectClick={handleProjectClick} />
          <WhyMeSection />
          <ContactSection />
        </main>
        <ProjectDetail project={selectedProject} onClose={handleCloseProject} />
      </div>
    </SmoothScroll>
  );
}
