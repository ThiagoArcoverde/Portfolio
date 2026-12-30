import { Arrow } from '../components/Arrow'
import { Drips } from '../components/Drips'
import { Download, Mail } from 'lucide-react'

export function ContactSection({ content }) {
  return (
    <section className="contact-section" id="contato" aria-labelledby="contact-title">
      <Drips />
      <div className="section-wrap">
        <h2 id="contact-title">{content.heading}</h2>
        <div className="contact-inner">
          <p className="contact-intro">{content.intro} <span>{content.facts}</span></p>
          <a className="contact-email" href="mailto:thiagoarcoverdecontato@gmail.com"><Mail aria-hidden="true" /><span>thiagoarcoverdecontato<wbr />@gmail.com</span></a>
          <div className="contact-links">
            <a className="text-link" href="https://www.linkedin.com/in/thiago-arcoverde/" target="_blank" rel="noreferrer">LinkedIn <Arrow /></a>
            <a className="text-link" href="https://github.com/ThiagoArcoverde" target="_blank" rel="noreferrer">GitHub <Arrow /></a>
            <a className="text-link" href={content.resumeHref} download={content.resumeFileName}>{content.resumeLabel} <Download aria-hidden="true" /></a>
          </div>
        </div>
      </div>
    </section>
  )
}
