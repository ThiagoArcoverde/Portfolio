import { useRef, useState } from 'react'
import { CoffeeBean } from './CoffeeBean'
import { useOnScreen } from './useOnScreen'

// Steam made of code. Each symbol rises from the cup to the place listed here.
const steam = [
  { text: '{', x: 168, y: 176, size: 46 },
  { text: ';', x: 150, y: 112, size: 38 },
  { text: '()', x: 178, y: 52, size: 30 },
  { text: '</>', x: 244, y: 158, size: 42 },
  { text: '=>', x: 262, y: 90, size: 40 },
  { text: '#', x: 236, y: 30, size: 28 },
  { text: '}', x: 322, y: 172, size: 46 },
  { text: '[]', x: 340, y: 108, size: 34 },
  { text: '&&', x: 318, y: 50, size: 27 },
]

export function CoffeeCup({ content }) {
  const cupRef = useRef(null)
  const isOnScreen = useOnScreen(cupRef, 0.5)
  const [servings, setServings] = useState(0)

  return (
    <button ref={cupRef} className={`cup${isOnScreen ? '' : ' is-paused'}`} type="button" onClick={() => setServings((count) => count + 1)}>
      <svg viewBox="0 0 520 492" aria-hidden="true" key={servings}>
        <defs>
          <clipPath id="cup-inside"><ellipse cx="240" cy="250" rx="136" ry="35" /></clipPath>
        </defs>
        <ellipse className="cup-saucer" cx="240" cy="440" rx="212" ry="38" />
        <ellipse className="cup-saucer-well" cx="240" cy="433" rx="128" ry="19" />
        <path className="cup-handle" d="M380 284c86-22 104 92-28 100" />
        <path className="cup-body" d="M90 250c0 96 44 166 96 184h108c52-18 96-88 96-184Z" />
        <path className="cup-shade" d="M330 420c36-30 60-94 60-170h-34c0 80-24 142-62 184Z" />
        <text className="cup-print" x="226" y="374" textAnchor="middle">&gt;_</text>
        <ellipse className="cup-rim" cx="240" cy="250" rx="150" ry="44" />
        <g clipPath="url(#cup-inside)">
          <ellipse className="cup-inside" cx="240" cy="250" rx="136" ry="35" />
          <g className="cup-coffee">
            <ellipse className="cup-crema" cx="240" cy="260" rx="134" ry="33" />
            <ellipse className="cup-black" cx="240" cy="262" rx="120" ry="27" />
          </g>
        </g>
        <rect className="cup-pour" x="233" y="-40" width="14" height="298" rx="7" />
        <g className="cup-steam">
          {steam.map((symbol, index) => (
            <text key={symbol.text} x={symbol.x} y={symbol.y} fontSize={symbol.size} textAnchor="middle" style={{ '--order': index }}>{symbol.text}</text>
          ))}
        </g>
        <g transform="translate(462 452) rotate(24) scale(1.5)"><CoffeeBean /></g>
        <g transform="translate(496 428) rotate(-38) scale(1.25)"><CoffeeBean /></g>
      </svg>
      <span className="cup-label">{content.serve}</span>
      <span className="visually-hidden" role="status">{servings > 0 ? `${content.served}: ${servings}` : ''}</span>
    </button>
  )
}
