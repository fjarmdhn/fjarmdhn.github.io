# Deployment

## Current state

| Item | State |
| --- | --- |
| Live site | Legacy static site, GitHub Pages "Deploy from a branch" (`main`, `/`) |
| New site | `web/` on branch `redesign`, not live |
| Workflow | [`.github/workflows/pages.yml`](../.github/workflows/pages.yml) exists but is inert until the Pages source is switched |

## How the workflow works

Triggers: push to `main`, or manual run (`workflow_dispatch`).

1. **build**: checkout, Node 22 with npm cache, then in `web/`: `npm ci`, `npm test`, `npm run build`, upload `web/dist` as the Pages artifact.
2. **deploy**: `actions/deploy-pages`, in the `github-pages` environment, after build succeeds.

A failing test or type error stops the deploy. Runs do not overlap (`concurrency: pages`, no cancel mid-deploy).

## Pre-cut-over checklist

Do these on a `npm run build && npm run preview` build (http://localhost:4173).

- [ ] `npm test`, `npm run typecheck`, `npm run build` all pass.
- [ ] Keyboard walk-through: skip link, nav links, theme toggle, buttons, all reachable and visible when focused.
- [ ] Layout check at 375 px wide, in light and in dark mode.
- [ ] Theme: with nothing stored, the OS preference applies. A stored choice overrides it.
- [ ] No private project shows a link or screenshot.
- [ ] CV buttons download the current PDFs and the PDFs match the site copy.
- [ ] Email and social links are correct.
- [ ] Lighthouse (mobile) re-run; record the results in `web/README.md`.
- [ ] The owner has approved the preview.

## Cut-over (needs the owner's approval)

1. Merge `redesign` into `main`.
2. Remove the old root site: `index.html`, `css/`, `js/`, `images/`, `blog.html`, `pengaduan.html`, `serviceac.html`, `webprofil.html`. First check that `npm run images` no longer needs `images/Group 40.png`. The generated `web/public/images/profile.webp` is already committed.
3. In the repository: Settings → Pages → Source → **GitHub Actions**.
4. Watch the "Deploy to GitHub Pages" run. When it is green, open `https://fjarmdhn.github.io` and repeat the smoke checks below.

Order matters: if Pages is switched to Actions before the merge, `main` has no deploy workflow to run. If the legacy files are deleted before the merge, the old site breaks.

## Smoke checks after deploy

- Home page loads over HTTPS, no console errors.
- Both CV PDFs download.
- Theme toggle works and persists after a reload.
- `https://fjarmdhn.github.io/robots.txt` responds.
- Old deep links (`/blog.html`, `/serviceac.html`, `/pengaduan.html`, `/webprofil.html`) will return 404 after the old pages are removed. Decide whether to add redirects if any of them are linked from elsewhere (for example a LinkedIn profile).

## Rollback

- **Fast:** in the repository, Actions → the last good "Deploy to GitHub Pages" run → Re-run jobs.
- **Source revert:** `git revert` the merge commit on `main`; the workflow redeploys the previous build.
- **Back to the legacy site:** Settings → Pages → Source → "Deploy from a branch", `main` `/`. This only works while the legacy files are still in `main`, so keep a tag (for example `legacy-site`) on the last commit that has them before deleting them.

## Notes

- `vite.config.ts` uses `base: '/'` because this is a user site (`fjarmdhn.github.io`), not a project site.
- Do not commit `web/dist` or `node_modules` (both are git-ignored).
- The CV with a phone number is never deployed. See [CV builder](../web/cv/README.md).
