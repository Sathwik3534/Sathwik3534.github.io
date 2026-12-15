import { projects, sectionCopy, type Project } from '../../data/portfolio'
import { buttonClass } from '../buttonClass'
import { Section } from '../ui'

function ProjectLink({ href, label, project }: { href: string; label: string; project: string }) {
  if (!href) return null
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={buttonClass('secondary', 'px-3.5 py-1.5 text-[0.88rem]')}
      aria-label={`${label}: ${project} (opens in a new tab)`}
    >
      {label} <span aria-hidden="true">→</span>
    </a>
  )
}

function ProjectCard({ project }: { project: Project }) {
  const { title, category, description, tags, repo, live, featured } = project
  const hasLinks = Boolean(repo || live)

  return (
    <article className={`nb-card nb-lift flex flex-col p-6 ${featured ? 'sm:col-span-2 sm:p-7' : ''}`}>
      <p className="self-start rounded-full border-[1.5px] border-clay bg-clay-soft px-2.5 py-0.5 text-[0.78rem] font-semibold text-clay-ink">
        {category}
      </p>
      <h3
        className={`mt-3.5 leading-[1.08] font-semibold tracking-[-0.02em] ${
          featured ? 'text-[1.9rem] sm:text-[2.2rem]' : 'text-[1.55rem]'
        }`}
      >
        {title}
      </h3>
      <p className={`mt-2.5 text-[0.97rem] leading-relaxed ${featured ? 'max-w-[62ch]' : ''}`}>{description}</p>

      {tags.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`${title} tech stack`}>
          {tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border-[1.5px] border-ink/70 bg-sand px-2.5 py-0.5 text-[0.8rem] font-medium text-ink"
            >
              {tag}
            </li>
          ))}
        </ul>
      )}

      {hasLinks && (
        <div className="mt-auto flex flex-wrap gap-3 pt-6">
          <ProjectLink href={repo} label="Code" project={title} />
          <ProjectLink href={live} label="Live" project={title} />
        </div>
      )}
    </article>
  )
}

export function Projects() {
  if (projects.length === 0) return null
  const { title, intro } = sectionCopy.projects

  return (
    <Section id="projects" title={title} intro={intro}>
      <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </Section>
  )
}
