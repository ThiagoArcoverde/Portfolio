import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { addResult, createTransaction, LAUNCH_INTERVAL, MAX_IN_FLIGHT, nextLaunch } from '../data/drawingRules.mjs'

const TRAVEL_TIME = 3600
const OPENING_EVENTS = 4

// The same system drawn twice: across the page on desktop, down the page on phones.
const wide = {
  viewBox: '132 40 1240 256',
  nodes: { api: [170, 160], queue: [520, 160], worker: [840, 160], rule: [1030, 160], approved: [1206, 76], review: [1206, 246] },
  lanes: [96, 160, 224].map((y) => ({ x: 390, y: y - 19, width: 260, height: 38 })),
  slots: [0, 1, 2, 3, 4].map((index) => ({ x: 52 * (index + 1), y: 0 })),
  path: (lane, flagged) => {
    const y = [96, 160, 224][lane]
    const end = flagged ? 246 : 76
    return `M-1600 160H270C330 160 330 ${y} 390 ${y}H650C715 ${y} 715 160 780 160H1030C1120 160 1100 ${end} 1176 ${end}H1206`
  },
  start: 1500,
  isDecided: (point) => point.x >= 1030,
  slotAt: (point, lane) => ({ x: lane.x + Math.floor((point.x - lane.x) / 52) * 52, y: lane.y, width: 52, height: lane.height }),
  labels: { api: [170, 238], queue: [520, 286], worker: [840, 238], rule: [1030, 238], approved: [1256, 70], review: [1256, 240] },
  sinkAnchor: 'start',
}

const tall = {
  viewBox: '0 0 350 560',
  nodes: { api: [175, 48], queue: [175, 190], worker: [175, 318], rule: [175, 400], approved: [88, 486], review: [262, 486] },
  lanes: [105, 175, 245].map((x) => ({ x: x - 19, y: 125, width: 38, height: 130 })),
  slots: [0, 1, 2].map((index) => ({ x: 0, y: 32 * (index + 1) })),
  path: (lane, flagged) => {
    const x = [105, 175, 245][lane]
    const end = flagged ? 262 : 88
    return `M175 0V80C175 105 ${x} 100 ${x} 125V255C${x} 285 175 275 175 300V400C175 450 ${end} 430 ${end} 486`
  },
  start: 0,
  isDecided: (point) => point.y >= 400,
  slotAt: (point, lane) => ({ x: lane.x, y: lane.y + Math.min(Math.floor((point.y - lane.y) / 32), 3) * 32, width: lane.width, height: 34 }),
  labels: { api: [222, 53], queue: [280, 194], worker: [222, 323], rule: [222, 405], approved: [88, 536], review: [262, 536] },
  sinkAnchor: 'middle',
}

// The part of the system a transaction is passing through, lit while it is there.
function findActivePart(layout, point, laneIndex) {
  const { api, worker, rule } = layout.nodes
  const isNear = ([x, y], distance) => Math.hypot(point.x - x, point.y - y) < distance
  const lane = layout.lanes[laneIndex]

  if (isNear(api, 38)) return { x: api[0] - 38, y: api[1] - 34, width: 76, height: 68, rx: 10 }
  if (isNear(worker, 34)) return { x: worker[0] - 34, y: worker[1] - 34, width: 68, height: 68, rx: 34 }
  if (isNear(rule, 32)) return { x: rule[0] - 23, y: rule[1] - 23, width: 46, height: 46, rx: 5, transform: `rotate(45 ${rule[0]} ${rule[1]})` }
  if (point.x >= lane.x && point.x < lane.x + lane.width && point.y >= lane.y && point.y < lane.y + lane.height) return { ...layout.slotAt(point, lane), rx: 4 }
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
      const activePart = findActivePart(layout, point, lane)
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
        <circle className="flow-dot-halo" r="15" />
        <circle r="7" />
      </g>
    </>
  )
}

export function TransactionFlow({ content }) {
  const isTall = useTallLayout()
  const layout = isTall ? tall : wide
  const titleId = useId()
  const figureRef = useRef(null)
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
    // On phones the drawing starts below the fold, so the opening waits until it is in view.
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      if (nextId.current > 0) return
      for (let index = 0; index < OPENING_EVENTS; index += 1) send()
    }, { threshold: 0.6 })
    observer.observe(figureRef.current)
    return () => observer.disconnect()
  }, [send])

  const isFull = inFlight.length >= MAX_IN_FLIGHT

  const label = (name, text) => (
    <text x={labels[name][0]} y={labels[name][1]} textAnchor={isTall && name !== 'approved' && name !== 'review' ? 'start' : 'middle'}>{text}</text>
  )
  const sinkLabel = (name, text) => (
    <text x={labels[name][0]} y={labels[name][1]} textAnchor={layout.sinkAnchor}>
      {text}
      <tspan className="flow-total" x={labels[name][0]} dy={isTall ? 20 : 28}>{totals[name]}</tspan>
    </text>
  )

  return (
    <figure className="flow" ref={figureRef}>
      <svg className="flow-drawing section-wrap" viewBox={layout.viewBox} role="img" aria-labelledby={titleId}>
        <title id={titleId}>{content.description}</title>
        <g className="flow-route">
          {[0, 1, 2].map((lane) => <path d={layout.path(lane, false)} key={lane} />)}
          <path d={layout.path(1, true)} />
        </g>
        <g className="flow-node">
          <rect x={nodes.api[0] - 38} y={nodes.api[1] - 34} width="76" height="68" rx="10" />
          <path d={`M${nodes.api[0] - 9} ${nodes.api[1] - 13}l-13 13 13 13M${nodes.api[0] + 9} ${nodes.api[1] - 13}l13 13-13 13`} />
          {layout.lanes.map((lane) => (
            <g key={`${lane.x}-${lane.y}`}>
              <rect {...lane} rx="6" />
              {layout.slots.slice(0, -1).map((slot) => (
                <path className="flow-slot" key={`${slot.x}-${slot.y}`} d={isTall ? `M${lane.x} ${lane.y + slot.y}h${lane.width}` : `M${lane.x + slot.x} ${lane.y}v${lane.height}`} />
              ))}
            </g>
          ))}
          <circle cx={nodes.worker[0]} cy={nodes.worker[1]} r="34" />
          <circle className="flow-worker" cx={nodes.worker[0]} cy={nodes.worker[1]} r="21" />
          <rect x={nodes.rule[0] - 23} y={nodes.rule[1] - 23} width="46" height="46" rx="5" transform={`rotate(45 ${nodes.rule[0]} ${nodes.rule[1]})`} />
        </g>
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
          {label('api', 'API')}
          {label('queue', 'Kafka')}
          {label('worker', 'Worker')}
          {label('rule', content.rule)}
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
