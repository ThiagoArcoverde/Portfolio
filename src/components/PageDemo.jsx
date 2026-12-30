import { Mail, MousePointer2 } from 'lucide-react'

const pictures = {
  cafe: (
    <>
      <path className="picture-soft" d="M62 34c-9-9 9-15 0-26M84 34c-9-9 9-15 0-26" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <path d="M116 62h12a17 17 0 0 1 0 34h-16" fill="none" stroke="currentColor" strokeWidth="9" />
      <path d="M28 48h90v32a36 36 0 0 1-36 36H64a36 36 0 0 1-36-36Z" fill="currentColor" />
      <rect x="16" y="123" width="114" height="8" rx="4" fill="currentColor" />
    </>
  ),
  gym: (
    <g transform="rotate(-24 75 70)" fill="currentColor">
      <rect x="38" y="63" width="74" height="14" />
      <rect x="22" y="30" width="20" height="80" rx="7" /><rect x="108" y="30" width="20" height="80" rx="7" />
      <rect className="picture-soft" x="4" y="44" width="14" height="52" rx="6" /><rect className="picture-soft" x="132" y="44" width="14" height="52" rx="6" />
    </g>
  ),
  pet: (
    <g fill="currentColor">
      <path d="M75 66c22 0 40 22 40 40 0 14-12 19-22 16-7-2-11-3-18-3s-11 1-18 3c-10 3-22-2-22-16 0-18 18-40 40-40Z" />
      <ellipse cx="54" cy="34" rx="13" ry="19" /><ellipse cx="96" cy="34" rx="13" ry="19" />
      <ellipse className="picture-soft" cx="23" cy="62" rx="12" ry="17" /><ellipse className="picture-soft" cx="127" cy="62" rx="12" ry="17" />
    </g>
  ),
}

export function PageDemo({ option, run, content }) {
  return (
    <div className={`demo page-demo page-${option.id}`} role="img" aria-label={`${content.description} ${option.name}: ${option.headline}`} key={run}>
      <div className="page-bar"><i /><i /><i /><span>{option.name}</span></div>
      <div className="page-body">
        <div className="page-nav"><strong>{option.name}</strong><i /><i /><i /></div>
        <div className="page-copy">
          <p className="page-headline">{option.headline}</p>
          <p className="page-text">{option.text}</p>
          <span className="page-button">{option.button}</span>
          <MousePointer2 className="page-cursor" />
        </div>
        <svg className="page-picture" viewBox="0 0 150 140">{pictures[option.id]}</svg>
        <p className="page-notice"><Mail /> {content.notice}</p>
      </div>
    </div>
  )
}
