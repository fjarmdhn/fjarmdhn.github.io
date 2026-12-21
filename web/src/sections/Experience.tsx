import { Section } from '../components/Section'
import { experience } from '../data/experience'

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol aria-label="Work history" className="space-y-6">
        {experience.map((e) => (
          <li key={`${e.company}-${e.period}`} className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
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
