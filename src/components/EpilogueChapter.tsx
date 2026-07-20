import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, type Variants } from 'framer-motion'
import {
  EPILOGUE_IDENTITY,
  IDENTITY_POINTS,
  PROFILE_ASSETS,
} from '../data/profile'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { EpilogueConstellation } from './profile/EpilogueConstellation'
import { EpilogueCursorLight } from './profile/EpilogueCursorLight'
import { EpilogueNavigation } from './profile/EpilogueNavigation'
import { PortraitReveal } from './profile/PortraitReveal'
import '../styles/profile.css'

function useFinePointer() {
  const [fine, setFine] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(hover: hover) and (pointer: fine)')
    const update = () => setFine(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  return fine
}

export function EpilogueChapter() {
  const reducedMotion = usePrefersReducedMotion()
  const motionReduced = useReducedMotion()
  const finePointer = useFinePointer()
  const sectionRef = useRef<HTMLElement>(null)
  const [headingEntered, setHeadingEntered] = useState(false)
  const [sceneEntered, setSceneEntered] = useState(false)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const headingObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setHeadingEntered(true)
      },
      { threshold: 0.12, rootMargin: '80px 0px' },
    )

    const sceneObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setSceneEntered(true)
      },
      { threshold: 0.2 },
    )

    headingObserver.observe(section)
    const visual = section.querySelector('.ep__visual')
    if (visual) sceneObserver.observe(visual)

    return () => {
      headingObserver.disconnect()
      sceneObserver.disconnect()
    }
  }, [])

  const entered = headingEntered || reducedMotion
  const visualEntered = sceneEntered || reducedMotion

  const copyItem: Variants = motionReduced
    ? { hidden: { opacity: 1, y: 0 }, visible: { opacity: 1, y: 0 } }
    : {
        hidden: { opacity: 0, y: 14 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
        },
      }

  return (
    <section
      ref={sectionRef}
      className={`ep${reducedMotion ? ' ep--reduced' : ''}`}
      id="profile"
      aria-labelledby="epilogue-heading"
      tabIndex={-1}
    >
      <div className="ep__atmosphere" aria-hidden="true">
        <div className="ep__atmosphere-warm" />
        <div className="ep__atmosphere-teal" />
        <div className="ep__atmosphere-paper" />
        <div className="ep__atmosphere-horizon" />
        <div className="ep__atmosphere-grain" />
        <EpilogueConstellation reducedMotion={reducedMotion} />
      </div>

      <EpilogueCursorLight enabled={finePointer && !reducedMotion} sectionRef={sectionRef} />

      <div className="ep__shell">
        <div className="ep__layout">
          <motion.div
            className="ep__narrative"
            initial={motionReduced ? false : 'hidden'}
            animate={entered ? 'visible' : 'hidden'}
            variants={
              motionReduced
                ? undefined
                : {
                    hidden: {},
                    visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
                  }
            }
          >
            <header className="ep__intro">
              <div
                className={`ep__chapter-mark${entered ? ' is-entered' : ''}`}
                aria-label="Epilogue. The Person Behind the System"
              >
                <div className="ep__chapter-kicker">
                  <span className="ep__chapter-line" aria-hidden="true">
                    <span className="ep__chapter-line-bar" />
                    <span className="ep__chapter-line-dot" />
                  </span>
                  <span className="ep__chapter-eyebrow">{EPILOGUE_IDENTITY.eyebrow}</span>
                </div>
                <p className="ep__chapter-title">{EPILOGUE_IDENTITY.title}</p>
              </div>

              <h2 className="ep__headline" id="epilogue-heading">
                {EPILOGUE_IDENTITY.headline.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </h2>
            </header>

            <div className="ep__body">
              {EPILOGUE_IDENTITY.support.map((paragraph) => (
                <motion.p key={paragraph} variants={copyItem} className="ep__paragraph">
                  {paragraph}
                </motion.p>
              ))}
            </div>

            <motion.ul className="ep__identity" variants={copyItem}>
              {IDENTITY_POINTS.map((point) => (
                <li key={point.id} className="ep__identity-item">
                  <span className="ep__identity-label">{point.label}</span>
                  <span className="ep__identity-note">{point.note}</span>
                </li>
              ))}
            </motion.ul>

            <motion.div className="ep__actions" variants={copyItem}>
              <a
                className="ep__cta ep__cta--primary"
                href={PROFILE_ASSETS.cvPdf}
                download={PROFILE_ASSETS.cvDownloadName}
                target="_blank"
                rel="noopener noreferrer"
              >
                DOWNLOAD ACADEMIC CV
              </a>
              <a
                className="ep__cta ep__cta--secondary"
                href="mailto:522903274@qq.com"
              >
                START A CONVERSATION
              </a>
            </motion.div>

            <motion.div className="ep__closing" variants={copyItem}>
              <p>{EPILOGUE_IDENTITY.closing[0]}</p>
              <p className="ep__closing-accent">{EPILOGUE_IDENTITY.closing[1]}</p>
            </motion.div>
          </motion.div>

          <div className="ep__visual">
            <PortraitReveal entered={visualEntered} />
          </div>
        </div>
      </div>

      <EpilogueNavigation reducedMotion={reducedMotion} />
    </section>
  )
}
