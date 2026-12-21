# Portfolio (web/)

React + TypeScript + Vite + Tailwind CSS v4. Content lives in `src/data/*.ts`; sections only render it.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server |
| `npm test` | Vitest (data invariants, components, images) |
| `npm run typecheck` | `tsc -b` |
| `npm run build` | Typecheck + production build to `dist/` |
| `npm run preview` | Serve `dist/` on http://localhost:4173 |
| `npm run images` | Re-generate `public/images/*.webp` from the old site's `images/` |

## Placeholders to replace (search `TODO(fajar)`)

- `src/data/profile.ts`: contact email (`hello@example.com`).
- `src/data/projects.ts`: Bumi Paseban details; project statuses (all featured projects are `private`, no links).
- CV download: not added yet; add a button in `Hero`/`Contact` when the link exists.

Rules: private projects never render a link or screenshot; no invented metrics; no customer names from internal reports.

## Cut-over (needs Fajar's approval)

1. Merge `redesign` into `main`.
2. Remove the old root site files (`index.html`, `css/`, `js/`, `images/`, old pages).
3. Repo Settings, Pages, Source: **GitHub Actions**. The workflow in `.github/workflows/pages.yml` then deploys `web/dist`.

## Verification notes

Lighthouse results are recorded below after each check.

- 2026-12-21, `npm run preview`, headless Chrome, mobile profile: Performance 99–100, Accessibility 100, Best Practices 100, SEO 100 (a first run scored Performance 81 from main-thread noise; two repeat runs were 99 and 100).
- Not yet done by a human: keyboard walk-through and a look at the 375 px layout in light and dark. Do this in the preview before cut-over.
