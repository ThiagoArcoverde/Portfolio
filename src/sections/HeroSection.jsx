import { Download } from 'lucide-react'
import { TerminalCard } from '../components/TerminalCard'

export function HeroSection({ content, terminal, resume }) {
  return (
    <section className="hero section-wrap" aria-labelledby="hero-title">
      <div className="hero-copy">
        <h1 id="hero-title">{content.greeting} <em>{content.name}</em>.</h1>
        <p className="hero-intro">{content.intro}</p>
        <div className="actions">
          <a className="button button-primary" href="#projetos">{content.projectsLabel}</a>
          <a className="button" href={resume.resumeHref} download={resume.resumeFileName}>
            <Download aria-hidden="true" /> {resume.resumeLabel}
          </a>
        </div>
      </div>
      <TerminalCard content={terminal} />
    </section>
  )
}
