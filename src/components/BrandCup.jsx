import { useEffect, useRef } from 'react'

// The coffee goes down as the page is read, and runs out at the contact section.
export function BrandCup() {
  const coffeeRef = useRef(null)

  useEffect(() => {
    let frame

    function update() {
      frame = undefined
      const distance = document.documentElement.scrollHeight - window.innerHeight
      const progress = distance > 0 ? Math.min(window.scrollY / distance, 1) : 0
      coffeeRef.current?.setAttribute('transform', `translate(0 ${progress * 16})`)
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
      <g clipPath="url(#brand-cup-inside)"><rect ref={coffeeRef} className="brand-coffee" x="3" y="8" width="22" height="16" /></g>
      <path className="brand-outline" d="M3 5h22v10a9 9 0 0 1-9 9h-4a9 9 0 0 1-9-9ZM25 9h2a4.500 4.500 0 0 1 0 9h-2.500M4 28h20" />
    </svg>
  )
}
