import { act, render, screen } from '@testing-library/react'
import { Hero } from '../sections/Hero'
import { Reveal } from './Reveal'

type Entry = { isIntersecting: boolean; intersectionRatio: number }
let observers: { el: Element; fire: (e: Entry) => void }[] = []

beforeEach(() => {
  observers = []
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      cb: (entries: Entry[]) => void
      constructor(cb: (entries: Entry[]) => void) {
        this.cb = cb
      }
      observe(el: Element) {
        observers.push({ el, fire: (e) => this.cb([e]) })
      }
      disconnect() {}
    },
  )
})
afterEach(() => vi.unstubAllGlobals())

const scroll = (el: Element, ratio: number) =>
  act(() => observers.filter((o) => o.el === el).forEach((o) => o.fire({ isIntersecting: ratio > 0, intersectionRatio: ratio })))

test('hides again after leaving the screen, so it animates on every visit', () => {
  render(<Reveal>content</Reveal>)
  const el = screen.getByText('content')
  expect(el).not.toHaveClass('is-visible')
  scroll(el, 0.5)
  expect(el).toHaveClass('is-visible')
  scroll(el, 0)
  expect(el).not.toHaveClass('is-visible')
  scroll(el, 0.5)
  expect(el).toHaveClass('is-visible')
})

test('stays visible while still partly on screen', () => {
  render(<Reveal>content</Reveal>)
  const el = screen.getByText('content')
  scroll(el, 0.5)
  scroll(el, 0.05)
  expect(el).toHaveClass('is-visible')
})

test('carries the direction it enters from', () => {
  render(<Reveal from="left">content</Reveal>)
  expect(screen.getByText('content')).toHaveAttribute('data-from', 'left')
})

test('the hero replays its entrance after being scrolled away', () => {
  render(<Hero />)
  const hero = screen.getByRole('region', { name: 'Introduction' })
  expect(hero).not.toHaveAttribute('data-away')
  scroll(hero, 0)
  expect(hero).toHaveAttribute('data-away')
  scroll(hero, 0.5)
  expect(hero).not.toHaveAttribute('data-away')
})
