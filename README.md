# fjarmdhn.github.io

Personal portfolio of **Muhamad Fajar Ramadhan**, a full-stack developer from Bogor, Indonesia, working mostly on the back end with Laravel and React.

Live site: https://fjarmdhn.github.io

## Status

| Branch | Contents | State |
| --- | --- | --- |
| `main` | New React site in [`web/`](web), CV builders, documentation | Live |

The previous static site (HTML, Bootstrap) was removed and is preserved at git tag `legacy-site`. Release steps are in [docs/deployment.md](docs/deployment.md).

## The new site

A single-page, fast, accessible portfolio with light and dark themes.

- **Stack:** React 19, TypeScript, Vite, Tailwind CSS v4, Vitest
- **Content:** typed data files in `web/src/data/`, no CMS or backend
- **Hosting:** GitHub Pages through GitHub Actions
- **Extras:** CV builder producing PDF and Word, in Indonesian and English

## Quick start

```bash
cd web
npm install
npm run dev
```

Other commands (`test`, `build`, `preview`, `images`, `cv`, `cv:docx`) are listed in [docs/development.md](docs/development.md).

## Repository map

```
web/          New site and CV builders (active work)
docs/         Documentation and design records
.github/      GitHub Pages deployment workflow
```

## Documentation

| Document | Topic |
| --- | --- |
| [docs/README.md](docs/README.md) | Index and conventions |
| [docs/architecture.md](docs/architecture.md) | Stack, structure, data model, theming, tests |
| [docs/development.md](docs/development.md) | Local setup, commands, images, troubleshooting |
| [docs/content-guide.md](docs/content-guide.md) | Editing content and the privacy rules |
| [docs/deployment.md](docs/deployment.md) | Release checklist, workflow, rollback |
| [web/cv/README.md](web/cv/README.md) | CV builder (PDF and Word) |

## Contact

- GitHub: [github.com/fjarmdhn](https://github.com/fjarmdhn)
- LinkedIn: [linkedin.com/in/fjarmdhn](https://www.linkedin.com/in/fjarmdhn/)
- Email: mfajarramadhan211+portfolio@gmail.com
