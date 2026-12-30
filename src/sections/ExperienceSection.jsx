export function ExperienceSection({ content, experiences }) {
  return (
    <section className="section section-wrap" id="experiencia" aria-labelledby="experience-title">
      <div className="section-heading">
        <h2 id="experience-title">{content.heading} {content.accentPrefix}{content.accent}</h2>
      </div>
      <div className="experience-list">
        {experiences.map((experience) => (
          <article className="experience-item" key={experience.number}>
            <p className="experience-period">{experience.period}</p>
            <div>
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
