import { Arrow } from '../components/Arrow'
import { Download, Mail } from 'lucide-react'

export function ContactSection({ content }) {
  return (
    <section className="contact-section" id="contato" aria-labelledby="contact-title">
      <svg className="contact-drips" viewBox="0 0 1440 130" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
        <path d="M0 0H1440V18H1397q-14 0-14 14V50a13 13 0 0 1-26 0V32q0-14-14-14H1283q-14 0-14 14V86a19 19 0 0 1-38 0V32q0-14-14-14H1144q-14 0-14 14V34a10 10 0 0 1-20 0V32q0-14-14-14H1041q-14 0-14 14V74a17 17 0 0 1-34 0V32q0-14-14-14H926q-14 0-14 14V40a12 12 0 0 1-24 0V32q0-14-14-14H806q-14 0-14 14V104a22 22 0 0 1-44 0V32q0-14-14-14H664q-14 0-14 14V28a10 10 0 0 1-20 0V32q0-14-14-14H549q-14 0-14 14V66a15 15 0 0 1-30 0V32q0-14-14-14H398q-14 0-14 14V44a12 12 0 0 1-24 0V32q0-14-14-14H296q-14 0-14 14V92a20 20 0 0 1-40 0V32q0-14-14-14H175q-14 0-14 14V30a11 11 0 0 1-22 0V32q0-14-14-14H91q-14 0-14 14V58a17 17 0 0 1-34 0V32q0-14-14-14H0Z" />
      </svg>
      <div className="section-wrap">
        <h2 id="contact-title">{content.heading}</h2>
        <div className="contact-inner">
          <p className="contact-intro">{content.intro}</p>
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
