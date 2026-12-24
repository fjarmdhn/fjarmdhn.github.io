import { yearsSince } from './stats'

const start = new Date('2024-02-01')

test.each([
  ['2024-12-31', 0],
  ['2025-01-31', 0],
  ['2025-02-01', 1],
  ['2026-12-21', 2],
])('yearsSince(2024-02-01, %s) = %i', (now, expected) => {
  expect(yearsSince(start, new Date(now))).toBe(expected)
})
