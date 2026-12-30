import { CoffeeBean } from './CoffeeBean'
import { scaleCareer } from '../data/careerScale.mjs'

// Decorative: the same dates are written in the list below it.
export function CareerTimeline({ spans }) {
  const { segments, years } = scaleCareer(spans, new Date())

  return (
    <svg className="career" aria-hidden="true" height="92">
      {segments.map((segment) => (
        <line className={`career-span${segment.isCurrent ? ' is-current' : ''}`} key={segment.from} x1={`${segment.from}%`} x2={`${segment.to}%`} y1="30" y2="30" />
      ))}
      {segments.map((segment) => (
        <svg className={segment.isCurrent ? 'is-current' : ''} key={segment.from} x={`${segment.from}%`} y="30" overflow="visible">
          <g transform="rotate(24)"><CoffeeBean /></g>
        </svg>
      ))}
      {years.map(({ year, at }) => <text key={year} x={`${at}%`} y="76" textAnchor={at > 94 ? 'end' : 'start'}>{year}</text>)}
    </svg>
  )
}
