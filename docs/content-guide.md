# Content guide

All site copy lives in `web/src/data/`. Sections only render it. After a change, run `npm test` in `web/`: the data tests enforce most rules below.

## Where things live

| To change | Edit |
| --- | --- |
| Name, tagline, email, social links, CV links, about text | [`profile.ts`](../web/src/data/profile.ts) |
| Featured projects and earlier work | [`projects.ts`](../web/src/data/projects.ts) |
| Skill groups and the core stack | [`skills.ts`](../web/src/data/skills.ts) |
| Jobs and bullets | [`experience.ts`](../web/src/data/experience.ts) |
| Hero numbers | [`stats.ts`](../web/src/data/stats.ts) |
| CV (PDF and Word) | [`web/cv/content.mjs`](../web/cv/content.mjs) |

## Privacy rules

These come from the design spec and are enforced where possible.

1. A project with `status: 'private'` **must not** have a `url` or an `image`. A test fails otherwise.
2. Do not name customers or reproduce data, screenshots, URLs or figures from internal reports or private repositories.
3. Describe private work by problem, role and stack only.
4. Do not invent metrics, testimonials, awards or outcomes. Publish a number only when the owner has confirmed it is public.

## Add a project

Add an object to `projects` (featured) or `earlierWork` in `projects.ts`:

```ts
{
  id: 'my-project',            // unique, kebab-case
  title: 'My Project',
  status: 'private',           // 'live' | 'in-development' | 'private' | 'archived'
  summary: 'One or two sentences: the problem and what the system does.',
  role: 'What you personally did.',
  stack: ['Laravel', 'React'],
  // url: 'https://...',       // https only; never on a private project
  // image: '/images/x.webp',  // WebP in public/images; never on a private project
}
```

Rules:

- `id` values are unique across featured and earlier work.
- `url` must start with `https://`. `image` must match `/images/<name>.webp`.
- Featured order and the earlier-work list are asserted in `data.test.ts`. When you add, remove or reorder a project, update that test on purpose.
- Keep summaries to one or two lines. A card with an empty `stack` or no `url` still renders cleanly.

## Update experience

- Newest role first.
- Use outcome-oriented bullets with verifiable facts.
- If you change the "up to ~30%" memory claim, change the matching string in `stats.ts` and in `web/cv/content.mjs` so the site and CV agree.

## Update skills

Keep the three groups: **Backend**, **Frontend**, **Tools & DevOps**. Add only what you can discuss in an interview. `coreStack` is the short list used in summary areas.

## Writing style

- Plain, direct English. Active voice.
- Write numerals as digits. The about text must not spell out numbers (a test checks this).
- Do not use filler such as "passionate" or "cutting-edge".
- Keep the hero line in sync with the CV title: "Full-Stack Developer".

## Contact details and the CV

- The site publishes the alias address `mfajarramadhan211+portfolio@gmail.com`. No phone number is published.
- The CV for job applications uses the real address and a phone number. It is built outside the repository. See the [CV builder](../web/cv/README.md).
- CV download buttons point to `/cv/CV-Muhamad-Fajar-Ramadhan-EN.pdf` and `-ID.pdf`. Rebuild with `npm run cv` after changing CV content, and commit the PDFs.

## Keep these in sync

| If you change | Also check |
| --- | --- |
| Role, dates or bullets in `experience.ts` | `web/cv/content.mjs` (both languages) |
| Project summaries | The portfolio section in `web/cv/content.mjs` |
| Skills | The skills block in `web/cv/content.mjs` |
| The memory-saving figure | `stats.ts`, the experience bullet and the CV |
