import { useRef, type CSSProperties } from 'react'
import { Chip } from '../components/Chip'
import { CountUp } from '../components/CountUp'
import { ExternalLink } from '../components/ExternalLink'
import { Reveal } from '../components/Reveal'
import { useInView } from '../components/useInView'
import { coreStack } from '../data/skills'
import { buildStats } from '../data/stats'
import { profile } from '../data/profile'

const primary =
  'group active:scale-95 inline-flex items-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:bg-accent-dark dark:text-neutral-950 dark:focus-visible:outline-accent-dark'
const secondary =
  'group active:scale-95 inline-flex items-center rounded-full border border-neutral-300 bg-white px-6 py-3 text-sm font-semibold transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:border-neutral-700 dark:bg-neutral-900 dark:focus-visible:outline-accent-dark'

const d = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

export function Hero() {
  const [heroRef, , away] = useInView<HTMLElement>(0.05)
  const tilt = useRef<HTMLDivElement>(null)
  const onTilt = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = tilt.current
    if (!el || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    const r = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 8}deg) scale(1.02)`
  }
  const resetTilt = () => {
    if (tilt.current) tilt.current.style.transform = ''
  }
  const [first, ...rest] = profile.name.split(' ')
  const last = rest.pop()
  const stats = buildStats()

  return (
    <section ref={heroRef} data-away={away || undefined} aria-label="Introduction" className="relative mx-auto max-w-6xl px-4 pt-12 sm:pt-20">
      <div
        aria-hidden="true"
        className="glow pointer-events-none absolute -right-10 -top-10 -z-10 h-[34rem] w-[34rem] max-w-full"
      />
      <div className="grid items-center gap-10 md:grid-cols-[1.25fr_1fr]">
        <div>
          <p style={d(0)} className="hero-in mb-6 inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-xs font-medium text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300">
            <span aria-hidden="true" className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Open to full-stack roles
          </p>
          <p style={d(100)} className="hero-in text-sm font-medium uppercase tracking-[0.25em] text-neutral-500 dark:text-neutral-400">Hello, I'm</p>
          <h1 style={d(200)} className="hero-in mt-3 text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-7xl">
            {[first, ...rest].join(' ')} <span className="shimmer">{last}</span>
          </h1>
          <p style={d(350)} className="hero-in mt-6 max-w-lg text-lg text-neutral-600 dark:text-neutral-400">{profile.tagline}</p>
          <div style={d(500)} className="hero-in mt-8 flex flex-wrap gap-3">
            <a href="#projects" className={primary}>
              View projects
              <span aria-hidden="true" className="ml-2 transition-transform group-hover:translate-x-1">→</span>
            </a>
            <a href={profile.cv.en} download className={secondary}>
              Download CV
              <span aria-hidden="true" className="ml-2 transition-transform group-hover:translate-y-0.5">↓</span>
            </a>
            <a href="#contact" className={secondary}>
              Contact
            </a>
          </div>
          <p style={d(650)} className="hero-in mt-6 flex gap-5 text-sm font-medium text-neutral-600 dark:text-neutral-400">
            <ExternalLink href={profile.github}>GitHub</ExternalLink>
            <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>
            <a
              href={profile.cv.id}
              download
              className="underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent dark:focus-visible:outline-accent-dark"
            >
              CV (Bahasa Indonesia)
            </a>
          </p>
        </div>
        <div onMouseMove={onTilt} onMouseLeave={resetTilt} className="hero-photo relative mx-auto w-64 sm:w-80 md:w-full md:max-w-sm">
          <div aria-hidden="true" className="ring-pulse absolute -inset-5 rounded-full border border-accent/20 dark:border-accent-dark/25" />
          <div aria-hidden="true" className="ring-pulse-slow absolute -inset-10 rounded-full border border-accent/10 dark:border-accent-dark/10" />
          <div ref={tilt} className="relative transition-transform duration-200 ease-out will-change-transform">
          <img
            src="/images/profile.webp"
            alt={`Portrait of ${profile.name}`}
            width={800}
            height={787}
            fetchPriority="high"
            className="relative w-full"
          />
          </div>
        </div>
      </div>

      <Reveal className="mt-16 rounded-2xl border border-neutral-200 bg-white p-2 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
        <ul aria-label="Key facts" className="grid divide-neutral-200 sm:grid-cols-2 sm:divide-x dark:divide-neutral-800">
          {stats.map((s) => (
            <li key={s.label} className="group rounded-xl px-6 py-5 transition-colors hover:bg-neutral-50 dark:hover:bg-neutral-800/60">
              <p className="text-3xl font-bold tracking-tight transition-colors group-hover:text-accent dark:group-hover:text-accent-dark">
                <CountUp value={s.value} />
              </p>
              <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">{s.label}</p>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap items-center gap-3 border-t border-neutral-200 px-6 py-4 dark:border-neutral-800">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400">Core stack</span>
          <ul aria-label="Core stack" className="flex flex-wrap gap-2">
            {coreStack.map((s) => (
              <li key={s}>
                <Chip>{s}</Chip>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  )
}
