import { type CSSProperties, useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { AGENDA_IDENTITY } from '../data/researchAgenda'
import { AgendaResolution } from './research-agenda/AgendaResolution'
import { ConnectedProgramme } from './research-agenda/ConnectedProgramme'
import { EvidenceFoundation } from './research-agenda/EvidenceFoundation'
import { ResearchPhases } from './research-agenda/ResearchPhases'
import { ResearchTerritories } from './research-agenda/ResearchTerritories'
import { ResearcherPositioning } from './research-agenda/ResearcherPositioning'
import '../styles/research-agenda.css'

export function ResearchAgendaChapter() {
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
      className={`ra${reducedMotion ? ' ra--reduced' : ''}`}
      id="research-agenda"
      aria-labelledby="research-agenda-heading"
      tabIndex={-1}
    >
      <div className="ra__atmosphere" aria-hidden="true">
        <div className="ra__atmosphere-warm" />
        <div className="ra__atmosphere-teal" />
        <div className="ra__atmosphere-paper" />
        <div className="ra__atmosphere-horizon" />
        <div className="ra__atmosphere-vignette" />
        <div className="ra__atmosphere-grain" />
        <div className="ra__particles">
          {Array.from({ length: 10 }, (_, i) => (
            <span key={i} className="ra__particle" style={{ '--i': i } as CSSProperties} />
          ))}
        </div>
      </div>

      <div className="ra__shell">
        <header className="ra__intro">
          <div
            className={`ra__chapter-mark${headingEntered || reducedMotion ? ' is-entered' : ''}`}
            aria-label="Chapter 05. The Research Ahead"
          >
            <div className="ra__chapter-veil" aria-hidden="true" />
            <div className="ra__chapter-kicker">
              <span className="ra__chapter-line" aria-hidden="true">
                <span className="ra__chapter-line-bar" />
                <span className="ra__chapter-line-dot" />
              </span>
              <span className="ra__chapter-eyebrow">{AGENDA_IDENTITY.eyebrow}</span>
            </div>
            <p className="ra__chapter-title">{AGENDA_IDENTITY.title}</p>
          </div>

          <h2 className="ra__headline" id="research-agenda-heading">
            {AGENDA_IDENTITY.headline}
          </h2>

          <div className="ra__bridge">
            <p className="ra__bridge-line">{AGENDA_IDENTITY.bridge[0]}</p>
            <p className="ra__bridge-line ra__bridge-line--accent">{AGENDA_IDENTITY.bridge[1]}</p>
          </div>

          <div className="ra__lede">
            <p>{AGENDA_IDENTITY.support[0]}</p>
            <p>{AGENDA_IDENTITY.support[1]}</p>
          </div>
        </header>

        <div className="ra__scenes">
          <EvidenceFoundation reducedMotion={reducedMotion} />
          <ResearchTerritories />
          <ConnectedProgramme />
          <ResearchPhases />
          <ResearcherPositioning />
        </div>
      </div>

      <AgendaResolution reducedMotion={reducedMotion} />
    </section>
  )
}
