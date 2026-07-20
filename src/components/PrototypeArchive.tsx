import { useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { ARCHIVE_IDENTITY } from '../data/prototypeArchive'
import { ArchiveClosing } from './prototype-archive/ArchiveClosing'
import { ArtifactOrbit } from './prototype-archive/ArtifactOrbit'
import '../styles/prototype-archive.css'

export function PrototypeArchive() {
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
      className={`pa${reducedMotion ? ' pa--reduced' : ''}`}
      id="prototype-archive"
      aria-labelledby="prototype-archive-heading"
      tabIndex={-1}
    >
      <div className="pa__atmosphere" aria-hidden="true">
        <div className="pa__atmosphere-warm" />
        <div className="pa__atmosphere-paper" />
        <div className="pa__atmosphere-grain" />
      </div>

      <div className="pa__shell">
        <header className="pa__intro">
          <div
            className={`pa__interlude-mark${headingEntered || reducedMotion ? ' is-entered' : ''}`}
          >
            <span className="pa__interlude-eyebrow">{ARCHIVE_IDENTITY.eyebrow}</span>
            <h2 className="pa__interlude-title" id="prototype-archive-heading">
              {ARCHIVE_IDENTITY.title}
            </h2>
          </div>

          <p className="pa__intro-text">{ARCHIVE_IDENTITY.intro}</p>
          <p className="pa__intro-note">{ARCHIVE_IDENTITY.note}</p>
        </header>

        <ArtifactOrbit reducedMotion={reducedMotion} />
      </div>

      <ArchiveClosing reducedMotion={reducedMotion} />
    </section>
  )
}
