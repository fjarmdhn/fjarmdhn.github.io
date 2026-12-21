import { Section } from '../components/Section'
import { experience } from '../data/experience'

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol aria-label="Work history" className="space-y-10 border-l border-neutral-300 pl-6 dark:border-neutral-700">
        {experience.map((e) => (
          <li key={`${e.company}-${e.period}`} className="relative">
            <span aria-hidden="true" className="absolute -left-[1.85rem] top-2 h-2.5 w-2.5 rounded-full bg-accent dark:bg-accent-dark" />
            <h3 className="text-lg font-semibold">{e.role}</h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              <span>{e.company}</span> · <span>{e.period}</span>
            </p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-neutral-700 dark:text-neutral-300">
              {e.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  )
}
