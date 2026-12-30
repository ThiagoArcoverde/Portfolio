import { useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { CoffeeBean } from './CoffeeBean'
import { useOnScreen } from './useOnScreen'

// Steam made of code. The places listed here are where the symbols rest when nothing moves;
// otherwise each one rises from the surface to the top, over and over.
const SURFACE = 262
const TOP = 2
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
// Spreads neighbours in time, so the steam does not rise in rows.
const RISING_ORDER = [0, 5, 7, 1, 3, 8, 2, 6, 4]
// How far each drop jumps, across and up.
const splashes = [[-46, -40], [38, -52], [-24, -64], [58, -30], [14, -44]]

export function CoffeeCup({ content }) {
  const cupRef = useRef(null)
  const isOnScreen = useOnScreen(cupRef, 0.2)
  const [servings, setServings] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  function serve() {
    setServings((count) => count + 1)
    setIsPaused(false)
  }

  return (
    <div className={`cup-scene${isOnScreen && !isPaused ? '' : ' is-paused'}`} ref={cupRef}>
      <button className="cup" type="button" onClick={serve}>
        <svg viewBox="0 0 520 492" aria-hidden="true" key={servings}>
          <defs>
            <clipPath id="cup-inside"><ellipse cx="240" cy="250" rx="136" ry="35" /></clipPath>
            {/* Everything above the rim plus the opening, so the stream goes behind the front edge. */}
            <clipPath id="cup-mouth"><rect x="0" y="-600" width="520" height="850" /><ellipse cx="240" cy="250" rx="136" ry="35" /></clipPath>
          </defs>
          <ellipse className="cup-saucer" cx="240" cy="440" rx="212" ry="38" />
          <ellipse className="cup-saucer-well" cx="240" cy="433" rx="128" ry="19" />
          <g className="cup-vessel">
            <path className="cup-handle" d="M380 284c86-22 104 92-28 100" />
            <path className="cup-body" d="M90 250c0 96 44 166 96 184h108c52-18 96-88 96-184Z" />
            <path className="cup-shade" d="M294 434c52-18 96-88 96-184h-34c0 80-24 142-62 184Z" />
            <text className="cup-print" x="226" y="374" textAnchor="middle">&gt;<tspan className="cup-cursor">_</tspan></text>
            <ellipse className="cup-rim" cx="240" cy="250" rx="150" ry="44" />
            <g clipPath="url(#cup-inside)">
              <ellipse className="cup-inside" cx="240" cy="250" rx="136" ry="35" />
              <g className="cup-coffee">
                <ellipse className="cup-crema" cx="240" cy="260" rx="134" ry="33" />
                <ellipse className="cup-black" cx="240" cy="262" rx="120" ry="27" />
                <path className="cup-swirl" pathLength="100" d="M150 262c0-26 180-26 180 0s-140 22-140 0 100-15 100 0-50 9-50 0" />
                {[0, 1, 2, 3].map((index) => <ellipse className="cup-ripple" cx="240" cy="262" rx="112" ry="25" key={index} style={{ '--order': index }} />)}
              </g>
            </g>
          </g>
          <g clipPath="url(#cup-mouth)">
            <path className="cup-pour" pathLength="100" d="M243-420C236-300 246-200 241-90 236 0 247 80 240 160 236 210 242 262 240 330" />
          </g>
          {splashes.map(([across, up], index) => <circle className="cup-splash" cx="240" cy="256" r={index % 2 ? 4 : 5.5} key={across} style={{ '--across': `${across}px`, '--up': `${up}px`, '--order': index }} />)}
          <g className="cup-steam">
            {steam.map((symbol, index) => (
              <g key={symbol.text} style={{ '--order': RISING_ORDER[index], '--from': `${SURFACE - symbol.y}px`, '--to': `${TOP - symbol.y}px` }}>
                <text x={symbol.x} y={symbol.y} fontSize={symbol.size} textAnchor="middle">{symbol.text}</text>
              </g>
            ))}
          </g>
          <g transform="translate(462 452) rotate(24) scale(1.5)"><CoffeeBean /></g>
          <g transform="translate(496 428) rotate(-38) scale(1.25)"><CoffeeBean /></g>
        </svg>
        <span className="cup-label">{content.serve}</span>
        <span className="visually-hidden" role="status">{servings > 0 ? `${content.served}: ${servings}` : ''}</span>
      </button>
      <button className="icon-button cup-pause" type="button" onClick={() => setIsPaused((paused) => !paused)} aria-label={isPaused ? content.play : content.pause} title={isPaused ? content.play : content.pause}>
        {isPaused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
      </button>
    </div>
  )
}
