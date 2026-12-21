import { Chip } from '../components/Chip'
import { ExternalLink } from '../components/ExternalLink'
import type { Project, ProjectStatus } from '../data/types'

const statusLabel: Record<ProjectStatus, string> = {
  live: 'Live',
  'in-development': 'In development',
  private: 'Private',
  archived: 'Archived',
}

export function ProjectCard({ project }: { project: Project }) {
  // Private projects never expose a link or screenshot, whatever the data says.
  const isPrivate = project.status === 'private'
  const url = isPrivate ? undefined : project.url
  const image = isPrivate ? undefined : project.image

  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
      {image && (
        <img src={image} alt={`${project.title} screenshot`} loading="lazy" className="aspect-video w-full object-cover object-top" />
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
        {url && (
          <ExternalLink href={url} className="text-sm font-medium text-accent dark:text-accent-dark">
            View project<span className="sr-only"> {project.title}</span> →
          </ExternalLink>
        )}
      </div>
    </article>
  )
}
