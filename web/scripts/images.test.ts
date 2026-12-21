// @vitest-environment node
import { existsSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { earlierWork, projects } from '../src/data/projects'

const pub = join(__dirname, '..', 'public')
const required = ['profile', 'serviceac', 'pengaduan', 'webprofil']

test.each(required)('/images/%s.webp exists and is under 200 KB', (name) => {
  const file = join(pub, 'images', `${name}.webp`)
  expect(existsSync(file), file).toBe(true)
  expect(statSync(file).size).toBeLessThan(200 * 1024)
})

test('every project image path exists on disk', () => {
  for (const p of [...projects, ...earlierWork]) {
    if (p.image) expect(existsSync(join(pub, p.image)), p.image).toBe(true)
  }
})
