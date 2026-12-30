import { CareerTimeline } from '../components/CareerTimeline'

export function ExperienceSection({ content, experiences, spans }) {
  return (
    <section className="section section-wrap" id="experiencia" aria-labelledby="experience-title">
      <div className="section-heading">
        <h2 id="experience-title">{content.heading} {content.accentPrefix}{content.accent}</h2>
      </div>
      <CareerTimeline spans={spans} />
      <div className="experience-list">
        {experiences.map((experience) => (
          <article className="experience-item" key={experience.number}>
            <div>
              <p className="experience-period">{experience.period}</p>
              <h3>{experience.role}</h3>
              <p className="experience-domain">{experience.domain}</p>
            </div>
            <p className="experience-description">{experience.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
