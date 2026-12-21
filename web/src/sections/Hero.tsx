import { Chip } from '../components/Chip'
import { ExternalLink } from '../components/ExternalLink'
import { coreStack } from '../data/skills'
import { buildStats } from '../data/stats'
import { profile } from '../data/profile'

const primary =
  'inline-flex items-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:bg-accent-dark dark:text-neutral-950 dark:focus-visible:outline-accent-dark'
const secondary =
  'inline-flex items-center rounded-full border border-neutral-300 bg-white px-6 py-3 text-sm font-semibold transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:border-neutral-700 dark:bg-neutral-900 dark:focus-visible:outline-accent-dark'

export function Hero() {
  const [first, ...rest] = profile.name.split(' ')
  const last = rest.pop()
  const stats = buildStats()

  return (
    <section aria-label="Introduction" className="mx-auto max-w-6xl px-4 pt-12 sm:pt-20">
      <div className="grid items-center gap-10 md:grid-cols-[1.25fr_1fr]">
        <div>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-xs font-medium text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-500" />
            Open to full-stack roles
          </p>
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-neutral-500 dark:text-neutral-400">Hello, I'm</p>
          <h1 className="mt-3 text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-7xl">
            {[first, ...rest].join(' ')} <span className="text-accent dark:text-accent-dark">{last}</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg text-neutral-600 dark:text-neutral-400">{profile.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className={primary}>
              View projects
            </a>
            <a href={profile.cv.en} download className={secondary}>
              Download CV
            </a>
            <a href="#contact" className={secondary}>
              Contact
            </a>
          </div>
          <p className="mt-6 flex gap-5 text-sm font-medium text-neutral-600 dark:text-neutral-400">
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
        <div className="relative mx-auto w-64 sm:w-80 md:w-full md:max-w-sm">
          <div aria-hidden="true" className="absolute -inset-5 rounded-full border border-accent/20 dark:border-accent-dark/25" />
          <div aria-hidden="true" className="absolute -inset-10 rounded-full border border-accent/10 dark:border-accent-dark/10" />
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

      <div className="mt-16 rounded-2xl border border-neutral-200 bg-white p-2 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
        <ul aria-label="Key facts" className="grid divide-neutral-200 sm:grid-cols-3 sm:divide-x dark:divide-neutral-800">
          {stats.map((s) => (
            <li key={s.label} className="px-6 py-5">
              <p className="text-3xl font-bold tracking-tight">{s.value}</p>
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
      </div>
    </section>
  )
}
