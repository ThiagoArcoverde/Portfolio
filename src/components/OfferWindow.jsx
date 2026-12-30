import { useRef, useState } from 'react'
import { useOnScreen } from './useOnScreen'

// Title, example picker and a stage. The stage stays paused until it is on screen,
// and picking an example plays it again from the start.
export function OfferWindow({ title, pickerLabel, options, footer, children }) {
  const windowRef = useRef(null)
  const isVisible = useOnScreen(windowRef, 0.3)
  const [selection, setSelection] = useState({ index: 0, run: 0 })

  return (
    <div className={`offer${isVisible ? '' : ' is-paused'}`} ref={windowRef}>
      <div className="offer-heading">
        <h3>{title}</h3>
        <div className="offer-picker" role="group" aria-label={pickerLabel}>
          {options.map((option, index) => (
            <button type="button" aria-pressed={selection.index === index} onClick={() => setSelection({ index, run: selection.run + 1 })} key={option.id}>{option.label}</button>
          ))}
        </div>
      </div>
      {children(options[selection.index], selection.run)}
      {footer}
    </div>
  )
}
