# Mahmoud ABD ELKream — Portfolio

This is the personal site of **Mahmoud ABD ELKream**, a junior Front-End Developer and Product Designer in Alexandria, Egypt. Current role: Co-Founder | AI & Business Researcher at [SecureCode](https://www.usesecurecode.tech/).

It is a single-page product site, not a screenshot dump. Reviewers can walk the journey, open research cases, and click a project to read why it exists, who it is for, the problem, the system, and what shipped.

**Live:** [mahmoud-ahmed-abdelkream.vercel.app](https://mahmoud-ahmed-abdelkream.vercel.app) · [abdelkream-portfolio.vercel.app](https://abdelkream-portfolio.vercel.app)  
**Source:** [github.com/Mahmoud-ABDALKream/ABD-ELKream-Portfolio](https://github.com/Mahmoud-ABDALKream/ABD-ELKream-Portfolio)

**Demo video (unlisted YouTube):** _paste after upload_  
Local recording (AI voice, conversational pacing): `demo/out/abd-elkream-portfolio-demo.mp4` (also copied to Desktop). Upload that file to YouTube as **Unlisted**, then paste the URL here and in the internship portal.

Related agent (capstone pipeline, never auto-applies): [Research Scout](https://github.com/Mahmoud-ABDALKream/research-scout) · [live dashboard](https://research-scout-swart.vercel.app/scout)

---

## Description

**Who it is for.** Hiring managers, university reviewers, and collaborators who need proof of shipped HealthTech, IoT, EdTech, and design work — not a template with lorem ipsum.

**What it does**

1. **Hero** — name, rotating roles, live status, entry into the rest of the page.
2. **Journey** — 2021 freelance → competitions → AquaFlow → XOperations / AAFFIAT → SecureCode.
3. **Research cases** — SecureCode, Medoniq, AquaFlow, Cascade, XOperations, each with problem / system / impact.
4. **Impact** — countable claims (Prepify 1,000+ users, ECPC Top 9, 10+ shipped projects).
5. **Skills** — filterable stack with years and a short “where I actually used this.”
6. **Projects** — click a card for a full case overlay (why, audience, problem, solution, outcome, live URL when one exists).
7. **Vision + contact** — narrative, then GitHub / LinkedIn / SecureCode / email.

**Guardrail.** Live-demo links are only on products that have a public URL. Design-only cases (WEflex, Serinia, some event UIs) stay design cases. The site does not invent a deployment.

---

## Installation

A stranger with **Node.js 20+** can reproduce this on Windows, macOS, or Linux. You do **not** need Prisma, SQLite, or a database. Those files are leftover scaffold and are unused by the page.

```bash
git clone https://github.com/Mahmoud-ABDALKream/ABD-ELKream-Portfolio.git
cd ABD-ELKream-Portfolio
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000). Wait for the short preloader. You should see the dark hero and the name **Mahmoud ABD ELKream**.

`bun install` / `bun run dev` also work. Ignore `db:push` unless you are experimenting with the unused Prisma schema.

No `.env` is required for the portfolio itself.

---

## Usage

**Walk the site (what the demo video does)**

1. Open the live URL or `localhost:3000`.
2. Use the top nav: Journey → Research → Impact → Skills → Projects → Vision → Contact.
3. In Research, click **Medoniq** or **SecureCode** and read the problem / solution panel.
4. In Projects, click **Medoniq** (featured card). The overlay is the case, not a lightbox of one image.
5. Follow a **Live demo** link (Medoniq, AquaFlow, Prepify, AccessMap, SecureChat) in a new tab. Close the overlay with Back or Escape.
6. At Contact, copy the email or open GitHub / LinkedIn.

**Expected overlay shape**

```
Medoniq — The Smart Healthcare Platform for Egypt
Why / Audience / Problem / Solution / Outcome
Live: https://www.medoniq.app
GitHub: https://github.com/Mahmoud-ABDALKream/Medoniq
```

**v2 check a stranger can run without guessing**

Open these claimed live products from the project cards:

| Claim on the site | URL |
|-------------------|-----|
| Medoniq | https://www.medoniq.app |
| AquaFlow | https://www.aquaflow.me/ |
| Prepify | https://prepify-batu.vercel.app/ |
| AccessMap Egypt | https://accessmap-egypt.vercel.app |
| SecureChat | https://refreshedteam.space-z.ai/ |
| SecureCode (current role) | https://www.usesecurecode.tech/ |

If a card has no Live demo link, treat it as a design case. That is intentional.

---

## Architecture

```
Browser
  └─ Next.js 16 App Router (client page)
        ├─ Preloader → Hero / Journey / Research / Impact / Skills / Projects / Vision / Contact
        ├─ Lenis smooth scroll (disabled when prefers-reduced-motion)
        ├─ Canvas particle field (pauses when the tab is hidden)
        ├─ Project overlay (why / audience / problem / solution / outcome)
        └─ Vercel Analytics
```

- **UI:** Tailwind CSS 4, Framer Motion, shadcn/ui primitives.
- **Data:** static TypeScript modules (`ProjectsSection`, `identity.ts`, research cases). No CMS, no runtime database.
- **API:** `GET /api` returns `{ message: "Hello, world!" }` only. Contact is `mailto:` plus social links, not a form backend.
- **Deploy:** Vercel, `next build`.

The agent work (job gather → read → score → filter → format) lives in a **separate** repo: [research-scout](https://github.com/Mahmoud-ABDALKream/research-scout). This site is the identity and case surface.

---

## V2 eval results

This repo is a portfolio, not a scoring agent. The check is: **claimed live products still resolve**, and **design-only cards do not fake a URL**.

Checked while writing this README (August 2026): Medoniq, AquaFlow, Prepify, AccessMap, and the portfolio itself return public pages. Research Scout’s mechanical eval (seniority penalty **6/6**) is at `/api/scout/eval` on the Scout app, not here.

---

## Limitations

- **No contact API.** The terminal block and mailto are the contact path. There is no authenticated form, spam protection, or email provider.
- **Prisma / SQLite is unused.** `prisma/schema.prisma` and `src/lib/db.ts` are leftover from a starter. Do not treat them as product architecture.
- **Some cases are design-only.** WEflex, Serinia, TEDx, IEEE, HealthTrack are UI systems. They do not all have a production URL.
- **TypeScript build ignores errors** (`ignoreBuildErrors: true` in `next.config.ts`). That is a real quality gap, not a feature.
- **`package.json` still lists Three.js.** The live page uses CSS, SVG, and a 2D canvas field instead. AquaFlow’s 3D work is on the AquaFlow product, not this homepage.
- **Motion.** A short preloader and Lenis scrolling can feel heavy on low-end phones. `prefers-reduced-motion` turns Lenis off; the particle field still mounts.

---

## AI transparency

Cursor drafted layout, copy passes, and this README. Mahmoud specified the identity line, which products are live vs design-only, and that the site must not auto-apply anywhere (that rule belongs to Scout). He checked the live URLs and the case copy against the actual products.

---

## FL-09 / FL-10 package

Index, demo script, retrospective, and build-in-public draft: [`docs/DELIVERABLES_INDEX.md`](docs/DELIVERABLES_INDEX.md)

## License

Personal portfolio. © Mahmoud ABD ELKream.
