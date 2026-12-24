import { Chip } from '../components/Chip'
import type { CaseStudy } from '../data/caseStudies'

export function CaseStudyPage({ study }: { study: CaseStudy }) {
  return (
    <article className="hero-in mx-auto max-w-3xl px-4 py-12 sm:py-16">
      <a
        href="#projects"
        className="text-sm font-medium text-accent underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent dark:text-accent-dark dark:focus-visible:outline-accent-dark"
      >
        <span aria-hidden="true">← </span>Back to projects
      </a>
      <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl">{study.title}</h1>
      <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400">{study.intro}</p>
      <ul aria-label="Stack" className="mt-5 flex flex-wrap gap-2">
        {study.stack.map((s) => (
          <li key={s}>
            <Chip>{s}</Chip>
          </li>
        ))}
      </ul>
      {study.screenshots?.map((shot) => (
        <figure key={shot.src} className="mt-8">
          <img
            src={shot.src}
            alt={shot.alt}
            width={1366}
            height={854}
            loading="lazy"
            className="w-full rounded-2xl border border-neutral-200 shadow-sm dark:border-neutral-800"
          />
          <figcaption className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">{shot.caption}</figcaption>
        </figure>
      ))}
      {study.sections.map((s) => (
        <section key={s.heading} className="mt-10">
          <h2 className="mb-3 text-xl font-semibold">{s.heading}</h2>
          {s.text && <p className="text-neutral-700 dark:text-neutral-300">{s.text}</p>}
          {s.flow && (
            <ol aria-label="Business flow" className="mt-4 flex flex-col items-start gap-2 sm:flex-row sm:flex-wrap sm:items-center">
              {s.flow.map((step, i) => (
                <li key={step} className="flex flex-col items-start gap-2 sm:flex-row sm:items-center">
                  {i > 0 && (
                    <span aria-hidden="true" className="ml-4 inline-block rotate-90 text-neutral-400 sm:ml-0 sm:rotate-0">
                      →
                    </span>
                  )}
                  <span className="rounded-lg border border-accent/30 bg-accent/10 px-3 py-1.5 text-sm font-medium dark:border-accent-dark/30 dark:bg-accent-dark/10">
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          )}
          {s.cards && (
            <ul className="grid gap-3 sm:grid-cols-2">
              {s.cards.map((c) => (
                <li
                  key={c.title}
                  className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm sm:last:odd:col-span-2 dark:border-neutral-800 dark:bg-neutral-900"
                >
                  <h3 className="font-semibold">{c.title}</h3>
                  <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">{c.text}</p>
                </li>
              ))}
            </ul>
          )}
          {s.bullets && (
            <ul className="mt-3 list-disc space-y-2 pl-5 text-neutral-700 dark:text-neutral-300">
              {s.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </article>
  )
}
