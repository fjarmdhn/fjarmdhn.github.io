import { ExternalLink } from '../components/ExternalLink'
import { trackPointer } from '../components/pointer'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { profile } from '../data/profile'

export function Contact() {
  return (
    <Section id="contact" title="Contact">
      <Reveal from="zoom">
        <div onMouseMove={trackPointer} className="spotlight rounded-3xl border border-accent/20 bg-gradient-to-br from-accent/10 via-white to-white p-8 sm:p-12 dark:border-accent-dark/20 dark:from-accent-dark/10 dark:via-neutral-900 dark:to-neutral-900">
        <p className="max-w-2xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
          Have a project <span className="text-accent dark:text-accent-dark">in mind?</span>
        </p>
        <p className="mt-4 max-w-xl text-neutral-600 dark:text-neutral-400">
          Open to full-stack and backend roles. The quickest way to reach me is email.
        </p>
        <p className="mt-8 flex flex-wrap items-center gap-5">
          <a
            href={`mailto:${profile.email}`}
            className="group inline-flex items-center rounded-full bg-accent px-6 py-3 active:scale-95 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:bg-accent-dark dark:text-neutral-950 dark:focus-visible:outline-accent-dark"
          >
            Email me
            <span aria-hidden="true" className="ml-2 transition-transform group-hover:translate-x-1">→</span>
          </a>
          <ExternalLink href={profile.github}>GitHub</ExternalLink>
          <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>
        </p>
        </div>
      </Reveal>
    </Section>
  )
}
