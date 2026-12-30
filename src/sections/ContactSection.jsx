import { Arrow } from '../components/Arrow'
import { Download } from 'lucide-react'

export function ContactSection({ content }) {
  return (
    <section className="contact-section" id="contato" aria-labelledby="contact-title">
      <div className="section-wrap contact-inner">
        <div>
          <h2 id="contact-title">{content.heading} {content.accent}</h2>
          <p className="contact-intro">{content.intro}</p>
        </div>
        <div>
          <a className="contact-email" href="mailto:thiagoarcoverdecontato@gmail.com">thiagoarcoverdecontato<wbr />@gmail.com</a>
          <div className="actions">
            <a className="button" href="https://www.linkedin.com/in/thiago-arcoverde/" target="_blank" rel="noreferrer">LinkedIn <Arrow /></a>
            <a className="button" href="https://github.com/ThiagoArcoverde" target="_blank" rel="noreferrer">GitHub <Arrow /></a>
            <a className="button" href={content.resumeHref} download={content.resumeFileName}><Download aria-hidden="true" /> {content.resumeLabel}</a>
          </div>
        </div>
      </div>
    </section>
  )
}
