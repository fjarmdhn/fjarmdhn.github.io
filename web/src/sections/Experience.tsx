import { trackPointer } from '../components/pointer'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { experience } from '../data/experience'

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol aria-label="Work history" className="space-y-6">
        {experience.map((e) => (
          <li key={`${e.company}-${e.period}`}>
            <Reveal from="left">
              <div
                onMouseMove={trackPointer}
                className="spotlight rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-lg dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-accent-dark/40"
              >
            <h3 className="text-lg font-semibold">{e.role}</h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              <span>{e.company}</span> · <span>{e.period}</span>
            </p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-neutral-700 dark:text-neutral-300">
              {e.bullets.map((b) => (
                <li key={b} className="transition-transform duration-200 hover:translate-x-1">
                  {b}
                </li>
              ))}
            </ul>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
