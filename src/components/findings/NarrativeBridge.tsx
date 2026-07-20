import { useEffect, useRef, useState } from 'react'
import { FINDINGS_NARRATIVE } from '../../data/findings'

type NarrativeBridgeProps = {
  reducedMotion: boolean
}

export function NarrativeBridge({ reducedMotion }: NarrativeBridgeProps) {
  const sceneRef = useRef<HTMLElement>(null)
  const [active, setActive] = useState(false)

  useEffect(() => {
    const el = sceneRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setActive(true)
      },
      { threshold: 0.2 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const entered = active || reducedMotion

  return (
    <article
      ref={sceneRef}
      className={`fd-scene fd-scene--bridge${entered ? ' is-active' : ''}`}
      aria-labelledby="fd-bridge-heading"
    >
      <div className="fd-bridge__copy">
        <p className="fd-bridge__line fd-bridge__line--1">{FINDINGS_NARRATIVE.bridge1}</p>
        <p className="fd-bridge__line fd-bridge__line--2">{FINDINGS_NARRATIVE.bridge2}</p>
        <p className="fd-bridge__question">{FINDINGS_NARRATIVE.bridgeQuestion}</p>
      </div>

      <div className="fd-bridge__signal" aria-hidden="true">
        <svg className="fd-bridge__signal-svg" viewBox="0 0 800 120" preserveAspectRatio="xMidYMid meet">
          <defs>
            <linearGradient id="fd-signal-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(242,235,221,0.35)" />
              <stop offset="45%" stopColor="#d39a45" />
              <stop offset="100%" stopColor="#d39a45" />
            </linearGradient>
          </defs>
          <path
            className="fd-bridge__hand-line"
            d="M 40 60 Q 200 20 400 60"
            fill="none"
            stroke="rgba(242,235,221,0.4)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            className="fd-bridge__amber-line"
            d="M 400 60 L 760 60"
            fill="none"
            stroke="url(#fd-signal-grad)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>

        <ol className="fd-bridge__path">
          {FINDINGS_NARRATIVE.signalPath.map((step, i) => (
            <li key={step} className={`fd-bridge__path-step fd-bridge__path-step--${i + 1}`}>
              <span className="fd-bridge__path-dot" />
              <span className="fd-bridge__path-label">{step}</span>
              {i < FINDINGS_NARRATIVE.signalPath.length - 1 && (
                <span className="fd-bridge__path-arrow" aria-hidden="true">
                  →
                </span>
              )}
            </li>
          ))}
        </ol>

        <div className="fd-bridge__streams" aria-hidden="true">
          <span className="fd-bridge__streams-from" />
          <ul className="fd-bridge__streams-list">
            <li>Interviews</li>
            <li>Questionnaires</li>
            <li>Gameplay logs</li>
          </ul>
        </div>
      </div>

      <header className="fd-bridge__headline-block">
        <h3 className="fd-bridge__headline" id="fd-bridge-heading">
          <span>{FINDINGS_NARRATIVE.headline[0]}</span>
          <span className="fd-bridge__headline-accent">{FINDINGS_NARRATIVE.headline[1]}</span>
        </h3>
        <p className="fd-bridge__support">{FINDINGS_NARRATIVE.support}</p>
      </header>
    </article>
  )
}
