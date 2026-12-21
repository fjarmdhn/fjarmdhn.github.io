import { projects } from './projects'
import { buildStats, yearsSince } from './stats'

const start = new Date('2024-02-01')

test.each([
  ['2024-12-31', 0],
  ['2025-01-31', 0],
  ['2025-02-01', 1],
  ['2026-12-21', 2],
])('yearsSince(2024-02-01, %s) = %i', (now, expected) => {
  expect(yearsSince(start, new Date(now))).toBe(expected)
})

test('buildStats lists years, featured projects and the approved memory figure', () => {
  const stats = buildStats(new Date('2026-12-21'))
  expect(stats.map((s) => s.value)).toEqual(['2+', String(projects.length), '~30%'])
  expect(stats).toHaveLength(3)
})
