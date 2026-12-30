import { Arrow } from '../components/Arrow'
import { Drips } from '../components/Drips'
import { ProjectCard } from '../components/ProjectCard'

export function ProjectsSection({ content, projects, theme }) {
  return (
    <section className="section" id="projetos" aria-labelledby="projects-title">
      <Drips />
      <div className="section-heading section-wrap">
        <h2 id="projects-title">{content.heading}{content.accent}</h2>
        <a className="text-link" href="https://github.com/ThiagoArcoverde?tab=repositories" target="_blank" rel="noreferrer">{content.repositories} <Arrow /></a>
      </div>
      {projects.map((project) => (
        <ProjectCard project={project} theme={theme} content={content} key={project.id} />
      ))}
    </section>
  )
}
