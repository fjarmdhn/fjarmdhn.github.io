import { useEffect, useRef, useState } from 'react'
import { Logo } from './Logo'
import { ThemeToggle } from './ThemeToggle'

const links = [
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

export function Navbar() {
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      menuButton.current?.focus()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    for (const l of links) {
      const el = document.getElementById(l.href.slice(1))
      if (el) io.observe(el)
    }
    return () => io.disconnect()
  }, [])

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/85 backdrop-blur dark:border-neutral-800 dark:bg-neutral-950/85">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:rounded-md focus:bg-accent focus:px-3 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 sm:gap-6">
        <a
          href="#main"
          aria-label="Fajar, back to top"
          onClick={() => setOpen(false)}
          className="group mr-auto text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent dark:text-white dark:focus-visible:outline-accent-dark"
        >
          <Logo className="h-9 w-auto transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 group-active:scale-90" />
        </a>
        <div className="sm:order-3">
          <ThemeToggle />
        </div>
        <button
          ref={menuButton}
          type="button"
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen((o) => !o)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-neutral-300 text-neutral-700 hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:hidden dark:border-neutral-700 dark:text-neutral-200 dark:focus-visible:outline-accent-dark"
        >
          <span aria-hidden="true">{open ? '✕' : '☰'}</span>
        </button>
        <nav
          id="primary-nav"
          aria-label="Primary"
          className={`${open ? 'menu-in flex' : 'hidden'} absolute inset-x-0 top-full flex-col gap-1 border-b border-neutral-200 bg-white px-4 py-3 text-sm font-medium sm:static sm:order-2 sm:flex sm:flex-row sm:gap-6 sm:border-0 sm:bg-transparent sm:p-0 dark:border-neutral-800 dark:bg-neutral-950 sm:dark:bg-transparent`}
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              aria-current={active === l.href.slice(1) ? 'location' : undefined}
              className="relative aria-[current]:text-accent aria-[current]:after:scale-x-100 dark:aria-[current]:text-accent-dark whitespace-nowrap self-start py-2 sm:py-1 text-neutral-600 transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-accent after:transition-transform after:duration-300 hover:text-accent hover:after:scale-x-100 dark:after:bg-accent-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent dark:text-neutral-300 dark:hover:text-accent-dark dark:focus-visible:outline-accent-dark"
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
