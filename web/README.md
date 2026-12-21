# Portfolio (web/)

React + TypeScript + Vite + Tailwind CSS v4. Content lives in `src/data/*.ts`; sections only render it.

Full documentation is in [`../docs`](../docs/README.md): [architecture](../docs/architecture.md), [development](../docs/development.md), [content guide](../docs/content-guide.md), [deployment](../docs/deployment.md). The CV builder is documented in [`cv/README.md`](cv/README.md).

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server |
| `npm test` | Vitest (data invariants, components, images) |
| `npm run typecheck` | `tsc -b` |
| `npm run build` | Typecheck + production build to `dist/` |
| `npm run preview` | Serve `dist/` on http://localhost:4173 |
| `npm run images` | Re-generate `public/images/*.webp` from the old site's `images/` |
| `npm run cv` | Build the public CV PDFs into `public/cv/` |
| `npm run cv:docx` | Build the Word CV (needs `CV_APPLY_DIR` and `CV_PHONE`) |

## Rules for content

- Private projects never render a link or screenshot.
- No invented metrics; no customer names from internal reports.
- Keep site copy (`src/data/`) and CV copy (`cv/content.mjs`) in sync.

## Cut-over (needs the owner's approval)

Steps, checklist and rollback are in [docs/deployment.md](../docs/deployment.md). In short: merge `redesign` into `main`, remove the old root site, then set Pages source to **GitHub Actions**.

## Verification notes

Lighthouse results are recorded here after each check.

- 2026-12-21, `npm run preview`, headless Chrome, mobile profile: Performance 99–100, Accessibility 100, Best Practices 100, SEO 100 (a first run scored Performance 81 from main-thread noise; two repeat runs were 99 and 100).
- Not yet done by a human: keyboard walk-through and a look at the 375 px layout in light and dark. Do this in the preview before cut-over.
