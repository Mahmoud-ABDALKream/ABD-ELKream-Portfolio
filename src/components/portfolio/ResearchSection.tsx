'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeader from './SectionHeader';
import SecureCodeLogo from './SecureCodeLogo';

const caseStudies = [
  {
    id: 'securecode',
    title: 'SecureCode',
    tagline: 'Ship faster, stay secure',
    description: 'Current company. As Co-Founder | AI & Business Researcher, I help shape SecureCode so teams can use AI-assisted development without giving up security.',
    problem: 'AI can draft an entire app in minutes, but that speed often ships insecure code, skipped reviews, and unclear ownership of what is safe to deploy.',
    solution: 'Building SecureCode at usesecurecode.tech as a product that keeps security in the loop while developers ship faster with AI-assisted workflows.',
    aiIntegration: 'Researching how AI-generated code is reviewed, secured, and adopted in real product teams, then turning those findings into product decisions.',
    impact: 'Live product at usesecurecode.tech. Role is full-time in Alexandria: Co-Founder | AI & Business Researcher @ SecureCode.',
    future: 'Scale SecureCode as the default way teams ship AI-assisted software with security as a first-class constraint.',
    color: '#22C55E',
    icon: '🛡️',
    tags: ['Startup', 'AI', 'Security', 'Product Research'],
    architecture: [
      { label: 'Role', value: 'Co-Founder' },
      { label: 'Focus', value: 'AI & Business Research' },
      { label: 'Product', value: 'usesecurecode.tech' },
      { label: 'Status', value: 'Current' },
    ],
    award: 'Current role · Co-Founder | AI & Business Researcher @ SecureCode',
  },
  {
    id: 'medoniq',
    title: 'Medoniq',
    tagline: 'AI-Powered Digital Health Platform',
    description: 'A cloud-based digital health platform designed to streamline communication between doctors and patients, centralizing medical records, appointments, and consultations.',
    problem: 'Healthcare communication is fragmented, patients struggle with scattered medical records, missed appointments, and difficulty reaching doctors. Families need a centralized solution to manage health data securely.',
    solution: 'Built a full-stack web application and mobile app for family-centered healthcare management with medication tracking, secure health records, provider communication, and an AI-powered symptom assessment tool.',
    aiIntegration: 'AI-driven diagnostic assistant for preliminary symptom analysis, smart medication reminders with interaction warnings, and predictive health insights based on family health history patterns.',
    impact: 'Won Most Promising Project Award at iSchool Startup Teens Finals 2025. Pitched at the British University in Egypt with judges from Microsoft, WE, and Arab Academy. Potential to serve underserved communities across Egypt and MENA.',
    future: 'Expand to 10+ languages, integrate wearable device data, partner with Egyptian Ministry of Health, and deploy in rural clinics across North Africa.',
    color: '#0EA5E9',
    icon: '🏥',
    tags: ['HealthTech', 'Startup', 'Next.js', 'TypeScript', 'Flutter', 'AI/ML'],
    architecture: [
      { label: 'Frontend', value: 'Next.js + React' },
      { label: 'Mobile', value: 'Flutter + Dart' },
      { label: 'API', value: 'REST + Node.js' },
      { label: 'Database', value: 'PostgreSQL' },
    ],
    award: '🏆 Most Promising Project Award, iSchool Startup Teens Finals 2025',
  },
  {
    id: 'aquaflow',
    title: 'AquaFlow (AURA)',
    tagline: 'Smart Water Control & Energy Conversion System',
    description: 'An innovative IoT-based system supporting SDG 6 (Clean Water & Sanitation) that redefines how households manage water with real-time flow monitoring, leak detection, and elderly-friendly alerts.',
    problem: 'Water scarcity affects 40% of the global population. Existing gasoline generators in factories are costly and polluting. Industrial and residential users need smart, sustainable solutions for both water and energy management.',
    solution: 'Developed a smart water management system that sends alerts if a tap is left open (especially for the elderly), displays water temperature & tank level, detects leaks, lets you set yearly consumption targets, and controls the exact amount of water released.',
    aiIntegration: 'IoT sensor integration for real-time water flow monitoring, temperature control automation via mobile, and predictive analytics for water usage optimization. Solar-battery hybrid system with smart load balancing.',
    impact: 'Finalist at Fanni Mobtaker 2024, featured on ON TV & Al-Hayat TV. Qualified for IEEE YESIST12 World Finals in Tunisia. Aqua Flow selected to represent WE Schools at EduTech/NASS Academy. Couldn\'t attend world finals due to funding, but the journey was invaluable.',
    future: 'Scale to smart city infrastructure, integrate weather prediction for water optimization, and expand the solar conversion system to off-grid communities across Africa.',
    color: '#06B6D4',
    icon: '💧',
    tags: ['IoT', 'Sustainability', 'TypeScript', 'React', 'Vite'],
    architecture: [
      { label: 'Frontend', value: 'React + Vite' },
      { label: '3D', value: 'Three.js + GLB' },
      { label: 'IoT', value: 'Sensors + MQTT' },
      { label: 'Cloud', value: 'Vercel + Node.js' },
    ],
    award: '⚡ Fanni Mobtaker Finalist 2024 · IEEE YESIST12 · EduTech Showcase',
  },
  {
    id: 'cascade',
    title: 'Cascade',
    tagline: 'Hybrid Renewable Energy System',
    description: 'An applied solution that converts existing generator setups into hybrid renewable systems, combining solar and wind energy with smart battery storage and IoT control.',
    problem: 'Factories across Egypt and the Middle East rely on expensive, polluting gasoline generators. Converting to renewable energy is seen as too costly and complex, especially for existing installations.',
    solution: 'Built a retrofit system that integrates solar panels and wind turbines with existing generators, using smart battery storage and IoT-based control to automatically switch between energy sources based on demand and availability.',
    aiIntegration: 'IoT-based energy management with predictive load balancing, automated source switching based on weather forecasts, and real-time efficiency monitoring dashboard with anomaly detection.',
    impact: 'Presented at national EduTech & Innovation Exhibitions. Recognized for innovation in sustainable energy conversion. Potential to reduce factory electricity costs by 40% and emissions by 60%.',
    future: 'Integrate AI-powered energy trading between factories, expand to residential communities, and partner with solar panel manufacturers for integrated deployment packages.',
    color: '#10b981',
    icon: '☀️',
    tags: ['Renewable Energy', 'IoT', 'Innovation', 'Sustainability'],
    architecture: [
      { label: 'Control', value: 'Arduino + Raspberry Pi' },
      { label: 'IoT Hub', value: 'MQTT + Edge' },
      { label: 'Dashboard', value: 'React + D3.js' },
      { label: 'Analytics', value: 'Python + ML' },
    ],
    award: '📺 Featured on ON TV & Al-Hayat TV',
  },
  {
    id: 'xoperations',
    title: 'XOperations',
    tagline: 'Startup Building 10+ Real-World Projects',
    description: 'A startup co-founded in January 2025 that has built over 10 real-world projects across different sectors, from e-commerce platforms to community initiatives. Won 1st place representing Egypt at AAFFIAT and honored by the Minister of Communications.',
    problem: 'Young people in Egypt need access to quality software, design services, and free educational resources. Existing solutions are either too expensive or not accessible to students and small businesses.',
    solution: 'Built XOperations as a multi-project startup delivering 10+ real products across sectors including e-commerce, education, and healthcare. Currently building a student community and preparing free Programming & Software Development courses.',
    aiIntegration: 'Agentic AI integration for SmartCode project, IoT sensor data processing for AquaFlow, AI-powered diagnostics for Medoniq, and predictive analytics for exam readiness in Prepify.',
    impact: 'Won 1st place representing Egypt at AAFFIAT (Afro-Asian Forum for Innovation and Technology). Honored by the Minister of Communications. Won Most Promising Startup Award at iSchool Startup Teens. Represented at TEDx Dokki Youth.',
    future: 'Scale to a student community powerhouse across Egyptian universities. Launch free Programming & Software Development course. Expand project portfolio to 20+ products. Build partnerships with educational institutions.',
    color: '#0EA5E9',
    icon: '🚀',
    tags: ['Startup', 'Full-Stack', 'UI/UX', 'E-commerce', 'Community'],
    architecture: [
      { label: 'Team', value: '4 Co-Founders' },
      { label: 'Projects', value: '10+ Deployed' },
      { label: 'Stack', value: 'Multi-stack' },
      { label: 'Impact', value: 'AAFFIAT Winner' },
    ],
    award: '🏆 AAFFIAT 1st Place Egypt · Minister of Communications Honor',
  },
];

function CaseStudyCard({ study, isActive, onClick }: { study: typeof caseStudies[0]; isActive: boolean; onClick: () => void }) {
  return (
    <motion.button
      onClick={onClick}
      className={`w-full rounded-xl p-4 text-left transition-colors duration-300 ${
        isActive
          ? 'border border-white/[0.1] bg-white/[0.05]'
          : 'border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04]'
      }`}
      style={{
        borderLeft: isActive ? `2px solid ${study.color}` : '2px solid transparent',
      }}
      data-cursor-pointer
    >
      <div className="mb-1.5 flex items-center gap-3">
        {study.id === 'securecode' ? (
          <SecureCodeLogo size={22} />
        ) : (
          <span className="text-lg leading-none">{study.icon}</span>
        )}
        <div>
          <h3 className="text-[15px] font-semibold text-white">{study.title}</h3>
          <p className="text-xs text-white/40">{study.tagline}</p>
        </div>
      </div>
      {isActive && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="mt-3"
        >
          <div className="mb-2 flex flex-wrap gap-1.5">
            {study.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md px-2 py-0.5 text-[10px] text-white/50"
                style={{
                  backgroundColor: `${study.color}12`,
                }}
              >
                {tag}
              </span>
            ))}
          </div>
          <p className="text-[11px] leading-5 text-white/40">
            {study.award}
          </p>
        </motion.div>
      )}
    </motion.button>
  );
}

export default function ResearchSection() {
  const [activeStudy, setActiveStudy] = useState(0);
  const study = caseStudies[activeStudy];

  return (
    <section id="research" className="section-shell">
      <div className="section-inner">
        <SectionHeader
          index="02"
          label="Case studies"
          title="Selected work,"
          highlight="in depth"
          description="How the products were framed, problem, system, and the impact they were built to create."
        />

        <div className="grid gap-6 md:grid-cols-12 md:gap-8">
          <div className="space-y-2.5 md:col-span-4">
            {caseStudies.map((s, i) => (
              <CaseStudyCard
                key={s.id}
                study={s}
                isActive={activeStudy === i}
                onClick={() => setActiveStudy(i)}
              />
            ))}
          </div>

          {/* Right - Active study details */}
          <div className="md:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={study.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4 sm:p-6 md:p-8"
              >
                <div className="mb-5 flex items-start gap-4">
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-xl"
                    style={{ backgroundColor: `${study.color}14` }}
                  >
                    {study.id === 'securecode' ? (
                      <SecureCodeLogo size={32} />
                    ) : (
                      study.icon
                    )}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight text-white md:text-2xl">{study.title}</h3>
                    <p className="mt-1 text-sm text-white/40">{study.tagline}</p>
                    <p className="mt-2 text-xs leading-5 text-white/45">{study.award}</p>
                  </div>
                </div>

                <p className="mb-7 text-[15px] leading-7 text-white/55">{study.description}</p>

                <div className="mb-7 grid gap-4 md:grid-cols-2">
                  <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
                    <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.16em] text-white/35">Problem</p>
                    <p className="text-sm leading-6 text-white/50">{study.problem}</p>
                  </div>
                  <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
                    <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.16em] text-white/35">Solution</p>
                    <p className="text-sm leading-6 text-white/50">{study.solution}</p>
                  </div>
                </div>

                <div className="mb-7 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
                  <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.16em] text-white/35">AI & IoT</p>
                  <p className="text-sm leading-6 text-white/50">{study.aiIntegration}</p>
                </div>

                <div className="mb-7">
                  <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.16em] text-white/35">Architecture</p>
                  <div className="grid grid-cols-2 gap-2.5 md:grid-cols-4">
                    {study.architecture.map((item) => (
                      <div key={item.label} className="min-w-0 rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-3 text-center sm:px-3">
                        <span className="mb-1 block text-[10px] text-white/35">{item.label}</span>
                        <span className="text-xs text-white/70 break-words">{item.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  <div>
                    <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.16em] text-white/35">Impact</p>
                    <p className="text-sm leading-6 text-white/50">{study.impact}</p>
                  </div>
                  <div>
                    <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.16em] text-white/35">Next</p>
                    <p className="text-sm leading-6 text-white/50">{study.future}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
