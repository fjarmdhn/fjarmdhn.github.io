import type { ReactNode } from 'react'

interface SectionProps {
  id: string
  title: string
  children: ReactNode
}

export function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
      <h2
        id={`${id}-title`}
        className="mb-8 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-neutral-600 dark:text-neutral-300"
      >
        <span aria-hidden="true" className="h-2.5 w-2.5 rounded-sm bg-accent dark:bg-accent-dark" />
        {title}
      </h2>
      {children}
    </section>
  )
}
