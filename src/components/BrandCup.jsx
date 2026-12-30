import { useEffect, useRef } from 'react'

const EMPTY = 17
const MAX_TILT = 16

// The coffee goes down as the page is read and runs out at the contact section.
// It also sloshes with the speed of the scroll, then settles.
export function BrandCup() {
  const coffeeRef = useRef(null)

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame
    let level
    let tilt = 0
    let swing = 0
    let previousScroll = window.scrollY

    function update() {
      const distance = document.documentElement.scrollHeight - window.innerHeight
      const target = distance > 0 ? Math.min(window.scrollY / distance, 1) * EMPTY : 0
      const speed = window.scrollY - previousScroll
      previousScroll = window.scrollY

      if (reducedMotion.matches || level === undefined) {
        level = target
        tilt = 0
        swing = 0
      } else {
        level += (target - level) * 0.12
        swing = (swing + speed * 0.05 - tilt * 0.09) * 0.88
        tilt = Math.max(-MAX_TILT, Math.min(MAX_TILT, tilt + swing))
      }

      coffeeRef.current.setAttribute('transform', `translate(0 ${level.toFixed(2)}) rotate(${tilt.toFixed(2)} 14 8)`)
      const isMoving = Math.abs(target - level) > 0.05 || Math.abs(tilt) > 0.1 || Math.abs(swing) > 0.1
      frame = isMoving ? requestAnimationFrame(update) : undefined
    }
    function schedule() {
      frame ??= requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  return (
    <svg className="brand-cup" viewBox="0 0 34 30" aria-hidden="true">
      <defs><clipPath id="brand-cup-inside"><path d="M4 6h20v9a8 8 0 0 1-8 8h-4a8 8 0 0 1-8-8Z" /></clipPath></defs>
      <g clipPath="url(#brand-cup-inside)"><rect ref={coffeeRef} className="brand-coffee" x="-10" y="8" width="48" height="34" /></g>
      <path className="brand-outline" d="M3 5h22v10a9 9 0 0 1-9 9h-4a9 9 0 0 1-9-9ZM25 9h2a4.500 4.500 0 0 1 0 9h-2.500M4 28h20" />
    </svg>
  )
}
