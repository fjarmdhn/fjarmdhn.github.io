import { resolveTheme } from './theme'

test.each([
  ['dark', false, 'dark'],
  ['light', true, 'light'],
  [null, true, 'dark'],
  [null, false, 'light'],
  ['banana', true, 'dark'],
  ['', false, 'light'],
] as const)('resolveTheme(%j, prefersDark=%s) -> %s', (stored, prefersDark, expected) => {
  expect(resolveTheme(stored, prefersDark)).toBe(expected)
})
