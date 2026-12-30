import { useEffect, useRef, useState } from 'react'
import { Check, ShieldCheck, TriangleAlert } from 'lucide-react'
import { describeScene, FINAL_STEP, STEP_DURATIONS } from '../data/drawingRules.mjs'

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function Phone({ amount, label, isPaying }) {
  return (
    <svg className="story-phone" viewBox="0 0 128 226" aria-hidden="true">
      <rect className="story-body" width="128" height="250" rx="22" />
      <rect className="story-screen" x="8" y="9" width="112" height="240" rx="15" />
      <rect className="story-body" x="46" y="15" width="36" height="8" rx="4" />
      <circle className="story-soft" cx="64" cy="62" r="20" />
      <path className="story-bag" d="M54 58h20l3 18H51ZM58 58v-3a6 6 0 0 1 12 0v3" />
      <text className="story-amount" x="64" y="118" textAnchor="middle">{amount}</text>
      <g className={`story-pay${isPaying ? ' is-pressed' : ''}`}>
        <rect x="20" y="142" width="88" height="36" rx="18" />
        <text x="64" y="166" textAnchor="middle">{label}</text>
      </g>
    </svg>
  )
}

function Store({ sign, isPaid }) {
  return (
    <svg className={`story-store${isPaid ? ' is-paid' : ''}`} viewBox="0 0 220 226" aria-hidden="true">
      <rect className="story-screen" x="18" y="84" width="184" height="142" />
      <rect className="story-body" x="124" y="122" width="56" height="104" rx="4" />
      <circle className="story-knob" cx="134" cy="178" r="4" />
      <rect className="story-window" x="38" y="122" width="68" height="60" rx="4" />
      <path className="story-goods" d="M46 182v-22h16v22ZM68 182v-34h12v34ZM86 182v-16h13v16Z" />
      <rect className="story-body" x="18" y="40" width="184" height="16" rx="4" />
      {[0, 1, 2, 3, 4, 5].map((index) => (
        <path className={index % 2 ? 'story-stripe is-light' : 'story-stripe'} key={index} d={`M${8 + index * 34} 100L${18 + index * 30.67} 54h30.67L${42 + index * 34} 100a17 14 0 0 1-34 0Z`} />
      ))}
      <g className="story-receipt">
        <rect x="62" y="2" width="96" height="34" rx="17" />
        <path d="M80 19l6 6 11-12" />
        <text x="106" y="25">{sign}</text>
      </g>
    </svg>
  )
}

export function PaymentStory({ content }) {
  const storyRef = useRef(null)
  const [scene, setScene] = useState({ kind: 'normal', step: 0, run: 0 })
  const { kind, step, run } = scene
  const { place, checks, outcome, message, activeStage } = describeScene(kind, step)

  function play(nextKind) {
    setScene((current) => ({ kind: nextKind, step: prefersReducedMotion() ? FINAL_STEP : 1, run: current.run + 1 }))
  }

  useEffect(() => {
    if (step === 0 || step === FINAL_STEP) return undefined
    const timer = window.setTimeout(() => setScene((current) => ({ ...current, step: current.step + 1 })), STEP_DURATIONS[step])
    return () => window.clearTimeout(timer)
  }, [step, run])

  // Plays once by itself, when enough of the scene is on screen.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      setScene((current) => (current.run > 0 ? current : { ...current, step: prefersReducedMotion() ? FINAL_STEP : 1, run: 1 }))
    }, { rootMargin: '0px 0px -25%' })
    observer.observe(storyRef.current)
    return () => observer.disconnect()
  }, [])

  const stage = (index, text) => <p className={`story-label${activeStage === index ? ' is-active' : ''}`}><span>{index}</span> {text}</p>

  return (
    <div className="story" ref={storyRef}>
      <div className="story-ground">
        <div className="story-scene section-wrap">
          <div className="story-stage story-from">
            <Phone amount={content.amounts[kind]} label={content.pay} isPaying={step === 1} />
            {stage(1, content.stages[0])}
          </div>
          <div className="story-stage story-middle">
            <div className={`story-check${outcome ? ` is-${outcome}` : ''}`}>
              <ShieldCheck className="story-shield" aria-hidden="true" />
              <div className={`story-scanner${activeStage === 2 && !outcome ? ' is-scanning' : ''}`} />
              <ul>
                {content.checks[kind].map((text, index) => (
                  <li className={`is-${checks[index]}`} key={text}>
                    <i aria-hidden="true">{checks[index] === 'ok' && <Check />}{checks[index] === 'alert' && <TriangleAlert />}</i>
                    {text}
                  </li>
                ))}
              </ul>
            </div>
            {stage(2, content.stages[1])}
          </div>
          <div className="story-stage story-to">
            <Store sign={content.paid} isPaid={outcome === 'approved'} />
            {stage(3, content.stages[2])}
          </div>
          <svg className={`story-money is-at-${place}${outcome === 'held' ? ' is-held' : ''}`} key={run} viewBox="0 0 92 52" aria-hidden="true">
            <rect width="92" height="52" rx="7" />
            <rect className="story-money-frame" x="6" y="6" width="80" height="40" rx="4" />
            <circle cx="46" cy="26" r="13" />
            <text x="46" y="33" textAnchor="middle">{outcome === 'held' ? '!' : '$'}</text>
          </svg>
        </div>
      </div>
      <div className="story-controls section-wrap">
        <div className="actions">
          <button className="button" type="button" aria-pressed={kind === 'normal'} onClick={() => play('normal')}>{content.actions.normal}</button>
          <button className="button" type="button" aria-pressed={kind === 'suspicious'} onClick={() => play('suspicious')}>{content.actions.suspicious}</button>
        </div>
        <p><strong role="status">{content.messages[message]}</strong> {content.closing}</p>
      </div>
    </div>
  )
}
