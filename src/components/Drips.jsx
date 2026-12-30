import { useRef } from 'react'
import { useOnScreen } from './useOnScreen'

// Horizontal position, width and length of each drip.
const drips = [
  [60, 34, 58], [150, 22, 30], [262, 40, 92], [372, 24, 44], [520, 30, 66], [640, 20, 28],
  [770, 44, 104], [900, 24, 40], [1010, 34, 74], [1120, 20, 34], [1250, 38, 86], [1370, 26, 50],
]

function drawDrip([x, width, length]) {
  const radius = width / 2
  const left = x - radius
  return `M${left - 14} 0V18q14 0 14 14V${length}a${radius} ${radius} 0 0 0 ${width} 0V32q0-14 14-14V0Z`
}

// Coffee running down from the section above into the one that holds it.
export function Drips() {
  const dripsRef = useRef(null)
  const isOnScreen = useOnScreen(dripsRef, 0.6)

  return (
    <svg ref={dripsRef} className={`drips${isOnScreen ? '' : ' is-paused'}`} viewBox="0 0 1440 130" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <rect width="1440" height="19" />
      {drips.map((drip, index) => <path d={drawDrip(drip)} key={drip[0]} style={{ '--order': (index * 5) % drips.length }} />)}
      <circle className="drip-drop" cx="770" cy="118" r="9" />
    </svg>
  )
}
