import { experience } from './experience'
import { profile } from './profile'
import { earlierWork, projects } from './projects'
import { coreStack, skillGroups } from './skills'

const all = [...projects, ...earlierWork]

test('every private project has no url and no image', () => {
  const privates = all.filter((p) => p.status === 'private')
  expect(privates.length).toBeGreaterThan(0)
  for (const p of privates) {
    expect(p.url, p.title).toBeUndefined()
    expect(p.image, p.title).toBeUndefined()
  }
})

test('featured projects lead with SaaS POS, then ERP, CMS, AFS Manufacture', () => {
  expect(projects.map((p) => p.title)).toEqual(['SaaS POS', 'ERP', 'CMS', 'AFS Manufacture'])
})

test('earlier work lists the older builds and the UI/UX designs', () => {
  expect(earlierWork.map((p) => p.title)).toEqual(['Service AC', 'Pengaduan', 'UI/UX Design', 'Bumi Paseban'])
})

test('project ids are unique', () => {
  const ids = all.map((p) => p.id)
  expect(new Set(ids).size).toBe(ids.length)
})

test('urls are https and image paths are /images/*.webp', () => {
  for (const p of all) {
    if (p.url) expect(p.url, p.title).toMatch(/^https:\/\//)
    if (p.image) expect(p.image, p.title).toMatch(/^\/images\/.+\.webp$/)
  }
})

test('about text spells out no numbers', () => {
  expect(profile.about).not.toMatch(/\b(one|two|three|four|five|six|seven|eight|nine|ten|twenty|thirty|hundred|thousand)\b/i)
})

test('tagline matches the spec', () => {
  expect(profile.tagline).toBe('Full-Stack Developer — Laravel · React · ERP & SaaS systems')
})

test('skill groups are Backend, Frontend, Tools & DevOps and none is empty', () => {
  expect(skillGroups.map((g) => g.name)).toEqual(['Backend', 'Frontend', 'Tools & DevOps'])
  for (const g of skillGroups) expect(g.skills.length, g.name).toBeGreaterThan(0)
})

test('experience lists two roles, newest first, each with bullets', () => {
  expect(experience.map((e) => e.role)).toEqual(['Back End Developer', 'Freelance Full Stack Developer'])
  for (const e of experience) expect(e.bullets.length, e.role).toBeGreaterThanOrEqual(2)
})

test('core stack items all appear in a skill group', () => {
  const known = skillGroups.flatMap((g) => g.skills)
  expect(coreStack.length).toBeGreaterThan(0)
  for (const s of coreStack) expect(known, s).toContain(s)
})

test('earlier work uses numbered panels, not old screenshots', () => {
  for (const p of earlierWork) expect(p.image, p.title).toBeUndefined()
})

test('freelance role starts in June 2023 and is ongoing', () => {
  const freelance = experience.find((e) => e.role === 'Freelance Full Stack Developer')
  expect(freelance?.period).toBe('Jun 2023 – Present')
})

test('Bumi Paseban is described as a hotel and resort website', () => {
  const bp = earlierWork.find((p) => p.id === 'bumi-paseban')
  expect(bp?.summary).toMatch(/hotel/i)
})

test('the UI/UX design work is one card linking to the Dribbble profile', () => {
  const designs = earlierWork.filter((p) => p.stack.includes('Figma'))
  expect(designs).toHaveLength(1)
  expect(designs[0].url).toBe('https://dribbble.com/fjarmdhn')
})

test('PostgreSQL is listed as a skill and on the SaaS POS card', () => {
  expect(skillGroups.find((g) => g.name === 'Backend')?.skills).toContain('PostgreSQL')
  expect(projects.find((p) => p.id === 'saas-pos')?.stack).toContain('PostgreSQL')
})

test('AFS Manufacture lists the confirmed stack', () => {
  const afs = projects.find((p) => p.id === 'afs-manufacture')
  expect(afs?.stack).toEqual(['Laravel', 'React', 'TypeScript', 'Tailwind CSS'])
})

test('the hotel and resort website is marked as freelance work', () => {
  expect(earlierWork.find((p) => p.id === 'bumi-paseban')?.role).toMatch(/freelance/i)
})

test('only SaaS POS shows a screenshot, and company work stays private', () => {
  expect(projects[0]).toMatchObject({ status: 'in-development', image: '/images/saas-pos-cashier.webp' })
  expect(projects.filter((p) => p.image).map((p) => p.id)).toEqual(['saas-pos'])
  for (const id of ['erp', 'cms']) expect(projects.find((p) => p.id === id)?.status).toBe('private')
})
