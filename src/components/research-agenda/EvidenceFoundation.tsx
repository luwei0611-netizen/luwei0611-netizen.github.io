import { useEffect, useRef, useState } from 'react'
import { EVIDENCE_FOUNDATION } from '../../data/researchAgenda'

type EvidenceFoundationProps = {
  reducedMotion: boolean
}

export function EvidenceFoundation({ reducedMotion }: EvidenceFoundationProps) {
  const sceneRef = useRef<HTMLElement>(null)
  const [active, setActive] = useState(false)

  useEffect(() => {
    const el = sceneRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setActive(true)
      },
      { threshold: 0.15 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const entered = active || reducedMotion

  return (
    <article
      ref={sceneRef}
      className={`ra-scene ra-scene--foundation${entered ? ' is-active' : ''}`}
      aria-labelledby="ra-foundation-heading"
    >
      <header className="ra-scene__header">
        <p className="ra-scene__label">FROM EVIDENCE TO AGENDA</p>
        <h3 className="ra-scene__title" id="ra-foundation-heading">
          What the current study established
        </h3>
      </header>

      <div className="ra-foundation__beci" aria-hidden="true">
        <svg className="ra-foundation__svg" viewBox="0 0 800 100" preserveAspectRatio="xMidYMid meet">
          <path
            className="ra-foundation__path"
            d="M 40 50 H 760"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>
        <ol className="ra-foundation__path-steps">
          {EVIDENCE_FOUNDATION.path.map((step, i) => (
            <li key={step} className={`ra-foundation__path-step ra-foundation__path-step--${i + 1}`}>
              <span className="ra-foundation__dot" />
              <span className="ra-foundation__step-label">{step}</span>
              {i < EVIDENCE_FOUNDATION.path.length - 1 && (
                <span className="ra-foundation__arrow" aria-hidden="true">
                  →
                </span>
              )}
            </li>
          ))}
        </ol>
        <p className="ra-foundation__path-label">{EVIDENCE_FOUNDATION.label}</p>
      </div>

      <ol className="ra-foundation__evidence">
        {EVIDENCE_FOUNDATION.statements.map((statement, i) => (
          <li key={statement} className={`ra-foundation__evidence-item ra-foundation__evidence-item--${i + 1}`}>
            {statement}
          </li>
        ))}
      </ol>

      <p className="ra-foundation__boundary">{EVIDENCE_FOUNDATION.boundary}</p>

      <div className="ra-foundation__transition">
        <p>{EVIDENCE_FOUNDATION.transition[0]}</p>
        <p className="ra-foundation__transition-accent">{EVIDENCE_FOUNDATION.transition[1]}</p>
      </div>

      <div className="ra-foundation__spread" aria-hidden="true">
        <span className="ra-foundation__spread-core" />
        {['01', '02', '03', '04'].map((n, i) => (
          <span key={n} className={`ra-foundation__spread-node ra-foundation__spread-node--${i + 1}`}>
            {n}
          </span>
        ))}
      </div>
    </article>
  )
}
