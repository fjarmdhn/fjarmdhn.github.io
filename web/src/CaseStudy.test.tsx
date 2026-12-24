import { act, render, screen } from '@testing-library/react'
import App from './App'
import { caseStudies } from './data/caseStudies'

const goTo = (hash: string) =>
  act(() => {
    window.location.hash = hash
    window.dispatchEvent(new HashChangeEvent('hashchange'))
  })

afterEach(() => {
  window.location.hash = ''
})

test('only the SaaS POS card links to a case study', () => {
  render(<App />)
  const links = screen.getAllByRole('link', { name: /Read case study/ })
  expect(links.map((a) => a.getAttribute('href'))).toEqual(['#/projects/saas-pos'])
})

test('the SaaS POS address shows that page, and leaving it restores the home page', () => {
  render(<App />)
  goTo('#/projects/saas-pos')
  expect(screen.getByRole('heading', { level: 1, name: 'SaaS POS' })).toBeInTheDocument()
  for (const name of ['The problem', 'My role', 'How a sale flows', 'What is built', 'Technical decisions', 'Problems I solved', 'Status']) {
    expect(screen.getByRole('heading', { level: 2, name })).toBeInTheDocument()
  }
  expect(screen.getByRole('list', { name: 'Business flow' })).toBeInTheDocument()
  expect(screen.queryByRole('region', { name: 'Introduction' })).toBeNull()
  expect(screen.getByRole('link', { name: /Back to projects/ })).toHaveAttribute('href', '#projects')
  goTo('#projects')
  expect(screen.getByRole('region', { name: 'Introduction' })).toBeInTheDocument()
})

test('an unknown case study falls back to the home page', () => {
  render(<App />)
  goTo('#/projects/nope')
  expect(screen.getByRole('region', { name: 'Introduction' })).toBeInTheDocument()
})

test('case studies never publish internal counts', () => {
  // No three-digit figures and no commit talk.
  expect(JSON.stringify(caseStudies)).not.toMatch(/\b\d{3}\b|commit/i)
})
