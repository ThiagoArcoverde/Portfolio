import { useEffect, useRef, useState } from 'react'

// Title, example picker and a stage. The stage stays paused until it is on screen,
// and picking an example plays it again from the start.
export function OfferWindow({ title, pickerLabel, options, children }) {
  const windowRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const [selection, setSelection] = useState({ index: 0, run: 0 })

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      setIsVisible(true)
    }, { threshold: 0.3 })
    observer.observe(windowRef.current)
    return () => observer.disconnect()
  }, [])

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
    </div>
  )
}
