import { SECURECODE_URL, XOPERATIONS_URL } from '@/lib/identity';

export interface Finding {
  id: string;
  name: string;
  status: string;
  problem: string;
  did: string;
  figure: string;
  figureLabel: string;
  result: string;
  links: { label: string; href: string }[];
  image?: string;
  imageAlt?: string;
  /** Title in src/data/projects.ts. When set, the full case is read from there. */
  caseTitle?: string;
  detail?: { why: string; features: string[] };
}

export const summaryLedger = [
  { figure: '1st', label: 'place for Egypt', note: 'AAFFIAT 2025, honored by the Minister of Communications' },
  { figure: '1,000+', label: 'students', note: 'use Prepify, the exam platform I built for my university' },
  { figure: '773', label: 'questions', note: 'in 5 subjects and 37 sections, all in one live app' },
  { figure: '10+', label: 'products shipped', note: 'with XOperations, the startup I co-founded' },
];

export const findings: Finding[] = [
  {
    id: 'F-01',
    name: 'SecureCode',
    status: 'Current role',
    problem:
      'AI writes an app in minutes, but nothing independent checks it. The speed ships insecure code and nobody owns what is safe to deploy.',
    did:
      'As co-founder and AI & business researcher, I study how teams review AI-written code and turn what I find into product decisions. I work on it full time from Alexandria.',
    figure: '5',
    figureLabel: 'investigation steps in every scan',
    result:
      'Live today. SecureCode finds the exploitable flaw, a second AI model verifies it, and the patch is tested against bypass attempts before you ship.',
    links: [{ label: 'usesecurecode.com', href: SECURECODE_URL }],
    image: '/projects/securecode-site.png',
    imageAlt: 'SecureCode home page: Stop Shipping Buggy Code',
    detail: {
      why:
        'AI made shipping faster, not safer. A warning is cheap. A fix that has been verified is what a small team without a security engineer actually needs.',
      features: [
        'A different AI model verifies each finding, so no model grades its own work',
        'Patches are tested against known bypass techniques',
        'Works through MCP in Cursor, VS Code, Claude Code, Windsurf and Copilot',
        'Fixes are never applied without your approval',
        'The repository stays on your machine; only the selected file and optional context are sent',
      ],
    },
  },
  {
    id: 'F-02',
    name: 'Prepify',
    status: 'Live product',
    problem:
      'Exam prep at my university meant PDFs and guesswork. Students did not know if they were ready, and nobody could see who was falling behind.',
    did:
      'Built a quiz platform with instant grading, model answers, AI grading on the Office quiz, a leaderboard, and an admin dashboard that flags at-risk students.',
    figure: '1,000+',
    figureLabel: 'students using it',
    result: '773 questions across 5 subjects and 37 sections. Open source under the MIT license.',
    links: [
      { label: 'Live site', href: 'https://prepify-batu.vercel.app/' },
      { label: 'GitHub', href: 'https://github.com/Mahmoud-ABDALKream/prepify' },
    ],
    image: '/projects/prepify-web.png',
    imageAlt: 'Prepify home page: Review. Solve. Master.',
    caseTitle: 'Prepify',
  },
  {
    id: 'F-03',
    name: 'Medoniq',
    status: 'Shipped',
    problem:
      'Family health in Egypt lives in notebooks, WhatsApp photos of prescriptions, and clinic visits nobody else in the house can see.',
    did:
      'Designed and built a family health platform with shared member roles, medication reminders and a records vault, on the web with Next.js and on mobile with Flutter. I interviewed 8 families and rebuilt the medication flow three times after testing.',
    figure: '8',
    figureLabel: 'families interviewed before the build',
    result: 'Most Promising Project Award at iSchool Startup Teens Finals 2025, pitched to judges from Microsoft, WE and Arab Academy.',
    links: [
      { label: 'Live site', href: 'https://www.medoniq.app' },
      { label: 'GitHub', href: 'https://github.com/Mahmoud-ABDALKream/Medoniq' },
    ],
    image: '/projects/medoniq-live.png',
    imageAlt: 'Medoniq home page',
    caseTitle: 'Medoniq',
  },
  {
    id: 'F-04',
    name: 'AquaFlow',
    status: 'Shipped',
    problem:
      'Taps stay open and leaks hide in walls. Smart water systems for homes are either closed systems that cost about $2,000 or they do not exist.',
    did:
      'Built a sensor and MQTT pipeline that feeds a live dashboard: flow, pressure, pH, temperature, tank level, leak detection, and an alert when a tap is left open.',
    figure: '5th',
    figureLabel: 'in Egypt, IEEE YESIST12',
    result:
      'Qualified for the IEEE YESIST12 world finals in Tunisia. Finalist at Fanni Mobtaker 2024 and featured on ON TV and Al-Hayat TV.',
    links: [
      { label: 'Live site', href: 'https://www.aquaflow.me/' },
      { label: 'GitHub', href: 'https://github.com/Mahmoud-ABDALKream/AquaFlow' },
    ],
    image: '/projects/aquaflow-live.png',
    imageAlt: 'AquaFlow live monitoring dashboard',
    caseTitle: 'AquaFlow (AURA)',
  },
  {
    id: 'F-05',
    name: 'AccessMap Egypt',
    status: 'Live product',
    problem:
      'Before leaving home, nobody can check whether a place in Egypt has a step at the door. That knowledge lives in friends and Facebook groups.',
    did:
      'Built an open-source map in Arabic and English where people rate ramps, elevators, bathrooms, parking and doors. Submissions go through an admin approval queue, and unit tests, end-to-end tests and CI keep it from rotting.',
    figure: '46+',
    figureLabel: 'places on the map',
    result: 'Live in Cairo, Alexandria, Giza and beyond, with full right-to-left support.',
    links: [
      { label: 'Live site', href: 'https://accessmap-egypt.vercel.app' },
      { label: 'GitHub', href: 'https://github.com/Mahmoud-ABDALKream/accessmap-egypt' },
    ],
    image: '/projects/accessmap-live.png',
    imageAlt: 'AccessMap Egypt map with rated places',
    caseTitle: 'AccessMap Egypt',
  },
  {
    id: 'F-06',
    name: 'XOperations',
    status: 'Co-founded',
    problem:
      'Students and small businesses in Egypt cannot afford good software and design, and free learning resources are thin.',
    did:
      'Co-founded the startup with three others in January 2025. We build real products across e-commerce, education and healthcare, and we are preparing a free programming course.',
    figure: '10+',
    figureLabel: 'products shipped',
    result: '1st place for Egypt at AAFFIAT, honored by the Minister of Communications.',
    links: [{ label: 'xoperations.vercel.app', href: XOPERATIONS_URL }],
    detail: {
      why:
        'Young people in Egypt need quality software, design and free learning resources, and most existing options are too expensive or out of reach for students and small businesses.',
      features: [
        '4 co-founders, multi-stack team',
        'Over 10 deployed projects across e-commerce, education and healthcare',
        'Announced a free Programming & Software Development course at TEDx Dokki Youth',
        'Building a student community across Egyptian universities',
      ],
    },
  },
];

export const alsoBuilt: { name: string; line: string; href?: string }[] = [
  {
    name: 'SecureChat',
    line: 'Encrypted messenger using RSA-2048 and AES-256, with bcrypt passwords and JWT sessions.',
    href: 'https://refreshedteam.space-z.ai/',
  },
  { name: 'Medoniq mobile app', line: 'Mobile UI for the Medoniq family health platform, designed in Figma for Flutter.' },
  { name: 'TEDx Dokki Youth', line: 'UI/UX and front-end lead for the event site, tickets and badges. Volunteer, 2025.' },
  { name: 'IEEE EUI SB', line: 'UI/UX and full-stack developer for the student branch leadership site. Volunteer, 2025.' },
  { name: 'HealthTrack', line: 'Wellness app UI with matched light and dark systems.' },
  { name: 'Serinia', line: 'Arabic right-to-left fashion storefront with separate women and men themes.' },
  { name: 'WEflex', line: 'Streaming web experience: cinematic hero, ratings and browse rails.' },
];

export const results: { year: string; event: string; result: string }[] = [
  { year: '2025', event: 'AAFFIAT (Afro-Asian Forum)', result: '1st place for Egypt. Honored by the Minister of Communications.' },
  { year: '2025', event: 'iSchool Startup Teens', result: 'Most Promising Project Award for Medoniq.' },
  { year: '2025', event: 'IEEE YESIST12 Malaysia', result: 'Global finalist, top 1,000 worldwide.' },
  { year: '2024', event: 'IEEE YESIST12 Tunisia', result: 'World finals qualifier, 5th in Egypt.' },
  { year: '2024', event: 'Fanni Mobtaker', result: 'Finalist. Featured on ON TV and Al-Hayat TV.' },
  { year: '2023 to 2025', event: 'ECPC programming contest', result: 'Top 9 in Egypt, three years in a row.' },
  { year: '2023 to 2024', event: 'WorldSkills Egypt', result: 'National representative, twice.' },
  { year: '2023 to 2025', event: 'Intel ISEF and ISF', result: 'National finalist.' },
  { year: '2024 to 2025', event: 'EduTech and EduGate', result: 'AquaFlow selected to represent WE Schools at NASS Academy.' },
  { year: '2025', event: 'TechTank', result: 'Competed with Medoniq.' },
  { year: '2025 to 2026', event: 'Creativa AI Hackathon', result: 'Demo day, Alexandria.' },
];

export const timeline: { year: string; title: string; text: string }[] = [
  {
    year: '2021',
    title: 'Started freelancing at 16',
    text: 'Built websites for clients on Upwork and Freelancer.com in different time zones, and learned to deliver for people I would never meet.',
  },
  {
    year: '2024',
    title: 'First product people noticed',
    text: 'AquaFlow, a smart water system, made the finals at Fanni Mobtaker, reached the IEEE YESIST12 world finals and appeared on national TV.',
  },
  {
    year: '2025',
    title: 'The big awards',
    text: 'Co-founded XOperations, won 1st place for Egypt at AAFFIAT and took the Most Promising Project Award at iSchool with Medoniq.',
  },
  {
    year: '2026',
    title: 'Prepify and SecureCode',
    text: 'Launched Prepify for 1,000+ students and became co-founder of SecureCode, my full-time work.',
  },
];

export const next: { title: string; text: string }[] = [
  {
    title: 'Internships and research',
    text: 'Roles where product, AI and security meet. I can start with a real problem and a short brief.',
  },
  {
    title: 'A university to scale this work',
    text: 'I am applying to top international universities, and I want a place where Alexandria is the starting point, not the limit.',
  },
  {
    title: 'Collaborations',
    text: 'SecureCode, Medoniq and the XOperations student community all need builders and people willing to test them.',
  },
];
