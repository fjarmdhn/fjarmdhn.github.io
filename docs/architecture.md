# Architecture

## Overview

The portfolio is a single-page static site. It has no backend, database or CMS. Content lives in typed data files, and section components only render it.

```
        src/data/*.ts  (typed content)
              │
              ▼
   src/sections/*.tsx  (Hero, Projects, Skills, Experience, About, Contact)
              │   built from src/components/* (Navbar, ThemeToggle, Section, Chip, ExternalLink)
              ▼
         src/App.tsx   (composition + footer)
              │
              ▼
   Vite build  ──►  web/dist  ──►  GitHub Pages (via Actions)
```

## Stack

| Concern | Choice |
| --- | --- |
| UI | React 19 + TypeScript |
| Build | Vite (static output, `base: '/'`) |
| Styling | Tailwind CSS v4 through `@tailwindcss/vite`, design tokens in `src/index.css` |
| Font | Inter Variable (`@fontsource-variable/inter`), self-hosted |
| Tests | Vitest + React Testing Library + jsdom |
| Lint | oxlint |
| Images | `sharp` (dev only) to resized WebP |
| CV files | Microsoft Edge headless (PDF) and the `docx` package (Word) |
| Hosting | GitHub Pages, deployed by GitHub Actions |

Why this stack: the spec compared static HTML, React and Astro, and chose React + TypeScript + Vite + Tailwind for component reuse, typed content, and practice with the stack the owner is learning. See the [design spec](superpowers/specs/2026-12-21-portfolio-redesign-design.md#approaches-considered).

## Repository layout

```
.
├── web/                    New site (React app)  ← all active work
│   ├── src/
│   │   ├── data/           Typed content: profile, projects, skills, experience, stats
│   │   ├── sections/       One component per page section (+ ProjectCard)
│   │   ├── components/     Shared UI: Navbar, ThemeToggle, Section, Chip, ExternalLink
│   │   ├── theme/          resolveTheme() and the useTheme hook
│   │   └── test/           Test setup
│   ├── public/             Static files served as-is: cv/, images/, favicon, robots.txt
│   ├── scripts/            optimize-images.mjs (+ its test)
│   └── cv/                 CV builders and the single CV content file
├── docs/                   This documentation and the design records
├── .github/workflows/      pages.yml: build and deploy web/ to GitHub Pages
└── index.html, css/, js/,  Legacy static site (live from `main` until cut-over)
    images/, *.html
```

## Page structure

Sections render in this order inside `<main id="main">`:

1. **Hero**: name, positioning line, View projects / Contact buttons, GitHub and LinkedIn, CV download (EN and ID), key stats.
2. **Projects**: featured projects as cards, then "Earlier work".
3. **Skills**: grouped chips (Backend, Frontend, Tools & DevOps).
4. **Experience**: timeline, newest first.
5. **About**: short paragraph.
6. **Contact**: `mailto:` button and social links.

Projects come right after Hero because recruiters want to see work first.

## Data model

Defined in [`web/src/data/types.ts`](../web/src/data/types.ts).

| Type | Fields |
| --- | --- |
| `Project` | `id`, `title`, `status` (`live` / `in-development` / `private` / `archived`), `summary`, `role`, `stack[]`, optional `url`, optional `image` |
| `SkillGroup` | `name`, `skills[]` |
| `ExperienceItem` | `role`, `company`, `period`, `bullets[]` |
| `Profile` | `name`, `title`, `tagline`, `email`, `github`, `linkedin`, `cv { en, id }`, `about` |

`stats.ts` derives the hero numbers: years since `CAREER_START` (computed from the current date), the featured project count, and the memory figure. The memory figure is a fixed string, so it must match the claim in the experience bullet.

## Theming

- `resolveTheme(stored, prefersDark)` returns the stored value only if it is exactly `light` or `dark`. Anything else falls back to the OS preference.
- `useTheme` reads `localStorage["theme"]`, toggles the `dark` class on `<html>`, and survives unavailable storage (private mode).
- Tailwind uses `@custom-variant dark (&:where(.dark, .dark *))`, so dark styles follow that class.
- The accent colour is one token pair: `--color-accent` for light and `--color-accent-dark` for dark. Contrast was chosen for WCAG AA (white on accent 6.4:1, dark accent on near-black 7.5:1).

## Accessibility

- Skip link, landmarks (`<main id="main">`, footer), semantic headings.
- The theme toggle exposes its state with `aria-pressed`.
- `prefers-reduced-motion` is respected.
- Keyboard order: skip link, nav links, theme toggle, then page content.

## Testing and quality gates

| Layer | What it guards |
| --- | --- |
| `data/data.test.ts` | Private projects have no `url` or `image`; featured and earlier-work lists match expectations; ids are unique; URLs are `https`; image paths are `/images/*.webp`; the about text spells out no numbers; the tagline; skill groups; experience order |
| `data/stats.test.ts` | Year calculation around anniversaries |
| `theme/theme.test.ts` | Theme resolution, including corrupt stored values |
| `components/*.test.tsx`, `sections/*.test.tsx`, `App.test.tsx` | Rendering, navigation, toggle behaviour, no dead links or empty chip rows |
| `scripts/images.test.ts` | The profile image exists and stays under 200 KB; every referenced project image exists on disk |

CI runs `npm test` and `npm run build` before every deploy. The build runs `tsc -b`, so type errors fail it.

## Performance budget

- Images: WebP, resized, each under 200 KB.
- No runtime animation library and no carousel.
- Lighthouse (mobile profile, production preview): Performance 99–100, Accessibility 100, Best Practices 100, SEO 100 (2026-12-21).
