import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { earlierWork, projects } from '../data/projects'
import { ProjectCard } from './ProjectCard'

const grid = 'grid gap-5 sm:grid-cols-2'

export function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className={grid}>
        {projects.map((p, i) => (
          <Reveal key={p.id} delay={(i % 2) * 120} from={i % 2 ? 'right' : 'left'}>
            <ProjectCard project={p} index={i} />
          </Reveal>
        ))}
      </div>
      <h3 className="mb-5 mt-14 text-lg font-semibold">Earlier work</h3>
      <div className={`${grid} items-start`}>
        {earlierWork.map((p, i) => (
          <Reveal key={p.id} delay={(i % 2) * 120} from={i % 2 ? 'right' : 'left'}>
            <ProjectCard project={p} index={i} />
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
