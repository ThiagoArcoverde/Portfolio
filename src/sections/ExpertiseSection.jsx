function Technology({ technology, places, content }) {
  return (
    <div className="technology-item">
      <dt>{technology.title}</dt>
      <dd>{technology.text}</dd>
      {places && (
        <dd className="technology-usage">
          <span className="visually-hidden">{content.usedIn}: </span>
          {places.map((place) => <span className={`usage usage-${place.toLowerCase()}`} key={place}>{place === 'work' ? content.work : place}</span>)}
        </dd>
      )}
    </div>
  )
}

export function ExpertiseSection({ content, technologies, usage, lead }) {
  const main = lead.map((title) => technologies.find((technology) => technology.title === title))
  const others = technologies.filter((technology) => !lead.includes(technology.title))

  return (
    <section className="section expertise-section" id="expertise" aria-labelledby="expertise-title">
      <div className="section-wrap">
        <div className="section-heading">
          <h2 id="expertise-title">{content.heading} {content.accent}</h2>
        </div>
        {[main, others].map((group) => (
          <dl className={`technology-list${group === main ? ' technology-lead' : ''}`} key={group[0].title}>
            {group.map((technology) => <Technology technology={technology} places={usage[technology.title]} content={content} key={technology.number} />)}
          </dl>
        ))}
      </div>
    </section>
  )
}
