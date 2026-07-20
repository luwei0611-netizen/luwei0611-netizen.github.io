import { useEffect, useRef, useState } from 'react'
import { APPRAISAL_STAGES } from '../../data/findings'
import { RepairExploitationLoop } from './RepairExploitationLoop'

type PlayerAppraisalPathProps = {
  reducedMotion: boolean
}

export function PlayerAppraisalPath({ reducedMotion }: PlayerAppraisalPathProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const stageRefs = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    const observers: IntersectionObserver[] = []

    stageRefs.current.forEach((el, index) => {
      if (!el) return
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry?.isIntersecting) setActiveIndex(index)
        },
        { threshold: 0.45, rootMargin: '-10% 0px -35% 0px' },
      )
      observer.observe(el)
      observers.push(observer)
    })

    return () => observers.forEach((o) => o.disconnect())
  }, [])

  return (
    <article
      className="fd-scene fd-scene--appraisal"
      aria-labelledby="fd-appraisal-heading"
    >
      <header className="fd-scene__header">
        <p className="fd-scene__label">HOW PLAYERS JUDGED THE SYSTEM</p>
        <h3 className="fd-scene__title" id="fd-appraisal-heading">
          The player appraisal path
        </h3>
      </header>

      <div className="fd-appraisal__layout">
        <ol className="fd-appraisal__path">
          {APPRAISAL_STAGES.map((stage, index) => {
            const isActive = index <= activeIndex || reducedMotion
            const isCurrent = index === activeIndex
            return (
              <li
                key={stage.id}
                ref={(el) => {
                  stageRefs.current[index] = el
                }}
                className={[
                  'fd-appraisal__stage',
                  stage.isCentral ? 'fd-appraisal__stage--central' : '',
                  isActive ? 'is-visible' : '',
                  isCurrent ? 'is-current' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                <div className="fd-appraisal__marker" aria-hidden="true">
                  <span className="fd-appraisal__index">{stage.index}</span>
                  <span className="fd-appraisal__connector" />
                </div>
                <div className="fd-appraisal__content">
                  <h4 className="fd-appraisal__stage-title">{stage.title}</h4>
                  <p className="fd-appraisal__finding">{stage.finding}</p>
                  {stage.detail && <p className="fd-appraisal__detail">{stage.detail}</p>}
                  {stage.bullets && (
                    <ul className="fd-appraisal__bullets">
                      {stage.bullets.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                  {stage.excerpt && (
                    <blockquote className="fd-appraisal__excerpt">{stage.excerpt}</blockquote>
                  )}
                  {stage.counterpoint && (
                    <p className="fd-appraisal__counterpoint">{stage.counterpoint}</p>
                  )}
                  {stage.tags && (
                    <div className="fd-appraisal__tags">
                      {stage.tags.map((tag) => (
                        <span key={tag} className="fd-appraisal__tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </li>
            )
          })}
        </ol>

        <RepairExploitationLoop />
      </div>
    </article>
  )
}
