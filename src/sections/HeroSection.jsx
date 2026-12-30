import { ArrowDown, Download } from 'lucide-react'
import { CoffeeCup } from '../components/CoffeeCup'

export function HeroSection({ content, resume }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-inner section-wrap">
        <div className="hero-copy">
          <h1 id="hero-title">
            <span className="hero-greeting">{content.greeting} </span>
            <span className="hero-name"><span className="hero-first">Thiago</span> <span className="hero-surname">Arcoverde</span></span>
          </h1>
          <p className="hero-lead">{content.lead}</p>
          <p className="hero-intro">{content.intro}</p>
          <p className="hero-facts">{content.facts}</p>
          <div className="actions">
            <a className="button button-primary" href="#contato">{content.contactLabel}</a>
            <a className="button" href="#projetos">{content.projectsLabel}</a>
            <a className="text-link" href={resume.resumeHref} download={resume.resumeFileName}>
              {resume.resumeLabel} <Download aria-hidden="true" />
            </a>
          </div>
        </div>
        <CoffeeCup content={content.cup} />
      </div>
      <a className="hero-next" href="#projetos">{content.next} <ArrowDown aria-hidden="true" /></a>
    </section>
  )
}
