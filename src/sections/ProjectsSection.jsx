import { Arrow } from '../components/Arrow'
import { ProjectCard } from '../components/ProjectCard'

export function ProjectsSection({ content, projects, theme }) {
  return (
    <section className="section section-wrap" id="projetos" aria-labelledby="projects-title">
      <div className="section-heading">
        <h2 id="projects-title">{content.heading}{content.accent}</h2>
        <a className="text-link" href="https://github.com/ThiagoArcoverde?tab=repositories" target="_blank" rel="noreferrer">{content.repositories} <Arrow /></a>
      </div>
      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard project={project} theme={theme} technologyLabel={`${content.technologyLabel}: ${project.title}`} key={project.id} />
        ))}
      </div>
    </section>
  )
}
