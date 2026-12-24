import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { profile } from '../data/profile'

export function About() {
  return (
    <Section id="about" title="About">
      <Reveal from="right">
        <p className="max-w-3xl text-xl leading-relaxed text-neutral-700 sm:text-2xl dark:text-neutral-300">{profile.about}</p>
      </Reveal>
    </Section>
  )
}
