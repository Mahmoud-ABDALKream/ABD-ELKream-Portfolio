# Mahmoud ABD ELKream — Portfolio

This is the personal site of **Mahmoud ABD ELKream**, a junior Front-End Developer and Product Designer in Alexandria, Egypt. Current role: Co-Founder | AI & Business Researcher at [SecureCode](https://www.usesecurecode.com/).

It is a single-page site written like a review report: a summary with the key numbers first, then findings (one per project, each with the problem, what was done, and a result), verified results, a short timeline, and one way to get in touch.

**Live:** [mahmoud-ahmed-abdelkream.vercel.app](https://mahmoud-ahmed-abdelkream.vercel.app) · [abdelkream-portfolio.vercel.app](https://abdelkream-portfolio.vercel.app)  
**Source:** [github.com/Mahmoud-ABDALKream/ABD-ELKream-Portfolio](https://github.com/Mahmoud-ABDALKream/ABD-ELKream-Portfolio)

**Demo video (unlisted YouTube):** _paste after upload_  
Local recording (AI voice, conversational pacing): `demo/out/abd-elkream-portfolio-demo.mp4` (also copied to Desktop). Upload that file to YouTube as **Unlisted**, then paste the URL here and in the internship portal.

Related agent (capstone pipeline, never auto-applies): [Research Scout](https://github.com/Mahmoud-ABDALKream/research-scout) · [live dashboard](https://research-scout-swart.vercel.app/scout)

---

## Description

**Who it is for.** Hiring managers, university reviewers, and collaborators who need proof of shipped work rather than a template.

**What the page contains**

1. **Summary**: name, current role, and four numbers above the fold (1st place for Egypt at AAFFIAT, 1,000+ students on Prepify, 773 questions, 10+ products shipped).
2. **Findings**: six projects in one template. Each has a problem, what I did, and a result with a figure. A native `<details>` block opens the full case.
3. **Also built**: smaller builds and design cases that have no headline number.
4. **Verified results**: competitions and awards with year and placing.
5. **Timeline**: four stops from 2021 to 2026.
6. **Recommendations** and **Tools**: what I am looking for next and what I use.
7. **Contact**: one email address, a copy button, and an optional CV button.

**Guardrail.** A project is a finding only if it has a real figure. Everything else goes to "Also built". Live links appear only for products that have a public URL.

**Design.** Light paper background, one red accent, a grotesque for text and a monospace only for figures and labels. No preloader, custom cursor, particle canvas, or scroll hijacking. The page is server-rendered; the only custom client component is the copy-email button.

---

## Installation

Node.js 20 or newer. No database or `.env` is needed.

```bash
git clone https://github.com/Mahmoud-ABDALKream/ABD-ELKream-Portfolio.git
cd ABD-ELKream-Portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Checks before a pull request:

```bash
npx tsc --noEmit
npm run build
```

---

## Editing the content

| What | Where |
|---|---|
| Name, current role, email, links, CV path | `src/lib/identity.ts` |
| Summary numbers, findings, awards, timeline, next steps | `src/data/report.ts` |
| Long-form case text shown under "Read the full case" | `src/data/projects.ts` |
| Tools list | `src/data/stack.ts` |
| Colors and type | `src/app/globals.css`, `src/app/layout.tsx` |

To show a CV button, put the PDF in `public/` and set `CV_URL` in `identity.ts`. While it is `null`, the button is hidden.

The title appears in one place, `CURRENT_ROLE`, and is reused by the hero, page title, and social preview.

---

## Architecture

```
Next.js 16 App Router (server components)
  ├─ app/layout.tsx          fonts (Schibsted Grotesk, IBM Plex Mono), metadata
  ├─ app/page.tsx            composes the report sections
  ├─ components/report/*     Summary, Findings, Results, Timeline, Contact
  ├─ data/*                  all copy and numbers
  └─ Vercel Analytics
```

- **UI:** Tailwind CSS 4. Next.js `next/image` for screenshots.
- **No runtime database.** `GET /api` returns a hello message only.
- **Deploy:** Vercel, `next build`. TypeScript errors fail the build.

---

## Limitations

- Contact is `mailto:` plus social links. There is no form backend.
- `prisma/` and `src/lib/db.ts` are leftovers from a starter and are unused.
- `src/components/ui/` holds unused shadcn components, and two of them (`carousel`, `use-mobile`) trigger lint errors.
- `package.json` still lists Three.js and React Three Fiber. The page no longer uses them.
- `demo/` and `output/playwright/` scripts were written for the previous dark design and need updating before reuse.
- Design-only cases (Serinia, WEflex, HealthTrack, TEDx, IEEE) have no production URL.

---
## AI transparency

Cursor drafted layout, copy passes, and this README. Mahmoud specified the identity line, which products are live vs design-only, and that the site must not auto-apply anywhere (that rule belongs to Scout). He checked the live URLs and the case copy against the actual products.

---

## FL-09 / FL-10 package

Index, demo script, retrospective, and build-in-public draft: [`docs/DELIVERABLES_INDEX.md`](docs/DELIVERABLES_INDEX.md)

## License

Personal portfolio. © Mahmoud ABD ELKream.

