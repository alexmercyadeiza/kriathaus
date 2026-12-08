import { MullaCover } from './MullaCover'
import { ProjectCard } from './ProjectCard'
import type { Project } from './project-data'

export function ProjectCover({ project }: { project: Project }) {
  const { cover } = project
  if (cover.layout === 'mulla') return <MullaCover label={cover.alt} />
  return (
    <div
      className={`kh-project-media absolute inset-0 ${cover.layout === 'split' ? 'grid grid-cols-2' : ''}`}
      style={{ backgroundColor: cover.color ?? '#eee' }}
    >
      {cover.image && (
        <img
          src={cover.image}
          alt={cover.alt}
          className={`size-full min-h-0 min-w-0 ${cover.layout === 'logo' ? 'object-contain p-[64px]' : 'object-cover'}`}
          loading="lazy"
          decoding="async"
        />
      )}
      {cover.layout === 'split' && cover.secondary && (
        <img
          src={cover.secondary.image}
          alt={cover.secondary.alt}
          className="size-full min-h-0 min-w-0 object-cover"
          loading="lazy"
          decoding="async"
        />
      )}
    </div>
  )
}

export function PortfolioCard({
  project,
  index = 0,
}: {
  project: Project
  index?: number
}) {
  return (
    <ProjectCard
      slug={project.slug}
      title={project.title}
      description={project.shortDescription}
      tags={[project.industry, ...(project.tags ?? ['Brand identity'])]}
      revealDelay={(index % 3) as 0 | 1 | 2}
    >
      <ProjectCover project={project} />
    </ProjectCard>
  )
}
