'use client';

import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';

const values = [
  {
    title: 'Purpose-driven builder',
    description: "Every project I build serves a real purpose, from making healthcare accessible to converting factories to renewable energy. Technology without purpose is just noise.",
  },
  {
    title: 'Self-made path',
    description: 'From freelance gigs on Upwork at 16 to founding a startup and competing internationally, the through-line is curiosity and a commitment to growth.',
  },
  {
    title: 'Research-oriented mind',
    description: "I treat every problem as a brief, questioning assumptions, exploring alternatives, and grounding the solution in a real system, whether that's AI diagnostics or IoT.",
  },
  {
    title: 'Impact-driven lead',
    description: "As Co-Founder | AI & Business Researcher at SecureCode, Co-Founder of XOperations, 1st place for Egypt at AAFFIAT, and design lead for TEDx Dokki Youth, I lead with empathy and a bias toward work that serves real people.",
  },
];

export default function WhyMeSection() {
  return (
    <section id="whyme" className="section-shell">
      <div className="section-inner max-w-5xl">
        <SectionHeader
          index="06"
          label="Vision"
          title="Why I build the way"
          highlight="I do"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5 sm:p-6 md:p-10"
        >
          <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.18em] text-white/35">Story</p>
          <div className="space-y-4 text-[15px] leading-7 text-white/55 md:text-base md:leading-8">
            <p>
              I started as a{' '}
              <span className="text-white">16-year-old freelancer</span>{' '}
              on Upwork, building websites for clients I&apos;d never meet.
            </p>
            <p>
              That taught me something I still design around:{' '}
              <span className="text-white">technology is only as powerful as the problem it solves</span>.
            </p>
            <p>
              Since then I co-founded XOperations:{' '}
              <span className="text-white">1st place for Egypt at AAFFIAT</span>, honored by the Minister of Communications. I shipped Medoniq, Prepify for 1,000+ students, and IoT systems for water conservation.
            </p>
            <p>
              My current role is{' '}
              <span className="text-white">Co-Founder | AI & Business Researcher @ SecureCode</span>
              , building AI-assisted development with security at the core.
            </p>
            <p>
              I&apos;m looking for a university that can be a launchpad, where this work can scale from{' '}
              <span className="text-white">Alexandria to a wider stage</span>.
            </p>
          </div>
        </motion.div>

        <div className="mb-12 grid gap-3 md:grid-cols-2">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
              transition={{ delay: index * 0.08, duration: 0.45 }}
              className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-6 transition-colors hover:border-white/[0.12]"
            >
              <h3 className="mb-2 text-base font-semibold tracking-tight text-white">{value.title}</h3>
              <p className="text-sm leading-6 text-white/50">{value.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-6 md:p-8"
        >
          <p className="mb-5 text-[11px] font-medium uppercase tracking-[0.18em] text-white/35">
            Selected recognition
          </p>
          <div className="divide-y divide-white/[0.06]">
            {[
              { name: 'AAFFIAT (Afro-Asian Forum)', result: '1st Place, Egypt · Honored by Minister of Communications', year: '2025' },
              { name: 'IEEE YESIST12 Malaysia', result: 'Top 1000 Worldwide · Global Finalist', year: '2025' },
              { name: 'iSchool Startup Teens', result: 'Most Promising Project Award', year: '2025' },
              { name: 'IEEE YESIST12 Tunisia', result: 'World Finals Qualifier · 5th in Egypt', year: '2024' },
              { name: 'ECPC Programming Contest', result: 'Top 9 in Egypt', year: '2023–25' },
              { name: 'Fanni Mobtaker', result: 'Finalist · ON TV & Al-Hayat TV', year: '2024' },
              { name: 'WorldSkills Egypt', result: 'National Representative (×2)', year: '2023–24' },
              { name: 'Intel ISEF & ISF', result: 'National Finalist', year: '2023–25' },
              { name: 'TechTank Competition', result: 'Participant, Medoniq pitch', year: '2025' },
              { name: 'Creativa AI Hackathon', result: 'Demo Day · Alexandria', year: '2025–26' },
              { name: 'Edu Tech / EduGate', result: 'Aqua Flow Selected · NASS Academy', year: '2024–25' },
            ].map((comp) => (
              <div
                key={comp.name}
                className="grid grid-cols-[3.25rem_1fr] gap-x-4 gap-y-1 py-3.5 md:grid-cols-[3.5rem_minmax(0,1fr)_minmax(0,1.2fr)] md:items-baseline"
              >
                <span className="text-xs tabular-nums text-white/35">{comp.year}</span>
                <span className="text-sm text-white/80">{comp.name}</span>
                <span className="col-start-2 text-sm leading-5 text-white/40 md:col-start-3 md:text-right">
                  {comp.result}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
