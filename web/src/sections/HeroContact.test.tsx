import { render, screen } from '@testing-library/react'
import { profile } from '../data/profile'
import { projects } from '../data/projects'
import { coreStack } from '../data/skills'
import { Contact } from './Contact'
import { Hero } from './Hero'

test('hero shows the name as the only h1, the tagline, and both buttons', () => {
  render(<Hero />)
  expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(profile.name)
  expect(screen.getByText('Full-Stack Developer — Laravel · React · ERP & SaaS systems')).toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'View projects' })).toHaveAttribute('href', '#projects')
  expect(screen.getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '#contact')
})

test('hero offers the CV in English and Indonesian as PDF downloads', () => {
  render(<Hero />)
  const en = screen.getByRole('link', { name: 'Download CV' })
  expect(en).toHaveAttribute('href', '/cv/CV-Muhamad-Fajar-Ramadhan-EN.pdf')
  expect(en).toHaveAttribute('download')
  const id = screen.getByRole('link', { name: 'CV (Bahasa Indonesia)' })
  expect(id).toHaveAttribute('href', '/cv/CV-Muhamad-Fajar-Ramadhan-ID.pdf')
  expect(id).toHaveAttribute('download')
})

test('hero shows the portrait, the fact strip and the core stack', () => {
  render(<Hero />)
  expect(screen.getByRole('img', { name: `Portrait of ${profile.name}` })).toHaveAttribute('src', '/images/profile.webp')
  const facts = screen.getByRole('list', { name: 'Key facts' })
  expect(facts).toHaveTextContent(`${projects.length}`)
  expect(facts).toHaveTextContent('~30%')
  const stack = screen.getByRole('list', { name: 'Core stack' })
  for (const s of coreStack) expect(stack).toHaveTextContent(s)
})

test('external links open safely', () => {
  render(
    <>
      <Hero />
      <Contact />
    </>,
  )
  const external = screen.getAllByRole('link').filter((a) => a.getAttribute('href')?.startsWith('https://'))
  expect(external.length).toBeGreaterThanOrEqual(4)
  for (const a of external) {
    expect(a).toHaveAttribute('target', '_blank')
    expect(a.getAttribute('rel')).toContain('noopener')
  }
})

test('contact offers a mailto link and no form', () => {
  const { container } = render(<Contact />)
  expect(screen.getByRole('link', { name: /email/i })).toHaveAttribute('href', `mailto:${profile.email}`)
  expect(container.querySelector('form')).toBeNull()
})
