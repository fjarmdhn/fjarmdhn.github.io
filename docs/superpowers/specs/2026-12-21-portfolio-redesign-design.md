# Portfolio Redesign — Design

Status: approved by Fajar (2026-12-21). Branch: `redesign`.

## Intent and why

`fjarmdhn.github.io` is Fajar's personal portfolio. Its job is to help
**recruiters** decide, in under a minute, that Fajar is a credible backend
developer worth contacting.

The current site (static multi-page HTML, Bootstrap 5, one 17 KB custom CSS
file, AOS) is out of date and looks generic:

- Title is still "Junior Web Developer". Skills show 6 logos (Laravel, PHP,
  HTML, CSS, Bootstrap, Figma) and omit React, TypeScript, Tailwind.
- Portfolio shows only old projects (Service AC, Pengaduan, blog, web profile).
  The current work (ERP, CMS, SaaS POS, AFS Manufacture, Bumi Paseban) is absent.
- The skills carousel markup is duplicated four times.
- Many images are 1–2.5 MB, so pages load slowly.
- About text spells numbers out ("two thousand two three").

## Goals

- A recruiter understands who Fajar is, what he builds, and how to contact him
  without scrolling past the first screen.
- Look professional and calm: clean, minimal, one accent colour, strong
  typography, generous whitespace, subtle motion, mobile-first, dark mode.
- Present current work (ERP, CMS, SaaS POS, AFS Manufacture, Bumi Paseban)
  as short case studies: problem, Fajar's role, stack, outcome.
- Fast and accessible: compressed WebP images, good Lighthouse scores,
  keyboard-navigable, sensible contrast in light and dark.
- Doubles as practice for the stack Fajar is learning (React, TypeScript, Tailwind).

## Non-goals

- No CMS, backend, or database. Content lives in typed data files.
- No blog in this round. The existing blog page is not carried over.
- No contact form backend; contact is a mailto link plus social links.
- No replacement of the GitHub profile README.

## Anti-goals

- Looking like a template: stock gradients, floating blobs, heavy animation.
- Exposing anything private: no links, screenshots, URLs, or data from private
  repos or client systems. Private projects get a description only.
- Claims that cannot be backed up (invented metrics, fake testimonials).

## Constraints

- Hosting stays GitHub Pages at `fjarmdhn.github.io` (currently legacy
  "deploy from branch main /"). The new site needs a build, so Pages is
  switched to GitHub Actions deployment at cut-over, not before.
- Work happens on branch `redesign`. `main` (the live site) is untouched
  until the new version is reviewed and approved.
- Old project pages and screenshots are source material, not deliverables.

## Approaches considered

1. **Static HTML + Tailwind (CDN or CLI).** Smallest, no build framework.
   Rejected: more duplication, no component reuse, no practice for the stack
   Fajar is learning.
2. **React + TypeScript + Vite + Tailwind, static output.** Component reuse,
   typed content, fast build, deploys to Pages via Actions. **Chosen.**
3. **Astro + Tailwind.** Best raw performance for a content site. Rejected:
   one more framework to learn, and no direct payoff for React practice.

Fajar chose approach 2 (Tailwind specified by him; remaining stack is my call).

## Design

**Single page, sections in order:** Hero, Projects, Skills, Experience,
About, Contact. Sticky top navbar with anchor links and a light/dark toggle.
Projects come right after Hero because that is what a recruiter wants to see.

- **Hero:** name, one-line positioning ("Full-Stack Developer — Laravel · React · ERP &
  SaaS systems"), two buttons (View projects, Contact), GitHub and LinkedIn.
- **Projects:** card grid. ERP, CMS, SaaS POS, AFS Manufacture, Bumi Paseban,
  plus a smaller "Earlier work" row (Service AC, Pengaduan, Web Profile) using
  existing compressed screenshots. Each card: title, status badge (live /
  in development / private), 1–2 line problem and role, stack chips.
  Private projects: no link, no screenshot.
- **Skills:** grouped (Backend, Frontend, Tools & DevOps), shown as labelled
  chips, not a logo carousel.
- **Experience:** timeline with role, company, dates, 2–3 impact-style bullets.
- **About:** short, plain-language paragraph; no spelled-out numbers.
- **Contact:** mailto button and social links.

**Look:** one accent colour, neutral greys, a single sans typeface (Inter or
similar), Tailwind design tokens for spacing and colour, `prefers-color-scheme`
default with manual toggle, reduced-motion respected.

**Tech (my calls):** React + TypeScript + Vite + Tailwind. Content in typed data
files (`src/data/*.ts`). Images converted to WebP and resized. Deployed by a
GitHub Actions workflow to Pages. Basic checks: `tsc`, build, and a Lighthouse
pass before cut-over.

## Left to the builder

- Exact accent colour, typeface, and component styling within the direction above.
- Image selection and compression for earlier-work screenshots.
- Wording of project blurbs, using only facts verified from the repos.
- Cut-over steps (Pages source switch) once Fajar approves the preview.

## Open items needing Fajar

- Contact email to publish, and whether to include a CV/PDF download.
- Profile photo (current `Group 40.png` is 645 KB; keep, replace, or drop).
- Whether to name the current employer on the site (current site does).
- Any real outcomes or numbers Fajar is happy to state publicly.
