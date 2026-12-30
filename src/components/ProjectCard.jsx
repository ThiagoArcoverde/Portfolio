import { Arrow } from './Arrow'

export function ProjectCard({ project, theme, technologyLabel }) {
  const image = project.images[theme]

  return (
    <article className={`project project-${project.id}`}>
      <div className="project-inner section-wrap">
        <div className="project-stage">
          <picture className="project-image">
            {project.compact && <source media="(max-width: 640px)" srcSet={project.compact.src} width={project.compact.width} height={project.compact.height} />}
            <img src={image.src} alt={project.alt} width={project.width} height={project.height} loading="lazy" />
          </picture>
          {image.windowSrc && <img className="project-window" src={image.windowSrc} alt="" width="760" height="652" loading="lazy" />}
        </div>
        <div className="project-info">
          <h3>{project.title}</h3>
          <p className="project-role">{project.role}</p>
          <p className="project-description">{project.description}</p>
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
