import { render, screen } from '@testing-library/react'
import { earlierWork, projects } from '../data/projects'
import type { Project, ProjectStatus } from '../data/types'
import { ProjectCard } from './ProjectCard'
import { Projects } from './Projects'

const base: Project = {
  id: 'x',
  title: 'Demo',
  status: 'live',
  summary: 'A demo.',
  role: 'Dev',
  stack: ['Laravel'],
}

test('a private project never renders a link or an image, even if url/image are set', () => {
  const { container } = render(
    <ProjectCard project={{ ...base, status: 'private', url: 'https://example.com', image: '/images/x.webp' }} />,
  )
  expect(container.querySelector('a')).toBeNull()
  expect(container.querySelector('img')).toBeNull()
})

test('a public project with a url renders a safe "View project" link', () => {
  render(<ProjectCard project={{ ...base, url: 'https://example.com' }} />)
  const link = screen.getByRole('link', { name: /View project/ })
  expect(link).toHaveAttribute('href', 'https://example.com')
  expect(link.getAttribute('rel')).toContain('noopener')
})

test('a project without a url renders no link', () => {
  const { container } = render(<ProjectCard project={base} />)
  expect(container.querySelector('a')).toBeNull()
})

test('a project with an image renders a lazy, described screenshot', () => {
  render(<ProjectCard project={{ ...base, image: '/images/x.webp' }} />)
  const img = screen.getByRole('img', { name: 'Demo screenshot' })
  expect(img).toHaveAttribute('loading', 'lazy')
})

test('an empty stack renders no chip list', () => {
  render(<ProjectCard project={{ ...base, stack: [] }} />)
  expect(screen.queryByRole('list')).toBeNull()
})

test.each<[ProjectStatus, string]>([
  ['live', 'Live'],
  ['in-development', 'In development'],
  ['private', 'Private'],
  ['archived', 'Archived'],
])('status %s shows the badge "%s"', (status, label) => {
  render(<ProjectCard project={{ ...base, status }} />)
  expect(screen.getByText(label)).toBeInTheDocument()
})

test('Projects lists every featured and earlier project and the "Earlier work" heading', () => {
  render(<Projects />)
  for (const p of [...projects, ...earlierWork]) {
    expect(screen.getByRole('heading', { name: p.title })).toBeInTheDocument()
  }
  expect(screen.getByRole('heading', { name: 'Earlier work' })).toBeInTheDocument()
})

test('a card without a screenshot shows a numbered panel; a card with one does not', () => {
  const { container, rerender } = render(<ProjectCard project={base} index={0} />)
  expect(container.querySelector('[data-testid="project-panel"]')).toHaveTextContent('01')
  rerender(<ProjectCard project={{ ...base, image: '/images/x.webp' }} index={0} />)
  expect(container.querySelector('[data-testid="project-panel"]')).toBeNull()
})

test('the numbered panel is hidden from assistive tech', () => {
  const { container } = render(<ProjectCard project={base} index={2} />)
  const panel = container.querySelector('[data-testid="project-panel"]')
  expect(panel).toHaveTextContent('03')
  expect(panel).toHaveAttribute('aria-hidden', 'true')
})
