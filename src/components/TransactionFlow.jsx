import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { addResult, createTransaction, LAUNCH_INTERVAL, MAX_IN_FLIGHT, nextLaunch } from '../data/drawingRules.mjs'

const TRAVEL_TIME = 3600
const OPENING_EVENTS = 4

// The same system drawn twice: across the page on desktop, down the page on phones.
const wide = {
  viewBox: '132 40 1240 236',
  nodes: { payment: [170, 160], queue: [520, 160], check: [840, 160], decision: [1030, 160], approved: [1206, 76], review: [1206, 246] },
  channel: { x: 390, y: 112, width: 260, height: 96, rx: 48 },
  streams: [132, 160, 188].map((y) => `M452 ${y}H590`),
  path: (lane, flagged) => {
    const y = [132, 160, 188][lane]
    const end = flagged ? 246 : 76
    return `M-1600 160H390C410 160 410 ${y} 430 ${y}H610C630 ${y} 630 160 650 160H1030C1120 160 1100 ${end} 1176 ${end}H1206`
  },
  start: 1500,
  isDecided: (point) => point.x >= 1030,
  labels: { payment: [132, 238], queue: [520, 238], check: [840, 238], decision: [1030, 238], approved: [1256, 70], review: [1256, 240] },
  sinkAnchor: 'start',
}

const tall = {
  viewBox: '0 0 350 560',
  nodes: { payment: [175, 48], queue: [175, 190], check: [175, 318], decision: [175, 400], approved: [88, 486], review: [262, 486] },
  channel: { x: 127, y: 118, width: 96, height: 144, rx: 48 },
  streams: [147, 175, 203].map((x) => `M${x} 158V226`),
  path: (lane, flagged) => {
    const x = [147, 175, 203][lane]
    const end = flagged ? 262 : 88
    return `M175 0V118C175 135 ${x} 135 ${x} 154V226C${x} 245 175 245 175 262V400C175 450 ${end} 430 ${end} 486`
  },
  start: 0,
  isDecided: (point) => point.y >= 400,
  labels: { payment: [222, 53], queue: [234, 195], check: [222, 323], decision: [222, 405], approved: [88, 536], review: [262, 536] },
  sinkAnchor: 'middle',
}

// The part of the system a transaction is passing through, lit while it is there.
function findActivePart(layout, point) {
  const { payment, check, decision } = layout.nodes
  const isNear = ([x, y], distance) => Math.hypot(point.x - x, point.y - y) < distance

  if (isNear(payment, 38)) return { x: payment[0] - 38, y: payment[1] - 34, width: 76, height: 68, rx: 10 }
  if (isNear(check, 34)) return { x: check[0] - 34, y: check[1] - 34, width: 68, height: 68, rx: 34 }
  if (isNear(decision, 32)) return { x: decision[0] - 23, y: decision[1] - 23, width: 46, height: 46, rx: 5, transform: `rotate(45 ${decision[0]} ${decision[1]})` }
  return null
}

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function useTallLayout() {
  const query = '(max-width: 900px)'
  const [isTall, setIsTall] = useState(() => window.matchMedia(query).matches)

  useEffect(() => {
    const media = window.matchMedia(query)
    const update = () => setIsTall(media.matches)
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  return isTall
}

function Transaction({ transaction, layout, onArrive }) {
  const pathRef = useRef(null)
  const dotRef = useRef(null)
  const partRef = useRef(null)
  const { id, lane, flagged, delay } = transaction

  useEffect(() => {
    const path = pathRef.current
    const dot = dotRef.current
    const part = partRef.current
    const length = path.getTotalLength()
    const startedAt = performance.now() + delay
    let frame

    function move(now) {
      const progress = Math.min(Math.max((now - startedAt) / TRAVEL_TIME, 0), 1)
      const point = path.getPointAtLength(layout.start + (length - layout.start) * progress)
      dot.setAttribute('transform', `translate(${point.x} ${point.y})`)
      dot.classList.toggle('is-decided', layout.isDecided(point))
      const activePart = findActivePart(layout, point)
      part.toggleAttribute('hidden', !activePart)
      part.removeAttribute('transform')
      Object.entries(activePart ?? {}).forEach(([name, value]) => part.setAttribute(name, value))
      if (progress < 1) frame = requestAnimationFrame(move)
      else onArrive(id, flagged)
    }

    move(performance.now())
    return () => cancelAnimationFrame(frame)
  }, [id, lane, flagged, delay, layout, onArrive])

  return (
    <>
      <path ref={pathRef} d={layout.path(lane, flagged)} fill="none" />
      <rect ref={partRef} className="flow-active" />
      <g ref={dotRef} className={`flow-dot ${flagged ? 'is-flagged' : 'is-approved'}`}>
        <circle r="13" />
        <text y="6" textAnchor="middle" aria-hidden="true">$</text>
      </g>
    </>
  )
}

export function TransactionFlow({ content }) {
  const isTall = useTallLayout()
  const layout = isTall ? tall : wide
  const titleId = useId()
  const drawingRef = useRef(null)
  const nextId = useRef(0)
  const lastLaunch = useRef(-LAUNCH_INTERVAL)
  const [inFlight, setInFlight] = useState([])
  const [totals, setTotals] = useState({ approved: 0, review: 0 })
  const { nodes, labels } = layout

  const arrive = useCallback((id, flagged) => {
    setInFlight((current) => current.filter((transaction) => transaction.id !== id))
    setTotals((current) => addResult(current, flagged))
  }, [])

  const send = useCallback(() => {
    const now = performance.now()
    lastLaunch.current = nextLaunch(now, lastLaunch.current)
    const transaction = createTransaction(nextId.current++, lastLaunch.current - now)
    if (prefersReducedMotion()) arrive(transaction.id, transaction.flagged)
    else setInFlight((current) => [...current, transaction])
  }, [arrive])

  useEffect(() => {
    // On phones the drawing starts below the fold, so the opening waits until it reaches mid-screen.
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      if (nextId.current > 0) return
      for (let index = 0; index < OPENING_EVENTS; index += 1) send()
    }, { rootMargin: isTall ? '0px 0px -50%' : '0px' })
    observer.observe(drawingRef.current)
    return () => observer.disconnect()
  }, [send, isTall])

  const isFull = inFlight.length >= MAX_IN_FLIGHT

  const label = (name, text) => (
    <text x={labels[name][0]} y={labels[name][1]} textAnchor={isTall || name === 'payment' ? 'start' : 'middle'}>{text}</text>
  )
  const sinkLabel = (name, text) => (
    <text x={labels[name][0]} y={labels[name][1]} textAnchor={layout.sinkAnchor}>
      {text}
      <tspan className="flow-total" x={labels[name][0]} dy={isTall ? 20 : 28}>{totals[name]}</tspan>
    </text>
  )

  return (
    <figure className="flow">
      <svg ref={drawingRef} className="flow-drawing section-wrap" viewBox={layout.viewBox} role="img" aria-labelledby={titleId}>
        <title id={titleId}>{content.description}</title>
        <g className="flow-route">
          <path d={layout.path(1, false)} />
          <path d={layout.path(1, true)} />
        </g>
        <g className="flow-node">
          <rect x={nodes.payment[0] - 38} y={nodes.payment[1] - 34} width="76" height="68" rx="10" />
          <rect x={nodes.payment[0] - 23} y={nodes.payment[1] - 16} width="46" height="32" rx="5" />
          <path d={`M${nodes.payment[0] - 23} ${nodes.payment[1] - 5}h46M${nodes.payment[0] - 15} ${nodes.payment[1] + 7}h12`} />
          <rect {...layout.channel} />
          {layout.streams.map((stream) => <path className="flow-stream" d={stream} key={stream} />)}
          <circle cx={nodes.check[0]} cy={nodes.check[1]} r="34" />
          <circle cx={nodes.check[0] - 3} cy={nodes.check[1] - 3} r="11" />
          <path d={`M${nodes.check[0] + 5} ${nodes.check[1] + 5}l10 10`} />
          <rect x={nodes.decision[0] - 23} y={nodes.decision[1] - 23} width="46" height="46" rx="5" transform={`rotate(45 ${nodes.decision[0]} ${nodes.decision[1]})`} />
        </g>
        <text className="flow-question" x={nodes.decision[0]} y={nodes.decision[1] + 10} textAnchor="middle" aria-hidden="true">?</text>
        {inFlight.map((transaction) => (
          <Transaction key={`${transaction.id}-${isTall}`} transaction={transaction} layout={layout} onArrive={arrive} />
        ))}
        <g className="flow-node flow-sink-approved">
          <circle cx={nodes.approved[0]} cy={nodes.approved[1]} r="30" />
          <path d={`M${nodes.approved[0] - 11} ${nodes.approved[1] + 1}l8 8 15-17`} />
        </g>
        <g className="flow-node flow-sink-review">
          <circle cx={nodes.review[0]} cy={nodes.review[1]} r="30" />
          <path d={`M${nodes.review[0] - 7} ${nodes.review[1] + 14}v-28h17l-5 7 5 7h-17`} />
        </g>
        <g className="flow-label" aria-hidden="true">
          {label('payment', content.payment)}
          {label('queue', content.queue)}
          {label('check', content.check)}
          {label('decision', content.decision)}
          {sinkLabel('approved', content.approved)}
          {sinkLabel('review', content.review)}
        </g>
      </svg>
      <figcaption className="flow-caption section-wrap">
        <button className="button" type="button" onClick={() => !isFull && send()} aria-disabled={isFull}>{content.action}</button>
        <span>{content.caption}</span>
        <span className="visually-hidden" role="status">{`${content.approved}: ${totals.approved}. ${content.review}: ${totals.review}.`}</span>
      </figcaption>
    </figure>
  )
}
