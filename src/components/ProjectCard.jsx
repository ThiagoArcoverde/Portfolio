import { Arrow } from './Arrow'

export function ProjectCard({ project, theme, technologyLabel }) {
  const image = project.images?.[theme]

  return (
    <article className={`project-card project-${project.id}`}>
      {image && (
        <picture className="project-image">
          {image.compactSrc && <source media="(max-width: 640px)" srcSet={image.compactSrc} width="760" height="652" />}
          <img src={image.src} alt={project.alt} width={project.width} height={project.height} loading="lazy" />
        </picture>
      )}
      <div className="project-info">
        <div>
          <h3>{project.title}</h3>
          <p className="project-role">{project.role}</p>
        </div>
        <div className="project-details">
          <p>{project.description}</p>
          <ul className="project-stack" aria-label={technologyLabel}>
            {project.stack.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
          <div className="project-links">
            {project.links.map((link) => (
              <a className="text-link" href={link.href} key={link.href} target="_blank" rel="noreferrer" aria-label={`${link.label}: ${project.title}`}>
                {link.label} <Arrow />
              </a>
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}
