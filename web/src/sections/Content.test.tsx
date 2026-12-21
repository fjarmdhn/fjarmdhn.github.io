import { render, screen, within } from '@testing-library/react'
import App from '../App'
import { experience } from '../data/experience'
import { profile } from '../data/profile'
import { skillGroups } from '../data/skills'
import { About } from './About'
import { Experience } from './Experience'
import { Skills } from './Skills'

beforeEach(() => {
  window.matchMedia = (() => ({ matches: false, addEventListener() {}, removeEventListener() {} })) as unknown as typeof window.matchMedia
})

test('skills renders each group heading and every skill', () => {
  render(<Skills />)
  for (const g of skillGroups) {
    expect(screen.getByRole('heading', { name: g.name })).toBeInTheDocument()
    for (const s of g.skills) expect(screen.getAllByText(s).length).toBeGreaterThan(0)
  }
})

test('experience lists every role, company, period and bullet in an ordered list', () => {
  render(<Experience />)
  const list = screen.getByRole('list', { name: 'Work history' })
  expect(list.tagName).toBe('OL')
  for (const e of experience) {
    expect(within(list).getByText(e.role)).toBeInTheDocument()
    expect(within(list).getByText(e.company)).toBeInTheDocument()
    expect(within(list).getByText(e.period)).toBeInTheDocument()
    for (const b of e.bullets) expect(within(list).getByText(b)).toBeInTheDocument()
  }
})

test('about shows the profile text and a described photo', () => {
  render(<About />)
  expect(screen.getByText(profile.about)).toBeInTheDocument()
  expect(screen.getByRole('img', { name: 'Portrait of Muhamad Fajar Ramadhan' })).toHaveAttribute('src', '/images/profile.webp')
})

test('App renders the hero first, then the five sections in order', () => {
  const { container } = render(<App />)
  expect(container.querySelector('h1')).toBeInTheDocument()
  const ids = Array.from(container.querySelectorAll('main > section[id]')).map((s) => s.id)
  expect(ids).toEqual(['projects', 'skills', 'experience', 'about', 'contact'])
  const hero = container.querySelector('main > section[aria-label="Introduction"]')
  expect(hero?.nextElementSibling?.id).toBe('projects')
})
