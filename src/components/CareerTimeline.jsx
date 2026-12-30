import { scaleCareer } from '../data/drawingRules.mjs'

// Decorative: the same dates are written in the list below it.
export function CareerTimeline({ spans }) {
  const { segments, years } = scaleCareer(spans, new Date())

  return (
    <svg className="career" aria-hidden="true" height="92">
      {segments.map((segment) => (
        <line className={`career-span${segment.isCurrent ? ' is-current' : ''}`} key={segment.from} x1={`${segment.from}%`} x2={`${segment.to}%`} y1="30" y2="30" />
      ))}
      {segments.map((segment) => <circle className={segment.isCurrent ? 'is-current' : ''} key={segment.from} cx={`${segment.from}%`} cy="30" r="9" />)}
      {years.map(({ year, at }) => <text key={year} x={`${at}%`} y="76" textAnchor={at > 94 ? 'end' : 'start'}>{year}</text>)}
    </svg>
  )
}
