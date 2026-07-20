import { type CSSProperties, useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { BECIFramework } from './findings/BECIFramework'
import { DesignPrinciples } from './findings/DesignPrinciples'
import { EvidenceConvergence } from './findings/EvidenceConvergence'
import { FindingsResolution } from './findings/FindingsResolution'
import { NarrativeBridge } from './findings/NarrativeBridge'
import { ParticipantOutcomeVisual } from './findings/ParticipantOutcomeVisual'
import { PlayerAppraisalPath } from './findings/PlayerAppraisalPath'
import '../styles/findings.css'

export function FindingsChapter() {
  const reducedMotion = usePrefersReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const [headingEntered, setHeadingEntered] = useState(false)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setHeadingEntered(true)
      },
      { threshold: 0.12, rootMargin: '80px 0px' },
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className={`fd${reducedMotion ? ' fd--reduced' : ''}`}
      id="findings"
      aria-labelledby="findings-heading"
      tabIndex={-1}
    >
      <div className="fd__atmosphere" aria-hidden="true">
        <div className="fd__atmosphere-warm" />
        <div className="fd__atmosphere-teal" />
        <div className="fd__atmosphere-paper" />
        <div className="fd__atmosphere-vignette" />
        <div className="fd__atmosphere-grain" />
        <div className="fd__particles">
          {Array.from({ length: 12 }, (_, i) => (
            <span key={i} className="fd__particle" style={{ '--i': i } as CSSProperties} />
          ))}
        </div>
      </div>

      <div className="fd__shell">
        <header className="fd__intro">
          <div
            className={`fd__chapter-mark${headingEntered || reducedMotion ? ' is-entered' : ''}`}
            aria-label="Chapter 04. The Findings"
          >
            <div className="fd__chapter-veil" aria-hidden="true" />
            <div className="fd__chapter-kicker">
              <span className="fd__chapter-line" aria-hidden="true">
                <span className="fd__chapter-line-bar" />
                <span className="fd__chapter-line-dot" />
              </span>
              <span className="fd__chapter-eyebrow">CHAPTER 04 · THE FINDINGS</span>
            </div>
            <p className="fd__chapter-title">WHAT THE PLAYERS REVEALED</p>
          </div>

          <h2 className="fd__headline" id="findings-heading">
            What did players experience after the research question became a functioning system?
          </h2>
        </header>

        <div className="fd__scenes">
          <NarrativeBridge reducedMotion={reducedMotion} />
          <ParticipantOutcomeVisual reducedMotion={reducedMotion} />
          <EvidenceConvergence reducedMotion={reducedMotion} />
          <PlayerAppraisalPath reducedMotion={reducedMotion} />
          <BECIFramework reducedMotion={reducedMotion} />
          <DesignPrinciples />
        </div>
      </div>

      <FindingsResolution reducedMotion={reducedMotion} />
    </section>
  )
}
