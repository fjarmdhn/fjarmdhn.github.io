# Documentation

Documentation for the `fjarmdhn.github.io` portfolio. The new site lives in [`web/`](../web) on the `redesign` branch. The old static site is still at the repository root until cut-over.

## Start here

| Document | Read it when you want to |
| --- | --- |
| [Architecture](architecture.md) | Understand how the app is built: stack, folders, data flow, theming, testing, quality gates |
| [Development](development.md) | Run, test and build the site locally, and re-generate images |
| [Content guide](content-guide.md) | Change text, projects, skills or experience, and follow the privacy rules |
| [Deployment](deployment.md) | Ship to GitHub Pages: cut-over checklist, workflow, rollback |
| [CV builder](../web/cv/README.md) | Generate the CV as PDF and Word (ID and EN) |

## Design records

These are the decision records the redesign was built from. They are history, not a user manual. If a record and the documents above disagree, the documents above describe the current state.

| Record | Purpose |
| --- | --- |
| [Design spec](superpowers/specs/2026-12-21-portfolio-redesign-design.md) | Intent, goals, non-goals, constraints, approaches considered and the choice made |
| [Implementation plan](superpowers/plans/2026-12-21-portfolio-redesign.md) | Task-by-task build plan with review focus |

Known drift since the records were written: the hero line is now "Full-Stack Developer — Laravel · React · ERP & SaaS systems", Bumi Paseban moved from featured projects to earlier work, `archived` was added as a project status, and the CV download buttons exist.

## Conventions

- **Language:** documentation and site copy are in English. The CV also exists in Indonesian.
- **Single source of truth:** site copy lives in `web/src/data/`, CV copy in `web/cv/content.mjs`. Do not duplicate text elsewhere.
- **Privacy first:** private work never gets a link, screenshot or client detail. See the [content guide](content-guide.md#privacy-rules).
- **No invented claims:** no made-up metrics, testimonials or outcomes.
- **No pushes without approval:** nothing is pushed or merged to `main` until the owner approves.
