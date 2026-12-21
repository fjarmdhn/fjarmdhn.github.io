import { ExternalLink } from '../components/ExternalLink'
import { Section } from '../components/Section'
import { profile } from '../data/profile'

export function Contact() {
  return (
    <Section id="contact" title="Contact">
      <p className="max-w-xl text-neutral-600 dark:text-neutral-400">
        Open to backend and full-stack roles. The quickest way to reach me is email.
      </p>
      <p className="mt-6 flex flex-wrap items-center gap-5">
        <a
          href={`mailto:${profile.email}`}
          className="rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:bg-accent-dark dark:text-neutral-950 dark:focus-visible:outline-accent-dark"
        >
          Email me
        </a>
        <ExternalLink href={profile.github}>GitHub</ExternalLink>
        <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>
      </p>
    </Section>
  )
}
