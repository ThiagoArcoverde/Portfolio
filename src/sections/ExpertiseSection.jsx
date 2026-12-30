export function ExpertiseSection({ content, technologies }) {
  return (
    <section className="section section-wrap" id="expertise" aria-labelledby="expertise-title">
      <div className="section-heading">
        <h2 id="expertise-title">{content.heading} {content.accent}</h2>
      </div>
      <dl className="technology-list">
        {technologies.map((technology) => (
          <div className="technology-item" key={technology.number}>
            <dt>{technology.title}</dt>
            <dd>{technology.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
