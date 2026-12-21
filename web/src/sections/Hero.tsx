import { ExternalLink } from '../components/ExternalLink'
import { profile } from '../data/profile'

const primary =
  'rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:bg-accent-dark dark:text-neutral-950 dark:focus-visible:outline-accent-dark'
const secondary =
  'rounded-md border border-neutral-300 px-5 py-2.5 text-sm font-semibold hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:border-neutral-700 dark:hover:bg-neutral-800 dark:focus-visible:outline-accent-dark'

export function Hero() {
  return (
    <section aria-label="Introduction" className="mx-auto max-w-5xl px-4 pb-8 pt-20 sm:pt-28">
      <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">{profile.name}</h1>
      <p className="mt-4 max-w-2xl text-lg text-neutral-600 sm:text-xl dark:text-neutral-400">{profile.tagline}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href="#projects" className={primary}>
          View projects
        </a>
        <a href="#contact" className={secondary}>
          Contact
        </a>
      </div>
      <p className="mt-6 flex gap-5 text-sm font-medium text-neutral-600 dark:text-neutral-400">
        <ExternalLink href={profile.github}>GitHub</ExternalLink>
        <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>
      </p>
    </section>
  )
}
