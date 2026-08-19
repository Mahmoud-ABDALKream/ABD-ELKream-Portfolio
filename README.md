# Mahmoud Abdelkream — Portfolio

> A personality-driven, interactive portfolio showcasing real-world projects, research, and impact.

[![Next.js](https://img.shields.io/badge/Next.js-16-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38BDF8)](https://tailwindcss.com/)

## ✨ Highlights

- **Identity-driven hero** — animated gradient ring, profile, achievement badges, live status
- **6 real projects** with dedicated detail overlays — Medoniq, AquaFlow, SecureCode, Prepify, AccessMap Egypt, XOperations E-commerce
- **SecureCode** featured as a flagship project
- **Skills galaxy**, interactive timeline, research case studies, impact stats, and a "Why Me" narrative
- **Personality palette** — sky `#0EA5E9` + cyan `#06B6D4` + emerald `#10B981`
- **Performance-tuned** — CSS/SVG instead of Three.js, 30fps particle field with offscreen pause, rAF-based custom cursor (zero re-renders)
- **Accessible** — reduced-motion support, keyboard nav, semantic HTML, ARIA labels

## 🛠 Tech Stack

- **Framework**: Next.js 16 (App Router) + TypeScript 5
- **Styling**: Tailwind CSS 4 + shadcn/ui (New York)
- **Animation**: Framer Motion
- **Database**: Prisma ORM (SQLite)
- **Icons**: Lucide

## 🚀 Getting Started

```bash
# Install dependencies
bun install

# Push database schema
bun run db:push

# Start dev server (http://localhost:3000)
bun run dev
```

## 📂 Structure

```
src/
├── app/
│   └── page.tsx              # Single-page portfolio
├── components/
│   ├── portfolio/            # Portfolio sections
│   │   ├── HeroSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── ProjectDetail.tsx
│   │   ├── TimelineSection.tsx
│   │   ├── ResearchSection.tsx
│   │   ├── ImpactSection.tsx
│   │   ├── SkillsGalaxy.tsx
│   │   ├── WhyMeSection.tsx
│   │   ├── ContactSection.tsx
│   │   ├── Navigation.tsx
│   │   ├── CustomCursor.tsx
│   │   ├── ParticleField.tsx
│   │   ├── Preloader.tsx
│   │   ├── ScrollProgress.tsx
│   │   └── SmoothScroll.tsx
│   └── ui/                   # shadcn/ui components
├── hooks/
└── lib/
```

## 📜 License

Personal portfolio. © Mahmoud Abdelkream.
