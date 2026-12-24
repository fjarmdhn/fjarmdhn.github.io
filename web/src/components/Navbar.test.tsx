import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Navbar } from './Navbar'

function mockMatchMedia(prefersDark: boolean) {
  window.matchMedia = ((query: string) => ({
    matches: query.includes('dark') ? prefersDark : false,
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
  })) as unknown as typeof window.matchMedia
}

beforeEach(() => {
  localStorage.clear()
  document.documentElement.classList.remove('dark')
  mockMatchMedia(false)
})

test('renders the five section links', () => {
  render(<Navbar />)
  const nav = screen.getByRole('navigation', { name: 'Primary' })
  const hrefs = Array.from(nav.querySelectorAll('a')).map((a) => a.getAttribute('href'))
  expect(hrefs).toEqual(['#projects', '#skills', '#experience', '#about', '#contact'])
})

test('the skip link is the first tab stop and targets #main', async () => {
  render(<Navbar />)
  await userEvent.tab()
  const skip = screen.getByRole('link', { name: 'Skip to content' })
  expect(skip).toHaveFocus()
  expect(skip).toHaveAttribute('href', '#main')
})

test('toggle flips aria-pressed, the dark class, and stores the choice', async () => {
  render(<Navbar />)
  const toggle = screen.getByRole('button', { name: 'Dark mode' })
  expect(toggle).toHaveAttribute('aria-pressed', 'false')
  await userEvent.click(toggle)
  expect(toggle).toHaveAttribute('aria-pressed', 'true')
  expect(document.documentElement).toHaveClass('dark')
  expect(localStorage.getItem('theme')).toBe('dark')
  await userEvent.click(toggle)
  expect(toggle).toHaveAttribute('aria-pressed', 'false')
  expect(document.documentElement).not.toHaveClass('dark')
  expect(localStorage.getItem('theme')).toBe('light')
})

test('starts dark when the OS prefers dark and nothing is stored', () => {
  mockMatchMedia(true)
  render(<Navbar />)
  expect(screen.getByRole('button', { name: 'Dark mode' })).toHaveAttribute('aria-pressed', 'true')
  expect(document.documentElement).toHaveClass('dark')
})

test('a stored choice overrides the OS preference, and junk falls back to it', () => {
  mockMatchMedia(true)
  localStorage.setItem('theme', 'light')
  const { unmount } = render(<Navbar />)
  expect(screen.getByRole('button', { name: 'Dark mode' })).toHaveAttribute('aria-pressed', 'false')
  unmount()
  localStorage.setItem('theme', '{"oops":1}')
  render(<Navbar />)
  expect(screen.getByRole('button', { name: 'Dark mode' })).toHaveAttribute('aria-pressed', 'true')
})

test('the brand logo links to the top', () => {
  render(<Navbar />)
  const brand = screen.getByRole('link', { name: 'Fajar, back to top' })
  expect(brand).toHaveAttribute('href', '#main')
  expect(brand.querySelector('svg')).not.toBeNull()
})

test('the menu button opens and closes the menu', async () => {
  render(<Navbar />)
  const button = screen.getByRole('button', { name: 'Menu' })
  expect(button).toHaveAttribute('aria-expanded', 'false')
  expect(button).toHaveAttribute('aria-controls', screen.getByRole('navigation', { name: 'Primary' }).id)
  await userEvent.click(button)
  expect(button).toHaveAttribute('aria-expanded', 'true')
  await userEvent.click(button)
  expect(button).toHaveAttribute('aria-expanded', 'false')
})

test('choosing a link closes the menu', async () => {
  render(<Navbar />)
  const button = screen.getByRole('button', { name: 'Menu' })
  await userEvent.click(button)
  await userEvent.click(screen.getByRole('link', { name: 'Skills' }))
  expect(button).toHaveAttribute('aria-expanded', 'false')
})

test('Escape closes the menu and returns focus to the button', async () => {
  render(<Navbar />)
  const button = screen.getByRole('button', { name: 'Menu' })
  await userEvent.click(button)
  await userEvent.tab()
  await userEvent.keyboard('{Escape}')
  expect(button).toHaveAttribute('aria-expanded', 'false')
  expect(button).toHaveFocus()
})
