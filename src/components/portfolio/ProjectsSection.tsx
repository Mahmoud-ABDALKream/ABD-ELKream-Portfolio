'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import type { ProjectData } from './ProjectDetail';
import SectionHeader from './SectionHeader';

export const projects: ProjectData[] = [
  {
    title: 'Medoniq',
    tagline: 'The Smart Healthcare Platform for Egypt',
    description:
      'Medoniq is a family-centered health platform, medication tracking, a secure records vault, and doctor connectivity in one place. It was designed so Egyptian families can coordinate care without paper piles, missed doses, or three different apps.',
    why:
      'I built Medoniq because family healthcare in Egypt is still split across notebooks, WhatsApp photos of prescriptions, and clinic visits that nobody else in the household can see. When a parent, a grandparent, and a child share a home, “who took which pill, when, and what did the doctor say?” is a daily operational problem, not a lifestyle feature. The product exists to make that coordination boring in the best way: one shared, trusted surface.',
    audience:
      'Families managing more than one person’s health, parents of young children, households caring for aging relatives, and people on chronic medication who need another family member in the loop. Also clinicians who need patients to actually follow a regimen.',
    problem:
      'Most health apps assume a single user. Real households are not single users. Records get lost, appointments are missed, and medication errors happen because the “system of record” is a drawer and a group chat. Arabic-speaking families also get products that were never designed for RTL, large type, or seniors. The cost is duplicated specialist visits, anxiety, and preventable mistakes.',
    solution:
      'Medoniq treats the family as the unit: one account, multiple members, role-based access (parent, child, doctor). Smart reminders and family alerts cover doses. A digital vault holds prescriptions, labs, and history. Shared access lets relatives coordinate from anywhere. The web product (Next.js) and Flutter companion share the same model, with a calm blue UI, large touch targets, and Arabic-ready structure. Research started with interviews of 8 families; the medication-add flow was prototyped in Figma and iterated three times after confusion showed up in testing.',
    outcome:
      'Won 1st Place and the Promising Startup Award at iSchool Startup Teens 2025, pitched at the British University in Egypt with judges from Microsoft, WE, and Arab Academy. The live site at medoniq.app is the public face of the product, download, how it works, and the family-care story.',
    keyFeatures: [
      'Shared family health circle with member roles',
      'Medication reminders, history, and adherence alerts',
      'Secure vault for prescriptions, labs, and records',
      'AI-assisted insights and interaction warnings',
      'Senior-friendly UI: large targets, calm hierarchy',
      'Web platform + Flutter mobile companion',
    ],
    techStack: ['Next.js', 'React', 'TypeScript', 'Flutter', 'Dart', 'PostgreSQL', 'Node.js', 'REST API', 'Figma'],
    architecture: [
      { label: 'Frontend', value: 'Next.js + React' },
      { label: 'Mobile', value: 'Flutter + Dart' },
      { label: 'API', value: 'REST + Node.js' },
      { label: 'Database', value: 'PostgreSQL' },
    ],
    award: 'iSchool Startup Teens 2025, 1st Place + Promising Startup Award',
    github: 'https://github.com/Mahmoud-ABDALKream/Medoniq',
    liveDemo: 'https://www.medoniq.app',
    image: '/projects/medoniq-live.png',
    liveShot: true,
    color: '#0EA5E9',
    emoji: '🏥',
  },
  {
    title: 'WEflex',
    tagline: 'Streaming Experience Redefined',
    description:
      'A Netflix-inspired streaming web experience: cinematic hero, ratings metadata, play/trailer actions, and browse rails with hover states, designed so the first screen feels like a product, not a student template.',
    why:
      'I designed WEflex to practice the hardest kind of entertainment UI: making people want to press play in under three seconds. Streaming is a visual-trust problem. If the hero, type, and motion feel cheap, the catalog does not matter. The brief I gave myself was: could this sit next to a real OTT homepage without looking like a bootcamp clone?',
    audience:
      'Viewers browsing movies and shows on the web, and, as a portfolio piece, hiring managers who need to see cinematic UI, visual hierarchy, and interaction craft, not just a grid of posters.',
    problem:
      'Student streaming demos usually fail the same way: a poster grid, a hamburger, no featured story, no metadata, no trailer affordance. They do not answer “what should I watch tonight?” They dump a catalog. Hover states are missing, contrast is random, and the brand never shows up in the hero.',
    solution:
      'WEflex leads with a cinematic featured title (artwork, synopsis, stars, age rating, runtime), primary Play and secondary More Details / Watch Trailer, then a “Top Picks For You” rail. Nav covers Login, Home, Movies, Shows, Contact, plus search and profile. The palette is black, with purple/blue accents, high contrast for video content. Motion is reserved for hover on posters and hero transitions so the UI feels expensive without noise.',
    outcome:
      'A complete streaming product UI (Figma + front-end) that demonstrates entertainment IA, hero storytelling, and interaction polish, used as a flagship design case alongside shipped HealthTech and IoT work.',
    keyFeatures: [
      'Cinematic hero with ratings, tags, and play/trailer CTAs',
      'Carousel of featured titles',
      'Browse rails with hover scale and metadata',
      'Persistent nav: search, notifications, profile',
      'Dark UI tuned for long viewing sessions',
    ],
    techStack: ['React', 'JavaScript', 'CSS3', 'UI/UX', 'Figma'],
    architecture: [
      { label: 'Frontend', value: 'React' },
      { label: 'UI', value: 'Custom CSS + motion' },
      { label: 'Design', value: 'Figma' },
      { label: 'Type', value: 'Streaming product UI' },
    ],
    image: '/projects/weflex.jpg',
    color: '#7C3AED',
    emoji: '🎬',
  },
  {
    title: 'Medoniq App',
    tagline: 'Smart Health Companion, Mobile UI',
    description:
      'The mobile companion to Medoniq: appointments, doctor profiles, vitals, file uploads, payments, and map-based lab picking, designed in Figma for thumbs, seniors, and busy parents, then handed to Flutter.',
    why:
      'Care happens on a phone in a kitchen or a taxi, not on a laptop. The web platform needed a mobile surface that a parent can use with one hand and a grandparent can read without squinting. I designed the app so the family model from Medoniq web actually survives in a pocket.',
    audience:
      'The same family circle as Medoniq web, especially members who will never open a desktop dashboard: seniors, caregivers on the move, and patients booking the next visit from a waiting room.',
    problem:
      'Desktop-first health products dump a website into a WebView and call it an app. Touch targets are small, charts are unreadable, and flows like “upload an X-ray” or “pay for a lab” span too many screens. Families abandon them after the first confusing appointment flow.',
    solution:
      'A mobile-first UI system: cobalt blue + white, large cards, bottom nav (home, messages, profile, calendar). Doctor profiles with experience and ratings; appointment lists with confirm/cancel; heart-rate and steps charts; upload success states for labs and scans; a map to choose a lab; an in-app card for payment. Role-based members stay consistent with the web data model. Screens were designed in Figma as a healthcare-grade kit, then implemented in Flutter.',
    outcome:
      'Part of the Medoniq system that won iSchool 2025 1st Place. The collage of screens is the design source of truth for the companion app; the live web product at medoniq.app is the public download path.',
    keyFeatures: [
      'Appointment booking and doctor profiles',
      'Heart-rate and steps analytics',
      'Medical file upload with scan previews',
      'Map-based lab selection',
      'In-app payment card flow',
      'Family profiles with role-based access',
    ],
    techStack: ['Figma', 'UI/UX', 'Mobile Design', 'Healthcare', 'Flutter'],
    architecture: [
      { label: 'Design', value: 'Figma UI system' },
      { label: 'Mobile', value: 'Flutter companion' },
      { label: 'Domain', value: 'Family healthcare' },
      { label: 'Access', value: 'Role-based members' },
    ],
    award: 'Part of Medoniq, iSchool 2025 1st Place',
    liveDemo: 'https://www.medoniq.app',
    image: '/projects/medoniq-app.png',
    color: '#2563EB',
    emoji: '📱',
  },
  {
    title: 'HealthTrack',
    tagline: 'Wellness Companion App',
    description:
      'A wellness product UI that sits between “medical software” and “gamified fitness”: health tracking, habits, coaching, and a dual light/dark system with editorial imagery so the first session feels calm, not clinical or childish.',
    why:
      'I wanted a wellness brand that a 28-year-old would trust and a 55-year-old would not bounce from. Most wellness UIs pick a lane, hospital grey or neon streaks. HealthTrack was a study in making health feel premium and startable: one clear path from landing to “I’m in.”',
    audience:
      'People starting a health habit who are intimidated by clinical dashboards and unimpressed by cartoon fitness apps, plus product teams who need a dual-theme wellness system.',
    problem:
      'Wellness products fail onboarding. Light-mode medical clones feel cold; dark-mode fitness clones feel like games. Users do not know whether they are downloading a coach, a tracker, or a magazine. Without a visible next step, they never log the first habit.',
    solution:
      'Two complete visual systems (light and dark) sharing one IA: Home, Services, Articles, Reports, Profile. The dark landing uses “Empower Your Health Journey,” a pill CTA, and four arched editorial frames. The light variant uses a jogging hero and two onboarding cards, Get Started and Ready to Go, so the first session is a sequence, not a dump of widgets. Purple mark, generous whitespace, and type hierarchy that can carry medical trust without looking like an EMR.',
    outcome:
      'A dual-theme wellness case that shows brand, IA, and onboarding craft, complementary to Medoniq’s clinical family product, aimed at lifestyle rather than prescriptions.',
    keyFeatures: [
      'Paired light and dark theme systems',
      'Editorial hero with arched image frames',
      'Onboarding path: Get Started → Ready to Go',
      'IA for services, articles, reports, and profile',
      'Premium medical-adjacent visual language',
    ],
    techStack: ['Figma', 'UI/UX', 'Design Systems', 'Wellness'],
    architecture: [
      { label: 'Design', value: 'Figma' },
      { label: 'Themes', value: 'Light + Dark' },
      { label: 'Domain', value: 'Wellness / health' },
      { label: 'IA', value: 'Home · Services · Reports' },
    ],
    image: '/projects/healthtrack.jpg',
    color: '#8B5CF6',
    emoji: '🫀',
  },
  {
    title: 'Serinia',
    tagline: 'Fashion E-commerce, Arabic RTL',
    description:
      'سيرينيا is an Arabic-first fashion storefront: RTL layout, dual catalogs for women and men, filters, grids, and reviews, designed so Egyptian shoppers get a native experience, not a flipped English template.',
    why:
      'I built Serinia because Arabic e-commerce is still too often an LTR Figma file mirrored at the last minute. Mirroring breaks type, filters, price scanning, and brand. Fashion in Egypt needs a store that was born RTL: logo, nav, sidebar, and product cards all thinking right-to-left from frame one.',
    audience:
      'Arabic-speaking shoppers (women’s and men’s fashion) and brands that need a localized storefront that feels premium in Egyptian Arabic, not “translated Shopify.”',
    problem:
      'LTR templates reverse poorly: the eye starts on the wrong side, filter chips wrap badly, Arabic type collides with Latin prices, and a single pink theme is forced onto a men’s catalog. Conversion dies because the store never felt made for the shopper.',
    solution:
      'Two parallel design systems. Women’s: soft pink, editorial hero, size/color/price/rating sidebar, 4-column grid, best-sellers, reviews. Men’s: navy/blue, same IA, different photography and accent. Nav is Arabic (Home, Women, Men, Best Sellers, About, Contact) with search, wishlist, and cart. Filters are first-class, not a buried modal. The name سيرينيا sits as a script wordmark above the grid so the brand is local, not a Latin sticker.',
    outcome:
      'A complete RTL commerce UI case: dual gender themes, filterable catalog, and localized shopping flows ready for engineering, proof that Arabic-first does not mean “less designed.”',
    keyFeatures: [
      'Native Arabic RTL storefront',
      'Dual themes: women (pink) and men (blue)',
      'Size, color, price, and rating filters',
      'Product grid, best sellers, and reviews',
      'Localized nav, search, wishlist, and cart',
    ],
    techStack: ['Figma', 'UI/UX', 'RTL', 'E-commerce', 'Arabic'],
    architecture: [
      { label: 'Design', value: 'Figma' },
      { label: 'Direction', value: 'Arabic RTL' },
      { label: 'Catalog', value: 'Women + Men themes' },
      { label: 'Commerce', value: 'Filter · Grid · Reviews' },
    ],
    image: '/projects/serinia.png',
    color: '#EC4899',
    emoji: '🛍️',
  },
  {
    title: 'TEDx Dokki Youth',
    tagline: 'Official Event Platform & Design System',
    description:
      'The official digital surface for TEDx Dokki Youth: tickets, team, help, and branding that feels like TED, dark, red, and serious. I led UI/UX and front-end as volunteer design lead.',
    why:
      'An independently organized TED event cannot look like Eventbrite with a red sticker. Attendees, speakers, and the team needed one place that carried TED’s visual gravity: ideas worth spreading, not a campus Facebook event. I led the system so the site, tickets, FAQ, and even physical badges spoke the same language.',
    audience:
      'Ticket buyers, speakers, volunteers, and the TEDx Dokki Youth organizing team, people who need to buy access, understand the day, and feel they are part of a TED room, not a generic conference.',
    problem:
      'Volunteer events usually inherit a template: purple gradients, stock photos, a Google Form for tickets. That undercuts TED’s brand rules and confuses attendees (where do I pay, what’s included, who is on the team, what happens on the day). Physical badges then look unrelated to the site.',
    solution:
      'A black canvas, TED red as the only accent, and type with real hierarchy. Ticket selection with price cards and promo codes. FAQ/onboarding written like a host, not a policy PDF. Team dashboard for the crew. Badge mockups (name, committee, date, Arabic “سبعة”) so print and pixels match. I owned the Figma system and the front-end implementation (Mar–Aug 2025).',
    outcome:
      'Shipped as volunteer UI/UX Designer Lead & Front-End Dev Lead for TEDx Dokki Youth, a full event design system spanning digital tickets and physical identity.',
    keyFeatures: [
      'Ticket selection with promo codes',
      'TED-aligned red/black brand system',
      'FAQ and onboarding help center',
      'Team dashboard for organizers',
      'Physical badge language matched to the site',
    ],
    techStack: ['Figma', 'UI/UX', 'Front-End', 'Design Systems', 'React'],
    architecture: [
      { label: 'Role', value: 'UI/UX + FE lead' },
      { label: 'Design', value: 'Figma system' },
      { label: 'Brand', value: 'TED red on black' },
      { label: 'When', value: 'Mar–Aug 2025' },
    ],
    award: 'Volunteer UI/UX Designer Lead & Front-End Dev Lead, TEDx Dokki Youth',
    image: '/projects/tedx.png',
    color: '#EB0028',
    emoji: '🎤',
  },
  {
    title: 'IEEE EUI SB',
    tagline: 'High Board Leadership Page',
    description:
      'A recruitment and leadership site for IEEE EUI Student Branch: High Board profiles, org hierarchy, and a join-focused landing, designed and built so a student branch looks like an organization, not a notice board.',
    why:
      'IEEE student branches live or die on whether new members can see who leads, what the culture is, and how to join. I volunteered as UI/UX and full-stack (Feb–Sept 2025) to give IEEE EUI SB a public face that matches IEEE’s professionalism: people, hierarchy, and a clear Join CTA.',
    audience:
      'Potential members at EUI, current students looking for a committee, and visitors who need to understand the High Board at a glance.',
    problem:
      'Branch pages are often a logo dump and a Facebook link. Hierarchy is a spreadsheet screenshot. Profiles have no photos or roles. Visitors cannot tell if the branch is active, who the webmaster is, or how to join, so they do not.',
    solution:
      'Light, IEEE-blue landing: collage of members, “Join us and be part of the change,” Join NOW in the nav and hero. A High Board section with script “Our hierarchy” and individual cards (photo, name, role, e.g. Webmaster). IA for Home, Events, Societies, Contact, About. Implemented as a real page, not a slide.',
    outcome:
      'Delivered as volunteer UI/UX Designer & Full-Stack Developer for IEEE EUI SB, a leadership showcase used for recruitment and public presentation of the High Board.',
    keyFeatures: [
      'High Board hierarchy with member cards',
      'Interactive team profiles',
      'Join-focused hero and IEEE branding',
      'Events / societies / about IA',
      'Light UI with IEEE blue accents',
    ],
    techStack: ['Figma', 'UI/UX', 'Full-Stack', 'React', 'IEEE'],
    architecture: [
      { label: 'Role', value: 'UI/UX + Full-stack' },
      { label: 'Design', value: 'Figma' },
      { label: 'Org', value: 'IEEE EUI SB' },
      { label: 'When', value: 'Feb–Sept 2025' },
    ],
    award: 'Volunteer UI/UX Designer & Full-Stack Dev, IEEE EUI SB',
    image: '/projects/ieee-eui.png',
    color: '#00629B',
    emoji: '⚡',
  },
  {
    title: 'AquaFlow (AURA)',
    tagline: 'Smart Water Intelligence Platform',
    description:
      'AquaFlow is a live IoT water-intelligence product: real-time flow, pressure, pH, and temperature on a monitoring surface, plus household features for leaks, tank level, and elderly-friendly “tap left open” alerts. It supports SDG 6, clean water and sanitation.',
    why:
      'Water waste in homes is usually invisible until the bill or a flood. Elderly relatives leave taps open. Factories still run dirty, expensive generators. AquaFlow started as a way to make water observable and controllable, sensors in the physical world, a dashboard people can actually read, and grew into a dual story: household water intelligence and hybrid energy conversion for industry (Cascade / AURA).',
    audience:
      'Households (especially with elderly members), building managers who need leak and tank visibility, and industrial teams exploring hybrid solar/battery vs. gasoline generators. Competition juries at Fanni Mobtaker, IEEE YESIST12, and EduTech.',
    problem:
      'Forty percent of the world lives with water stress, but consumer “smart water” is either a $2,000 closed system or nothing. Taps stay open. Leaks hide in walls. There is no yearly consumption target, no temperature/tank readout, and no alert that a grandparent left the kitchen running. Industrial sites separately burn fuel because converting to solar looks too hard.',
    solution:
      'A sensor + MQTT + cloud loop feeding a live dashboard (aquaflow.me): flow, pressure, pH, temp, node health, encrypted channel. Product features: alert if a tap is left open, leak detection, tank level and temperature, yearly consumption targets, and controlled release volume. The industrial sibling converts generator setups toward solar-battery hybrid with seamless source switching. Front-end is React/Vite with Three.js for spatial storytelling; firmware on the edge.',
    outcome:
      'Finalist at Fanni Mobtaker 2024, featured on ON TV and Al-Hayat TV, IEEE YESIST12 Tunisia finals (5th in Egypt), WE Schools representative at EduTech/NASS Academy. Live product surface: aquaflow.me.',
    keyFeatures: [
      'Live metrics: flow, pressure, pH, temperature',
      'Alerts when a tap is left open (elderly-safe)',
      'Leak detection and tank-level monitoring',
      'Yearly consumption targets and controlled release',
      'MQTT/IoT pipeline into a web intelligence OS',
    ],
    techStack: ['React', 'Vite', 'TypeScript', 'Three.js', 'IoT Sensors', 'MQTT'],
    architecture: [
      { label: 'Frontend', value: 'React + Vite' },
      { label: '3D', value: 'Three.js + GLB' },
      { label: 'IoT', value: 'Sensors + MQTT' },
      { label: 'Cloud', value: 'Vercel + Node.js' },
    ],
    award: 'IEEE YESIST12 Tunisia · Fanni Mobtaker Finalist 2024 · ON TV & Al-Hayat TV · EduTech/NASS Academy',
    github: 'https://github.com/Mahmoud-ABDALKream/AquaFlow',
    liveDemo: 'https://www.aquaflow.me/',
    image: '/projects/aquaflow-live.png',
    liveShot: true,
    color: '#06B6D4',
    emoji: '💧',
  },
  {
    title: 'SecureChat',
    tagline: 'End-to-end encrypted messaging with RSA-2048',
    description:
      'A live encrypted messenger at refreshedteam.space-z.ai: register, sign in, and send messages that are never stored or transmitted in plain text. Hybrid RSA-2048 + AES-256-CBC, passwords hashed with bcrypt, sessions via JWT.',
    why:
      'I built SecureChat because “we use HTTPS” is not end-to-end encryption. After watching AI-assisted apps ship with credentials and messages sitting in readable form, I wanted a product you can open in a browser and verify: keys, hybrid crypto, hashed passwords, no plaintext store. It is a working system, not a slide about RSA.',
    audience:
      'Anyone who needs confidential chat in the browser, and engineers/recruiters who want to inspect a real crypto messaging flow (register → login → encrypted payload) instead of a mock UI.',
    problem:
      'Consumer messengers hide the crypto. Student demos fake it with a padlock icon. Interception, leaked databases, and server-side plaintext are still the default. If you cannot explain RSA wrapping AES session keys and bcrypt on passwords, you do not have a secure messenger.',
    solution:
      'SecureChat is a deployed web app: Login/Register, then encrypted messaging. Passwords hashed with bcrypt. Messages use AES-256-CBC for the body and RSA-2048 (node-forge) for key exchange so the server does not hold usable plaintext. JWT authenticates the session. The footer states the stack on purpose, transparency is part of the product.',
    outcome:
      'Live at refreshedteam.space-z.ai (Product Hunt launch as SecureCode/SecureChat with the team). Source on GitHub. A complete auth + crypto + messaging path you can click today.',
    keyFeatures: [
      'RSA-2048 + AES-256-CBC hybrid encryption',
      'bcrypt password hashing',
      'JWT authenticated sessions',
      'Register and login in the browser',
      'No plain-text message storage',
      'Live deployment for real use',
    ],
    techStack: ['JavaScript', 'Node.js', 'RSA-2048', 'AES-256-CBC', 'JWT', 'node-forge', 'bcrypt'],
    architecture: [
      { label: 'Frontend', value: 'Web app' },
      { label: 'Backend', value: 'Node.js' },
      { label: 'Encryption', value: 'RSA-2048 + AES-256-CBC' },
      { label: 'Auth', value: 'JWT + bcrypt' },
    ],
    github: 'https://github.com/Mahmoud-ABDALKream/refreshed-space',
    liveDemo: 'https://refreshedteam.space-z.ai/',
    image: '/projects/securechat.png',
    liveShot: true,
    color: '#D4D4D8',
    emoji: '🔐',
  },
  {
    title: 'Prepify',
    tagline: 'Exam review for Borg El Arab University students',
    description:
      'Prepify is a live quiz platform I built for classmates: 770+ questions across five CS subjects, instant grading, model answers, progress, and an admin analytics layer for at-risk students. Review. Solve. Master.',
    why:
      'I built Prepify because exam prep at BATU was still PDFs and guesswork. Students did not know if they were ready; instructors did not know who was failing silently. I wanted a product our cohort would actually open the night before Cyber Security or C Programming, with explanations, not just a score.',
    audience:
      'IT students at Borg El Arab University of Technology, and any instructor who needs to see readiness, not just attendance. Public live app for practice; admin analytics for the people running the course.',
    problem:
      'Passive notes do not train exam behavior. There was no single place for MCQ, true/false, essays, code, and fill-in-the-blank with immediate feedback. Weak students were invisible until the final. Arabic/English technical subjects were scattered across WhatsApp dumps.',
    solution:
      'A Next.js + Supabase + Prisma platform: five subjects (Microsoft Office, C Programming, IoT, Technical English 2, Cyber Security 2), 37 sections, 1100 total marks, 773+ questions. Auto-grade objective items; syntax-highlighted code writing; reveal model solutions; track scores. Latest path includes AI grading on the Office quiz. Admin APIs for at-risk detection, readiness, CSV export. Feedback and leaderboard close the loop.',
    outcome:
      'Live at prepify-batu.vercel.app, used by 1,000+ students, MIT-licensed. A working EdTech product with a public quiz surface and instructor analytics, not a prototype.',
    keyFeatures: [
      '773+ questions across 5 CS subjects and 37 sections',
      'MCQ, true/false, essay, code, and fill-in-the-blank',
      'Instant auto-grading and model solutions',
      'AI grading path on Microsoft Office quiz',
      'Progress, leaderboard, and student feedback',
      'Admin analytics: at-risk detection and readiness',
    ],
    techStack: ['Next.js 16', 'TypeScript 5', 'Supabase', 'Prisma 7', 'Tailwind CSS 4', 'shadcn/ui', 'Framer Motion'],
    architecture: [
      { label: 'Frontend', value: 'Next.js 16 + React' },
      { label: 'Auth', value: 'Supabase Auth' },
      { label: 'Database', value: 'PostgreSQL + Prisma' },
      { label: 'UI', value: 'shadcn/ui + Tailwind' },
    ],
    award: '1,000+ active users · MIT License · 773+ questions',
    github: 'https://github.com/Mahmoud-ABDALKream/prepify',
    liveDemo: 'https://prepify-batu.vercel.app/',
    image: '/projects/prepify-web.png',
    liveShot: true,
    color: '#0EA5E9',
    emoji: '📚',
  },
  {
    title: 'AccessMap Egypt',
    tagline: 'Crowdsourced accessibility map for Egyptian cities',
    description:
      'An open-source map where people rate how accessible public places really are, ramps, elevators, bathrooms, parking, doors, across Cairo, Alexandria, Giza and beyond, in Arabic and English.',
    why:
      'I built AccessMap because accessibility data in Egypt is almost nonexistent in a form a person in a wheelchair can use before they leave home. Google Maps will get you there; it will not tell you if the entrance has a step. The map exists so the community can document reality, in Arabic and English, and so that “is this place actually usable?” is a public fact.',
    audience:
      'People with disabilities and their families planning a visit; allies submitting places; city-minded developers (the repo is open). Bilingual AR/EN so it works for locals and international visitors.',
    problem:
      'Public-place accessibility in Egypt is tribal knowledge: a friend, a Facebook group, or a surprise at the door. There is no structured, map-first layer for ramp / elevator / restroom / parking / entrance quality. RTL Arabic support is rare on civic tools. Without moderation, crowdsourced data also goes stale or abusive.',
    solution:
      'A Next.js + Leaflet + Prisma app: 46+ places, cluster markers, Voyager/Light/Satellite basemaps, sidebar cards with five color-coded bars (ramp, elevator, bath, park, door). Search and filters. Submit a place with scores and photos. عربي / English toggle with next-intl. Admin approval queue. Vitest + Playwright + CI so a civic tool does not rot.',
    outcome:
      'Live at accessmap-egypt.vercel.app with a working map, bilingual UI, and a moderation path. Open-source with production-grade tests, a public good, not a hackathon dump.',
    keyFeatures: [
      'Interactive Leaflet map with clustered pins',
      'Five accessibility scores per place, color-coded',
      'Search, category filters, and place cards',
      'Community submit + photo, admin approve/reject',
      'Full Arabic / English + RTL',
      'Vitest, Playwright, and CI pipeline',
    ],
    techStack: ['Next.js 16', 'TypeScript 5', 'Prisma', 'Leaflet', 'Zustand', 'next-intl', 'Playwright'],
    architecture: [
      { label: 'Frontend', value: 'Next.js 16 + Leaflet' },
      { label: 'i18n', value: 'next-intl + RTL' },
      { label: 'Database', value: 'Prisma + SQLite' },
      { label: 'Testing', value: 'Vitest + Playwright' },
    ],
    github: 'https://github.com/Mahmoud-ABDALKream/accessmap-egypt',
    liveDemo: 'https://accessmap-egypt.vercel.app',
    image: '/projects/accessmap-live.png',
    liveShot: true,
    color: '#06B6D4',
    emoji: '🗺️',
  },
];

function siteHost(url?: string) {
  if (!url) return '';
  try {
    return new URL(url).host.replace(/^www\./, '');
  } catch {
    return '';
  }
}

function ProjectCard({
  project,
  index,
  onClick,
  featured = false,
}: {
  project: ProjectData;
  index: number;
  onClick: () => void;
  featured?: boolean;
}) {
  const liveHost = project.liveShot ? siteHost(project.liveDemo) : '';

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -6 }}
      transition={{ delay: index * 0.06, duration: 0.5 }}
      onClick={onClick}
      className={`group cursor-pointer overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.025] transition-colors hover:border-white/[0.12] ${
        featured ? 'md:col-span-2 lg:col-span-3' : ''
      }`}
      data-cursor-pointer
    >
      <div className={featured ? 'grid h-full lg:grid-cols-2' : 'flex h-full flex-col'}>
        <div className={`relative overflow-hidden ${featured ? 'h-56 lg:h-full min-h-[240px]' : 'h-[13.5rem]'} ${liveHost ? 'bg-[#111]' : 'bg-[#0a0a0a]'}`}>
          {liveHost ? (
            <div className="absolute inset-x-0 top-0 z-10 flex items-center gap-1.5 border-b border-white/10 bg-[#1a1a1a] px-3 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ff5f57]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#febc2e]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#28c840]" />
              <span className="ml-2 min-w-0 flex-1 truncate rounded-md bg-white/[0.07] px-2 py-0.5 text-[10px] text-white/40">
                {liveHost}
              </span>
            </div>
          ) : null}
          <div className={`absolute inset-0 ${liveHost ? 'top-7' : ''}`}>
            <Image
              src={project.image}
              alt={`${project.title} website`}
              fill
              sizes={featured ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw'}
              className="object-cover object-top"
              priority={featured || Boolean(liveHost)}
            />
          </div>
          {liveHost ? null : (
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/55 via-transparent to-transparent" />
          )}
          {project.award && (
            <span className="absolute bottom-3 left-3 z-10 rounded-md border border-white/10 bg-black/45 px-2 py-1 text-[11px] text-white/70 backdrop-blur-sm">
              Awarded
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col p-4 sm:p-5 md:p-6">
          <h3 className="text-lg font-semibold tracking-tight text-white">{project.title}</h3>
          <p className="mt-1 text-sm" style={{ color: project.color }}>
            {project.tagline}
          </p>
          <p className="mt-3 line-clamp-3 text-sm leading-6 text-white/45">
            {project.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.techStack.slice(0, featured ? 6 : 4).map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-white/[0.06] px-2 py-0.5 text-[11px] text-white/40"
              >
                {tag}
              </span>
            ))}
            {project.techStack.length > (featured ? 6 : 4) && (
              <span className="rounded-md px-2 py-0.5 text-[11px] text-white/25">
                +{project.techStack.length - (featured ? 6 : 4)}
              </span>
            )}
          </div>

          <div className="mt-auto flex items-center gap-4 pt-5 text-xs text-white/40">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="hover:text-white/70"
              >
                GitHub
              </a>
            )}
            {project.liveDemo && (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="hover:opacity-80"
                style={{ color: project.color }}
              >
                Live demo
              </a>
            )}
            <span className="ml-auto text-white/30 transition-colors group-hover:text-white/60">
              View case →
            </span>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

interface ProjectsSectionProps {
  onProjectClick?: (project: ProjectData) => void;
}

export default function ProjectsSection({ onProjectClick }: ProjectsSectionProps) {
  return (
    <section id="projects" className="section-shell">
      <div className="section-inner">
        <SectionHeader
          index="05"
          label="Work"
          title="Products I designed"
          highlight="and shipped"
          description="Each case is the problem, why it exists, who it serves, and what shipped, HealthTech, IoT, EdTech, events, and commerce."
        />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
              featured={index === 0}
              onClick={() => onProjectClick?.(project)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
