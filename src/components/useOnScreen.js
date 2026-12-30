import { useEffect, useState } from 'react'

// Turns true once, when the given share of the element is on screen.
export function useOnScreen(ref, threshold) {
  const [isOnScreen, setIsOnScreen] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      setIsOnScreen(true)
    }, { threshold })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [ref, threshold])

  return isOnScreen
}
