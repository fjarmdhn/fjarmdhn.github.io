# Deployment

## Current state

| Item | State |
| --- | --- |
| Live site | The React site from `web/`, deployed by GitHub Actions (Pages source: **GitHub Actions**) |
| Workflow | [`.github/workflows/pages.yml`](../.github/workflows/pages.yml), runs on every push to `main` and on manual dispatch |
| Legacy site | Removed from `main`. Preserved at git tag `legacy-site` |

## How the workflow works

Triggers: push to `main`, or manual run (`workflow_dispatch`).

1. **build**: checkout, Node 22 with npm cache, then in `web/`: `npm ci`, `npm test`, `npm run build`, upload `web/dist` as the Pages artifact.
2. **deploy**: `actions/deploy-pages`, in the `github-pages` environment, after build succeeds.

A failing test or type error stops the deploy. Runs do not overlap (`concurrency: pages`, no cancel mid-deploy).

## Pre-release checklist

Run these on a `npm run build && npm run preview` build (http://localhost:4173) before merging a significant change to `main`.

- [ ] `npm test`, `npm run typecheck`, `npm run build` all pass.
- [ ] Keyboard walk-through: skip link, nav links, theme toggle, buttons, all reachable and visible when focused.
- [ ] Layout check at 375 px wide, in light and in dark mode.
- [ ] Theme: with nothing stored, the OS preference applies. A stored choice overrides it.
- [ ] No private project shows a link or screenshot.
- [ ] CV buttons download the current PDFs and the PDFs match the site copy.
- [ ] Email and social links are correct.
- [ ] Lighthouse (mobile) re-run; record the results in `web/README.md`.
- [ ] The owner has approved the preview.

The first release (2026-12-21) went live without the keyboard and 375 px checks; run them on the next change.

## Release process

Every push to `main` builds and deploys. Use a pull request so tests run on your branch's merge before it goes live.

1. Work on a branch and open a pull request into `main`.
2. Run the pre-release checklist above.
3. Merge only with the owner's approval.
4. Watch the "Deploy to GitHub Pages" run (Actions tab). When it is green, run the smoke checks below.

### History: first cut-over (2026-12-21)

1. `redesign` was merged into `main` (PR #1).
2. Pages source was switched from "Deploy from a branch" to **GitHub Actions**, then the workflow was run manually.
3. Tag `legacy-site` was created on the merge commit, which still contained the old site.
4. The old root files (`index.html`, `css/`, `js/`, `images/`, `blog.html`, `pengaduan.html`, `serviceac.html`, `webprofil.html`) were removed in a follow-up PR. The profile photo source moved to `web/scripts/source/profile.png`.

## Smoke checks after deploy

- Home page loads over HTTPS, no console errors.
- Both CV PDFs download.
- Theme toggle works and persists after a reload.
- `https://fjarmdhn.github.io/robots.txt` responds.
- Old deep links (`/blog.html`, `/serviceac.html`, `/pengaduan.html`, `/webprofil.html`) return 404 now that the legacy pages are gone. If any of them is linked from elsewhere (for example a LinkedIn profile), update that link.

## Rollback

- **Fast:** in the repository, Actions → the last good "Deploy to GitHub Pages" run → Re-run jobs.
- **Source revert:** `git revert` the merge commit on `main`; the workflow redeploys the previous build.
- **Back to the legacy site:** the old files are no longer on `main`. To restore them, check out the tag (`git switch -c legacy-restore legacy-site`), and either set Pages source to "Deploy from a branch" on that branch or copy the files back. The tag is pushed to `origin`.

## Notes

- `vite.config.ts` uses `base: '/'` because this is a user site (`fjarmdhn.github.io`), not a project site.
- Do not commit `web/dist` or `node_modules` (both are git-ignored).
- The CV with a phone number is never deployed. See [CV builder](../web/cv/README.md).
