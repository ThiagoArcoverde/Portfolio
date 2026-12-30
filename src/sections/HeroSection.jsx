import { Download } from 'lucide-react'
import { PaymentStory } from '../components/PaymentStory'

export function HeroSection({ content, story, resume }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-inner section-wrap">
        <h1 id="hero-title">
          <span className="hero-greeting">{content.greeting} </span>
          <span className="hero-name">Thiago <span className="hero-surname">Arcoverde</span></span>
        </h1>
        <div className="hero-copy">
          <p className="hero-lead">{content.lead}</p>
          <p className="hero-intro">{content.intro}</p>
          <div className="actions">
            <a className="button button-primary" href="#contato">{resume.heading}</a>
            <a className="button" href="#projetos">{content.projectsLabel}</a>
            <a className="text-link" href={resume.resumeHref} download={resume.resumeFileName}>
              {resume.resumeLabel} <Download aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
      <PaymentStory content={story} />
    </section>
  )
}
