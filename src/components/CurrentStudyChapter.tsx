import { useEffect, useRef, useState } from 'react'
import { ChapterResolution } from './current-study/ChapterResolution'
import { EmotionBranchExplorer } from './current-study/EmotionBranchExplorer'
import { ExperimentComparison } from './current-study/ExperimentComparison'
import { ResearchPipeline } from './current-study/ResearchPipeline'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import '../styles/current-study.css'

export function CurrentStudyChapter() {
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
      className={`cs${reducedMotion ? ' cs--reduced' : ''}`}
      id="current-study"
      aria-labelledby="current-study-heading"
      tabIndex={-1}
    >
      <div className="cs__atmosphere" aria-hidden="true">
        <div className="cs__atmosphere-warm" />
        <div className="cs__atmosphere-teal" />
        <div className="cs__atmosphere-paper" />
        <div className="cs__atmosphere-vignette" />
        <div className="cs__atmosphere-grain" />
      </div>

      <div className="cs__shell">
        <header className="cs__intro">
          <div
            className={`cs__chapter-mark${headingEntered || reducedMotion ? ' is-entered' : ''}`}
            aria-label="Chapter 03. The Current Study"
          >
            <div className="cs__chapter-veil" aria-hidden="true" />
            <div className="cs__chapter-kicker">
              <span className="cs__chapter-line" aria-hidden="true">
                <span className="cs__chapter-line-bar" />
                <span className="cs__chapter-line-dot" />
              </span>
              <span className="cs__chapter-eyebrow">CHAPTER 03 · THE CURRENT STUDY</span>
            </div>
            <p className="cs__chapter-title">MAKING THE QUESTION PLAYABLE</p>
          </div>

          <h2 className="cs__headline" id="current-study-heading">
            How do you test whether a game world has truly listened?
          </h2>

          <div className="cs__lede">
            <p>
              I built a bounded game system in which player expression could be interpreted,
              enter an NPC’s decision logic, and change what happened next.
            </p>
            <p className="cs__lede-support">
              The aim was not to make NPCs speak without limits. It was to investigate whether
              AI interpretation could become part of an authored, testable game system.
            </p>
          </div>
        </header>

        <div className="cs__scenes">
          <article className="cs-scene cs-scene--pipeline" aria-labelledby="cs-scene-pipeline">
            <ResearchPipeline reducedMotion={reducedMotion} />
          </article>

          <article className="cs-scene cs-scene--explorer">
            <EmotionBranchExplorer reducedMotion={reducedMotion} />
          </article>

          <article className="cs-scene cs-scene--experiment" aria-labelledby="cs-scene-experiment">
            <ExperimentComparison reducedMotion={reducedMotion} />
          </article>

          <article className="cs-scene cs-scene--resolution">
            <ChapterResolution reducedMotion={reducedMotion} />
          </article>
        </div>
      </div>
    </section>
  )
}
