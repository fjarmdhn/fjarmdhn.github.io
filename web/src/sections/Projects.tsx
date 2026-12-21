import { Section } from '../components/Section'
import { earlierWork, projects } from '../data/projects'
import { ProjectCard } from './ProjectCard'

const grid = 'grid gap-5 sm:grid-cols-2 lg:grid-cols-3'

export function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className={grid}>
        {projects.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
      <h3 className="mb-5 mt-14 text-lg font-semibold">Earlier work</h3>
      <div className={grid}>
        {earlierWork.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
    </Section>
  )
}
