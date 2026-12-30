import { useRef } from 'react'
import { CoffeeBean } from './CoffeeBean'
import { useOnScreen } from './useOnScreen'
import { scaleCareer } from '../data/careerScale.mjs'

// Decorative: the same dates are written in the list below it.
export function CareerTimeline({ spans }) {
  const careerRef = useRef(null)
  const isOnScreen = useOnScreen(careerRef, 0.8)
  const { segments, years } = scaleCareer(spans, new Date())

  return (
    <svg ref={careerRef} className={`career${isOnScreen ? '' : ' is-paused'}`} aria-hidden="true" height="92">
      {segments.map((segment, index) => (
        <line className={`career-span${segment.isCurrent ? ' is-current' : ''}`} key={segment.from} x1={`${segment.from}%`} x2={`${segment.to}%`} y1="30" y2="30" pathLength="100" style={{ '--order': index }} />
      ))}
      {segments.map((segment, index) => (
        <svg className={segment.isCurrent ? 'is-current' : ''} key={segment.from} x={`${segment.from}%`} y="30" overflow="visible">
          <g className="career-bean" style={{ '--order': index }}><g transform="rotate(24)"><CoffeeBean /></g></g>
        </svg>
      ))}
      {years.map(({ year, at }) => <text key={year} x={`${at}%`} y="76" textAnchor={at > 94 ? 'end' : 'start'}>{year}</text>)}
    </svg>
  )
}
