# Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the single-page React portfolio for Fajar in `web/` on branch `redesign`, ready for preview and a later Pages cut-over.

**Architecture:** A Vite + React + TypeScript + Tailwind static app lives in `web/`. The old static site at the repo root stays untouched until cut-over. All copy lives in typed data files (`web/src/data/*.ts`); section components only render that data. A small theme hook handles light/dark.

**Tech Stack:** Vite, React 19, TypeScript, Tailwind CSS v4 (`@tailwindcss/vite`), Vitest + React Testing Library + jsdom, `@fontsource-variable/inter`, `sharp` (dev, image conversion), GitHub Actions.

**Spec:** `docs/superpowers/specs/2026-12-21-portfolio-redesign-design.md`

## Global Constraints

- Work only on branch `redesign`. `main` and the live site are not modified. No `git push` without explicit permission from Fajar.
- New app lives in `web/`. Do not delete or edit the old root files (`index.html`, `css/`, `js/`, `images/`, old pages) in this plan.
- Single page; section order: Hero, Projects, Skills, Experience, About, Contact. Sticky navbar with anchor links and a light/dark toggle.
- One accent colour, neutral greys, one sans typeface (Inter), `prefers-color-scheme` default with manual toggle, `prefers-reduced-motion` respected.
- No CMS, backend, database, blog, or contact form. Contact is a `mailto:` link plus social links.
- Private projects: description only. No link, no screenshot, no URL, no client data.
- No invented metrics, testimonials, or claims. Project blurbs use only facts Fajar supplies; anything unverified is a clearly marked placeholder (`TODO(fajar)`).
- About text must not spell out numbers.
- Images: WebP, resized, each under 200 KB.
- Hero positioning line: "Backend Developer — Laravel · ERP & SaaS systems".
- Placeholders pending Fajar (spec "Open items"): email `hello@example.com`, no CV link (Fajar will supply later; no button until then), profile photo = converted `Group 40.png`, employer name shown as on the current site ("PT. Andalan Fluid Sistem"), no outcome numbers. Each is isolated in `web/src/data/` so it is a one-line swap.

## Review Focus

1. A `private` project that has a `url` or `image` set: must fail a data test, never render a link or image.
2. First visit with OS in dark mode and nothing stored: dark theme applies; a stored choice overrides the OS setting.
3. Corrupt or unexpected value in `localStorage["theme"]`: falls back to the OS preference instead of breaking.
4. Project with an empty `stack` or no `url`: card renders without a dangling empty chip row or dead link.
5. Keyboard-only use: skip link, nav links, and theme toggle are reachable, and the toggle exposes its state (`aria-pressed`).

---

## File Structure

```
web/
  package.json, vite.config.ts, tsconfig*.json, index.html
  scripts/optimize-images.mjs        # PNG/JPG -> resized WebP
  public/images/                     # generated WebP (committed)
  src/
    main.tsx, App.tsx, index.css     # entry, section composition, Tailwind + tokens
    test/setup.ts                    # jest-dom + matchMedia/localStorage helpers
    data/types.ts                    # shared types
    data/profile.ts projects.ts skills.ts experience.ts
    data/data.test.ts                # content invariants
    theme/theme.ts useTheme.ts       # resolveTheme + hook
    components/Navbar.tsx ThemeToggle.tsx Section.tsx Chip.tsx
    sections/Hero.tsx Projects.tsx ProjectCard.tsx Skills.tsx Experience.tsx About.tsx Contact.tsx
.github/workflows/pages.yml          # deploy workflow (inert until Pages source is switched)
```

---

### Task 1: Scaffold `web/` with Tailwind, Vitest, and tokens

**Files:**
- Create: `web/` via Vite template, `web/vite.config.ts`, `web/src/index.css`, `web/src/test/setup.ts`, `web/src/App.test.tsx`
- Modify: `web/package.json` (scripts), `web/src/App.tsx`, `.gitignore` (add `web/node_modules`, `web/dist`)

**Interfaces:**
- Produces: `App` default export (`() => JSX.Element`); npm scripts `dev`, `build` (`tsc -b && vite build`), `test` (`vitest run`), `typecheck` (`tsc -b`); CSS tokens `--color-accent` and the `dark` variant keyed on a `.dark` class on `<html>`.

- [ ] **Step 1: Scaffold.** From repo root: `npm create vite@latest web -- --template react-ts`, then in `web/`: `npm i`, `npm i tailwindcss @tailwindcss/vite @fontsource-variable/inter`, `npm i -D vitest jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event sharp`.
- [ ] **Step 2: Configure.** `vite.config.ts` adds the `@tailwindcss/vite` plugin and `test: { environment: 'jsdom', setupFiles: './src/test/setup.ts', globals: true }`. `src/test/setup.ts` imports `@testing-library/jest-dom/vitest`. `index.css` imports Tailwind, Inter, declares `@custom-variant dark (&:where(.dark, .dark *));`, an `@theme` block with `--font-sans: 'Inter Variable', system-ui, sans-serif` and `--color-accent` (pick one calm blue/teal with ≥4.5:1 contrast on both white and near-black), and a `@media (prefers-reduced-motion: reduce)` rule disabling transitions and smooth scroll.
- [ ] **Step 3: Write the failing test** in `src/App.test.tsx`: renders `<App />` and asserts `screen.getByRole('main')` is in the document.
- [ ] **Step 4: Run** `npm test` in `web/`. Expected: FAIL (no `main` landmark).
- [ ] **Step 5: Implement** `App` returning `<main id="main">` with the placeholder text "Portfolio". Remove Vite demo assets/CSS. Add `scripts` entries listed above.
- [ ] **Step 6: Verify** `npm test`, `npm run typecheck`, `npm run build` all succeed.
- [ ] **Step 7: Commit** `git add web .gitignore && git commit -m "scaffold web app (Vite, React, TS, Tailwind, Vitest)"`

---

### Task 2: Typed content data

**Files:**
- Create: `web/src/data/types.ts`, `profile.ts`, `projects.ts`, `skills.ts`, `experience.ts`, `data.test.ts`

**Interfaces:**
- Produces (all in `types.ts`):
  - `type ProjectStatus = 'live' | 'in-development' | 'private'`
  - `interface Project { id: string; title: string; status: ProjectStatus; summary: string; role: string; stack: string[]; url?: string; image?: string }`
  - `interface SkillGroup { name: string; skills: string[] }`
  - `interface ExperienceItem { role: string; company: string; period: string; bullets: string[] }`
  - `interface Profile { name: string; title: string; tagline: string; email: string; github: string; linkedin: string; about: string }`
- Exports: `profile: Profile`, `projects: Project[]` (featured), `earlierWork: Project[]`, `skillGroups: SkillGroup[]`, `experience: ExperienceItem[]`.

- [ ] **Step 1: Write failing tests** in `data.test.ts`:
  - `every private project has no url and no image` over `[...projects, ...earlierWork]`.
  - `featured projects are exactly ERP, CMS, SaaS POS, AFS Manufacture, Bumi Paseban` (by `title`, in that order); `earlierWork` titles are `Service AC`, `Pengaduan`, `Web Profile`.
  - `ids are unique`.
  - `urls and image paths are well formed`: any `url` starts with `https://`; any `image` starts with `/images/` and ends `.webp`.
  - `about contains no spelled-out numbers` (regex over `two|three|thousand|twenty` as whole words).
  - `profile.tagline` equals `Backend Developer — Laravel · ERP & SaaS systems`.
  - `skillGroups` group names are `Backend`, `Frontend`, `Tools & DevOps`, none empty.
- [ ] **Step 2: Run** `npm test`. Expected: FAIL (modules missing).
- [ ] **Step 3: Implement the data files.**
  - `profile.ts`: name "Muhamad Fajar Ramadhan"; `email: 'hello@example.com' // TODO(fajar)`; github `https://github.com/fjarmdhn`; linkedin `https://www.linkedin.com/in/fjarmdhn/`; `title: 'Backend Developer'`; `about` rewritten from the current site's About text (born 2003 in Bogor, graduated in software engineering in 2021 — use digits; loves building web projects together).
  - `projects.ts`: ERP, CMS, SaaS POS, AFS Manufacture, Bumi Paseban. Statuses and summaries are `TODO(fajar)` placeholders except what the existing site already states (ERP work in Laravel at PT. Andalan Fluid Sistem, status `private`). Default every unconfirmed project to `private` with no url/image so nothing leaks. `earlierWork`: Service AC (`/images/serviceac.webp`), Pengaduan (`/images/pengaduan.webp`), Web Profile (`/images/webprofil.webp`), status `live` with no `url` until Fajar confirms the old deployed links; summaries are short placeholders (`TODO(fajar)`), role/stack taken from the old site's project pages after reading them.
  - `skills.ts`: Backend (PHP, Laravel, MySQL — add only what Fajar's repos confirm), Frontend (HTML, CSS, Bootstrap, React, TypeScript, Tailwind CSS), Tools & DevOps (Git, GitHub, Figma, Postman).
  - `experience.ts`: the two roles from the current site, bullets translated to English and tightened: (1) role "Web Developer" (Fajar's decision; drop "Junior"), PT. Andalan Fluid Sistem, "Feb 2024 – Present", 3 bullets (ERP modules in Laravel; collaboration with programmers on business-requested features; troubleshooting/debugging for stability). (2) Freelance Web Developer, Remote / Freelance, "2021 – 2022", Laravel + Bootstrap front/back-end, responsive and performant.
- [ ] **Step 4: Run** `npm test`. Expected: PASS. Also `npm run typecheck`.
- [ ] **Step 5: Commit** `git commit -m "add typed portfolio content with invariants tests"`

---

### Task 3: Theme logic, toggle, and navbar

**Files:**
- Create: `web/src/theme/theme.ts`, `theme.test.ts`, `useTheme.ts`, `web/src/components/ThemeToggle.tsx`, `Navbar.tsx`, `Navbar.test.tsx`
- Modify: `web/index.html` (inline pre-paint script that applies the stored/OS theme to `<html>` to avoid flash), `web/src/App.tsx`

**Interfaces:**
- Produces:
  - `type Theme = 'light' | 'dark'`
  - `resolveTheme(stored: string | null, prefersDark: boolean): Theme` — returns `stored` only if it is exactly `'light'` or `'dark'`, else follows `prefersDark`.
  - `useTheme(): { theme: Theme; toggle: () => void }` — reads `localStorage['theme']` and `matchMedia('(prefers-color-scheme: dark)')`, toggles the `dark` class on `document.documentElement`, persists on toggle.
  - `<ThemeToggle />` — `<button aria-pressed={theme==='dark'} aria-label="Dark mode">`.
  - `<Navbar />` — sticky `<header>` with `<nav aria-label="Primary">`; links `#projects #skills #experience #about #contact`; a "Skip to content" link targeting `#main` that is the first focusable element.

- [ ] **Step 1: Write failing tests.**
  - `theme.test.ts`: `resolveTheme('dark', false) === 'dark'`; `resolveTheme('light', true) === 'light'`; `resolveTheme(null, true) === 'dark'`; `resolveTheme(null, false) === 'light'`; `resolveTheme('banana', true) === 'dark'`; `resolveTheme('', false) === 'light'`.
  - `Navbar.test.tsx`: renders five anchor links with the hrefs above; first tab stop is the skip link; clicking the toggle flips `aria-pressed` and adds/removes `dark` on `document.documentElement`, and writes `localStorage.theme`.
- [ ] **Step 2: Run** `npm test`. Expected: FAIL.
- [ ] **Step 3: Implement** the modules above. The inline script in `index.html` must use the same rule as `resolveTheme` (it cannot import it; keep it 5 lines).
- [ ] **Step 4: Run** `npm test` and `npm run typecheck`. Expected: PASS.
- [ ] **Step 5: Commit** `git commit -m "add theme resolution, toggle, and navbar"`

---

### Task 4: Hero and Contact sections

**Files:**
- Create: `web/src/sections/Hero.tsx`, `Contact.tsx`, `web/src/components/Section.tsx`, `Chip.tsx`, `web/src/sections/HeroContact.test.tsx`
- Modify: `web/src/App.tsx`

**Interfaces:**
- Consumes: `profile` from `data/profile.ts`.
- Produces: `<Section id: string; title: string; children>` (renders `<section id aria-labelledby>` with an `<h2>`); `<Chip>{string}</Chip>`; `<Hero />` (renders `<h1>` with `profile.name`, the tagline, buttons "View projects" → `#projects` and "Contact" → `#contact`, GitHub and LinkedIn links with `target="_blank" rel="noopener noreferrer"`); `<Contact />` (`mailto:${profile.email}` button plus GitHub/LinkedIn links; no `<form>`).

- [ ] **Step 1: Write failing tests:** Hero shows one `h1` with the name, the exact tagline, and both buttons with correct hrefs; Contact has a link whose href is `mailto:` + `profile.email`; Contact contains no `form` element; external links carry `rel` containing `noopener`.
- [ ] **Step 2: Run** `npm test`. Expected: FAIL.
- [ ] **Step 3: Implement** the components with Tailwind classes: generous whitespace, one accent for primary button, visible `focus-visible` rings.
- [ ] **Step 4: Run** `npm test`. Expected: PASS.
- [ ] **Step 5: Commit** `git commit -m "add hero and contact sections"`

---

### Task 5: Projects section

**Files:**
- Create: `web/src/sections/ProjectCard.tsx`, `Projects.tsx`, `Projects.test.tsx`

**Interfaces:**
- Consumes: `Project`, `projects`, `earlierWork`, `<Section>`, `<Chip>`.
- Produces: `<ProjectCard project: Project />` — title, status badge text (`Live` / `In development` / `Private`), summary, role, stack chips, optional link "View project" only when `url` exists, optional `<img alt="{title} screenshot" loading="lazy">` only when `image` exists; `<Projects />` — featured grid, then an "Earlier work" row.

- [ ] **Step 1: Write failing tests:**
  - Card for a `private` project renders no `a` with an external href and no `img`.
  - Card with `url` renders a "View project" link with `rel` containing `noopener`; card without `url` renders no such link.
  - Card with `stack: []` renders no chip list element.
  - Badge text matches status for all three statuses.
  - `<Projects />` renders all five featured titles and the three earlier-work titles, and the "Earlier work" heading.
- [ ] **Step 2: Run** `npm test`. Expected: FAIL.
- [ ] **Step 3: Implement** the components. Grid: 1 column on mobile, 2 on `md`, 3 on `lg`.
- [ ] **Step 4: Run** `npm test`. Expected: PASS.
- [ ] **Step 5: Commit** `git commit -m "add projects section with status badges"`

---

### Task 6: Skills, Experience, About; compose the page

**Files:**
- Create: `web/src/sections/Skills.tsx`, `Experience.tsx`, `About.tsx`, `web/src/sections/Content.test.tsx`
- Modify: `web/src/App.tsx` (final composition: `Navbar`, `<main id="main">` with Hero, Projects, Skills, Experience, About, Contact, footer)

**Interfaces:**
- Consumes: `skillGroups`, `experience`, `profile.about`, `<Section>`, `<Chip>`.
- Produces: `<Skills />` (one labelled group per `SkillGroup`, chips, no logos/carousel); `<Experience />` (ordered list timeline: role, company, period, bullets); `<About />` (paragraph plus profile photo `<img src="/images/profile.webp" alt="Portrait of Muhamad Fajar Ramadhan">`).

- [ ] **Step 1: Write failing tests:** Skills renders the three group headings and every skill; Experience renders every role/company/period and bullet in an `ol`; About renders `profile.about`; `App` renders the `h1` (Hero) before the `section` elements whose ids are, in DOM order, `projects`, `skills`, `experience`, `about`, `contact`.
- [ ] **Step 2: Run** `npm test`. Expected: FAIL.
- [ ] **Step 3: Implement** the components and the final `App` composition.
- [ ] **Step 4: Run** `npm test` and `npm run build`. Expected: PASS, build succeeds.
- [ ] **Step 5: Commit** `git commit -m "add skills, experience, about and compose page"`

---

### Task 7: Image optimisation

**Files:**
- Create: `web/scripts/optimize-images.mjs`, `web/scripts/images.test.ts`, generated `web/public/images/*.webp`
- Modify: `web/package.json` (script `images`)

**Interfaces:**
- Produces: `/images/profile.webp` (from `images/Group 40.png`), `/images/serviceac.webp` (from `images/serviceac/service-ac.png`), `/images/pengaduan.webp` (from `images/pengaduan/home.png`), `/images/webprofil.webp` (from `images/webprofil/home.jpg`). Max width 1200 px (profile: 800 px), quality ~80. Script reads the old root `images/` and is re-runnable.

- [ ] **Step 1: Write failing test** `images.test.ts` (Node env): each of the four files exists in `web/public/images/` and is under 200 KB, and every `image` path referenced in `projects.ts`/`earlierWork` exists on disk.
- [ ] **Step 2: Run** `npm test`. Expected: FAIL.
- [ ] **Step 3: Implement** the script with `sharp` (resize `withoutEnlargement`, `.webp({ quality: 80 })`); run `npm run images`. If any output exceeds 200 KB, lower quality for that file in the script's mapping.
- [ ] **Step 4: Run** `npm test`. Expected: PASS.
- [ ] **Step 5: Commit** `git commit -m "add image optimisation script and WebP assets"`

---

### Task 8: Deploy workflow and pre-cut-over checks

**Files:**
- Create: `.github/workflows/pages.yml`, `web/README.md`
- Modify: `web/vite.config.ts` (confirm `base: '/'` — user site, no repo sub-path)

**Interfaces:**
- Produces: a workflow that on `push` to `main` (and manual `workflow_dispatch`) runs `npm ci`, `npm test`, `npm run build` in `web/`, then deploys `web/dist` with `actions/upload-pages-artifact` and `actions/deploy-pages`. It has no effect until Pages source is switched to GitHub Actions at cut-over. `web/README.md` documents dev/build/test/images commands and the cut-over steps.

- [ ] **Step 1: Write** the workflow with `permissions: pages: write, id-token: write, contents: read` and a `concurrency` group.
- [ ] **Step 2: Verify locally:** `npm ci && npm test && npm run typecheck && npm run build` in `web/`; `npm run preview` and open the page in desktop and a 375 px viewport, in light and dark, tabbing through the page by keyboard.
- [ ] **Step 3: Lighthouse** (`npx lighthouse http://localhost:4173 --only-categories=performance,accessibility,best-practices,seo`). Target ≥ 90 each; fix regressions or record them in `web/README.md`.
- [ ] **Step 4: Commit** `git commit -m "add pages workflow, readme, and verification notes"`
- [ ] **Step 5: Stop.** Hand the preview to Fajar. Cut-over (merge to `main`, remove old root site files, switch Pages source to GitHub Actions) is a separate step needing Fajar's approval.

---

## Self-Review Notes

- **Spec coverage:** Hero/Projects/Skills/Experience/About/Contact (Tasks 4–6); navbar + dark toggle (3); private-project rule (2, 5); WebP images (7); typed data (2); Actions deploy and Lighthouse (8); non-goals (no form/blog/CMS) enforced by tests in Task 4. Open items from the spec are handled as isolated placeholders.
- **Type consistency:** `Project`, `SkillGroup`, `ExperienceItem`, `Profile`, `Theme`, `resolveTheme`, `useTheme` are defined once (Tasks 2–3) and used with the same names later.
- **Known placeholders to replace before cut-over:** email, project statuses/summaries, outcome numbers (only if Fajar supplies real, verifiable ones), CV link (Fajar will provide later).
