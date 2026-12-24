import { trackPointer } from '../components/pointer'
import { Chip } from '../components/Chip'
import { ExternalLink } from '../components/ExternalLink'
import { caseStudies } from '../data/caseStudies'
import type { Project, ProjectStatus } from '../data/types'

const statusLabel: Record<ProjectStatus, string> = {
  live: 'Live',
  'in-development': 'In development',
  private: 'Private',
  archived: 'Archived',
}

export function ProjectCard({ project, index }: { project: Project; index?: number }) {
  // Private projects never expose a link or screenshot, whatever the data says.
  const isPrivate = project.status === 'private'
  const url = isPrivate ? undefined : project.url
  const image = isPrivate ? undefined : project.image
  const hasCaseStudy = caseStudies.some((c) => c.id === project.id)

  return (
    <article onMouseMove={trackPointer} className="spotlight group flex h-full flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-accent-dark/40">
      {!image && index !== undefined && (
        <div
          data-testid="project-panel"
          aria-hidden="true"
          className="flex h-28 items-end bg-gradient-to-br from-accent/15 via-accent/5 to-transparent px-5 pb-3 dark:from-accent-dark/20 dark:via-accent-dark/5"
        >
          <span className="text-5xl font-extrabold tracking-tight text-accent/70 transition-transform duration-500 group-hover:translate-x-1.5 dark:text-accent-dark/70">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>
      )}
      {image && (
        <img src={image} alt={`${project.title} screenshot`} loading="lazy" className="aspect-video w-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
      )}
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold">{project.title}</h3>
          <span className="shrink-0 rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs font-medium text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300">
            {statusLabel[project.status]}
          </span>
        </div>
        <p className="text-sm text-neutral-600 dark:text-neutral-400">{project.summary}</p>
        {project.role && <p className="text-sm font-medium">{project.role}</p>}
        {project.stack.length > 0 && (
          <ul className="mt-auto flex flex-wrap gap-2 pt-1">
            {project.stack.map((s) => (
              <li key={s}>
                <Chip>{s}</Chip>
              </li>
            ))}
          </ul>
        )}
        {hasCaseStudy && (
          <a
            href={`#/projects/${project.id}`}
            className="text-sm font-medium text-accent underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent dark:text-accent-dark dark:focus-visible:outline-accent-dark"
          >
            Read case study<span className="sr-only"> {project.title}</span> <span aria-hidden="true">→</span>
          </a>
        )}
        {url && (
          <ExternalLink href={url} className="text-sm font-medium text-accent dark:text-accent-dark">
            View project<span className="sr-only"> {project.title}</span> →
          </ExternalLink>
        )}
      </div>
    </article>
  )
}
