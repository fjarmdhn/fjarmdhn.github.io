import type { ReactNode } from 'react'
import { useInView } from './useInView'

interface SectionProps {
  id: string
  title: string
  children: ReactNode
}

export function Section({ id, title, children }: SectionProps) {
  const [ref, seen] = useInView<HTMLHeadingElement>(0.5)
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
      <h2
        ref={ref}
        data-from="left"
        id={`${id}-title`}
        className={`reveal mb-8 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-neutral-600 dark:text-neutral-300 ${seen ? 'is-visible' : ''}`}
      >
        <span aria-hidden="true" className="marker h-2.5 w-2.5 rounded-sm bg-accent dark:bg-accent-dark" />
        {title}
        <span aria-hidden="true" className="title-rule h-px flex-1 bg-neutral-300 dark:bg-neutral-700" />
      </h2>
      {children}
    </section>
  )
}
