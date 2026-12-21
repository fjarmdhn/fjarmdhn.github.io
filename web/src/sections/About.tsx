import { Section } from '../components/Section'
import { profile } from '../data/profile'

export function About() {
  return (
    <Section id="about" title="About">
      <div className="grid items-center gap-8 sm:grid-cols-[14rem_1fr]">
        <img
          src="/images/profile.webp"
          alt={`Portrait of ${profile.name}`}
          loading="lazy"
          className="w-56 rounded-lg object-cover"
        />
        <p className="max-w-prose text-neutral-700 dark:text-neutral-300">{profile.about}</p>
      </div>
    </Section>
  )
}
