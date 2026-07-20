import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type RefObject,
} from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import {
  ORIGIN_FINALE,
  ORIGIN_INTRO,
  ORIGIN_STAGES,
  progressForStage,
  stageFromProgress,
  type OriginStage,
  type OriginStageId,
} from '../data/originStages'
import { ChapterNavigation } from './ChapterNavigation'
import { MemoryConstellation } from './origin/MemoryConstellation'
import { OriginCursorLight } from './origin/OriginCursorLight'
import { OriginLightField } from './origin/OriginLightField'
import '../styles/origin.css'

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  return reduced
}

function useIsCompact() {
  const [compact, setCompact] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(max-width: 768px)')
    const update = () => setCompact(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  return compact
}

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

function resolveStage(progress: number): OriginStageId {
  const phase = stageFromProgress(progress)
  return phase === 'intro' ? 'observe' : phase
}

const ORIGIN_CHAPTER_NAV = {
  previous: {
    label: 'BACK TO THE PROLOGUE',
    descriptor: 'Homepage · Human-Centred AI-Native Games',
    href: '#home',
    ariaLabel: 'Return to the homepage prologue',
  },
  next: {
    label: 'CONTINUE TO THE QUESTION',
    descriptor: 'Chapter 02 · The Question Becomes a System',
    href: '#vision',
    ariaLabel: 'Continue to Chapter 02, The Question Becomes a System',
  },
} as const

function ChapterHeading({ entered }: { entered: boolean }) {
  return (
    <header
      className={`origin__chapter-mark${entered ? ' is-entered' : ''}`}
      aria-label={`${ORIGIN_INTRO.chapter}. ${ORIGIN_INTRO.title}`}
    >
      <div className="origin__chapter-veil" aria-hidden="true" />
      <div className="origin__chapter-kicker">
        <span className="origin__chapter-line" aria-hidden="true">
          <span className="origin__chapter-line-bar" />
          <span className="origin__chapter-line-dot" />
        </span>
        <span className="origin__chapter-num">{ORIGIN_INTRO.chapter}</span>
      </div>
      <p className="origin__chapter-title">{ORIGIN_INTRO.title}</p>
    </header>
  )
}

function StageNarrative({ stage }: { stage: OriginStage }) {
  return (
    <div className="origin__stage-copy">
      <p className="origin__stage-index">{stage.index}</p>
      <h2 className="origin__stage-title">{stage.title}</h2>
      <p className="origin__stage-descriptor">{stage.descriptor}</p>
      {stage.detail ? <p className="origin__stage-detail">{stage.detail}</p> : null}
      <p className="origin__stage-tagline">{stage.tagline}</p>
      <div className="origin__stage-text">
        {stage.copy.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
      {stage.emphasised && (
        <div className="origin__stage-emphasised">
          {stage.emphasised.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      )}
      {stage.academicLines && (
        <p className="origin__grounding">
          {stage.academicLines[0]}
          <br />
          {stage.academicLines[1]}
        </p>
      )}
      {stage.transition.length > 0 && (
        <div className="origin__stage-transition">
          {stage.transition.map((line) => (
            <p key={line}>{line}</p>
          ))}
          {stage.transitionQuestion ? (
            <p className="origin__stage-question">{stage.transitionQuestion}</p>
          ) : null}
        </div>
      )}
      <p className="origin__stage-concept">{stage.concept}</p>
    </div>
  )
}

function OriginConclusion() {
  return (
    <div className="origin__conclusion" id="origin-conclusion">
      <div className="origin__finale origin__finale--flow">
        <div className="origin__finale-paths">
          {ORIGIN_FINALE.paths.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        <p className="origin__convergence">
          {ORIGIN_FINALE.convergence.map((line) => (
            <span key={line} className="origin__convergence-line">
              {line}
            </span>
          ))}
        </p>
        <p className="origin__closing">
          {ORIGIN_FINALE.closing.map((line) => (
            <span key={line} className="origin__closing-line">
              {line}
            </span>
          ))}
        </p>
      </div>
    </div>
  )
}

function OriginChapterNav({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <ChapterNavigation
      variant="dark"
      reducedMotion={reducedMotion}
      currentStep="01"
      className="origin__end-nav"
      previous={ORIGIN_CHAPTER_NAV.previous}
      next={ORIGIN_CHAPTER_NAV.next}
    />
  )
}

function StageNavButton({
  stage,
  isActive,
  onJump,
  onHover,
}: {
  stage: OriginStage
  isActive: boolean
  onJump: (id: OriginStageId) => void
  onHover: (id: OriginStageId | null) => void
}) {
  return (
    <li>
      <button
        type="button"
        className={`origin__progress-btn${isActive ? ' is-active' : ''}`}
        onClick={() => onJump(stage.id)}
        onMouseEnter={() => onHover(stage.id)}
        onMouseLeave={() => onHover(null)}
        onFocus={() => onHover(stage.id)}
        onBlur={() => onHover(null)}
        aria-current={isActive ? 'step' : undefined}
        aria-label={stage.ariaLabel}
      >
        <span className="origin__progress-index">{stage.index}</span>
        <span className="origin__progress-copy">
          <span className="origin__progress-label">{stage.title}</span>
          <span className="origin__progress-desc">{stage.navDescriptor}</span>
        </span>
        <span className="origin__progress-marker" aria-hidden="true" />
      </button>
    </li>
  )
}

export function OriginChapter() {
  const reducedMotion = usePrefersReducedMotion()
  const compact = useIsCompact()
  const finePointer = useFinePointer()
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)
  const [inView, setInView] = useState(true)
  const [hoverStage, setHoverStage] = useState<OriginStageId | null>(null)
  const [chapterEntered, setChapterEntered] = useState(false)

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  })

  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    setProgress(value)
  })

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting)
        if (entry.isIntersecting) {
          setChapterEntered(true)
        }
      },
      { threshold: 0.12 },
    )
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  const phase = stageFromProgress(progress)
  const activeStageId = resolveStage(progress)
  const showIntro = phase === 'intro'
  const showVideo = activeStageId === 'build'
  const activeStage =
    ORIGIN_STAGES.find((stage) => stage.id === activeStageId) ?? ORIGIN_STAGES[0]
  const cursorEnabled = finePointer && !reducedMotion && !compact

  const jumpToStage = useCallback(
    (id: OriginStageId) => {
      const track = trackRef.current
      if (!track) return
      const rect = track.getBoundingClientRect()
      const absoluteTop = window.scrollY + rect.top
      const scrollable = Math.max(track.offsetHeight - window.innerHeight, 1)
      const target = absoluteTop + progressForStage(id) * scrollable
      window.scrollTo({
        top: target,
        behavior: reducedMotion ? 'auto' : 'smooth',
      })
    },
    [reducedMotion],
  )

  if (reducedMotion || compact) {
    return (
      <OriginStatic
        reducedMotion={reducedMotion}
        sectionRef={sectionRef}
        compact={compact}
      />
    )
  }

  return (
    <section
      ref={sectionRef}
      className="origin"
      id="origin"
      aria-label="Chapter 01 — From words to worlds"
    >
      <div className="origin__atmosphere" aria-hidden="true">
        <div className="origin__atmosphere-warm" />
        <div className="origin__atmosphere-teal" />
        <div className="origin__atmosphere-vignette" />
        <div className="origin__atmosphere-grain" />
      </div>

      <OriginLightField active={inView} reducedMotion={false} compact={false} />
      <OriginCursorLight enabled={cursorEnabled} sectionRef={sectionRef} />

      <div className="origin__bridge" aria-hidden="true" />

      <div className="origin__track" ref={trackRef}>
        <div className="origin__sticky">
          <div className="origin__layout">
            <div className="origin__col-left">
              <ChapterHeading entered={chapterEntered || reducedMotion} />

              <div className="origin__narrative">
                <div className="origin__narrative-veil" aria-hidden="true" />
                <AnimatePresence mode="wait">
                  {showIntro && (
                    <motion.div
                      key="intro"
                      className="origin__intro"
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p className="origin__statement">
                        {ORIGIN_INTRO.statement.map((line) => (
                          <span key={line} className="origin__statement-line">
                            {line}
                          </span>
                        ))}
                      </p>
                    </motion.div>
                  )}

                  {!showIntro && (
                    <motion.div
                      key={activeStage.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -14 }}
                      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <StageNarrative stage={activeStage} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="origin__center">
              <MemoryConstellation
                stage={activeStageId}
                reducedMotion={false}
                inView={inView}
                previewPulse={Boolean(hoverStage)}
                showVideo={showVideo}
              />
            </div>

            <nav className="origin__progress" aria-label="Origin chapter stages">
              <ol className="origin__progress-list">
                {ORIGIN_STAGES.map((stage) => (
                  <StageNavButton
                    key={stage.id}
                    stage={stage}
                    isActive={
                      stage.id === activeStageId ||
                      (showIntro && stage.id === 'observe')
                    }
                    onJump={jumpToStage}
                    onHover={setHoverStage}
                  />
                ))}
              </ol>
            </nav>
          </div>
        </div>
      </div>

      <OriginConclusion />
      <OriginChapterNav reducedMotion={reducedMotion} />
    </section>
  )
}

function OriginStatic({
  reducedMotion,
  sectionRef,
  compact,
}: {
  reducedMotion: boolean
  sectionRef: RefObject<HTMLElement | null>
  compact: boolean
}) {
  const [active, setActive] = useState<OriginStageId>('observe')

  return (
    <section
      ref={sectionRef}
      className="origin origin--static"
      id="origin"
      aria-label="Chapter 01 — From words to worlds"
    >
      <div className="origin__atmosphere" aria-hidden="true">
        <div className="origin__atmosphere-warm" />
        <div className="origin__atmosphere-teal" />
        <div className="origin__atmosphere-vignette" />
        <div className="origin__atmosphere-grain" />
      </div>

      <OriginLightField
        active={!reducedMotion}
        reducedMotion={reducedMotion}
        compact={compact}
      />

      <div className="origin__static-inner">
        <header className="origin__static-header">
          <ChapterHeading entered />
          <p className="origin__statement">
            {ORIGIN_INTRO.statement.map((line) => (
              <span key={line} className="origin__statement-line">
                {line}
              </span>
            ))}
          </p>
        </header>

        <nav className="origin__progress origin__progress--horizontal" aria-label="Origin stages">
          <ol className="origin__progress-list">
            {ORIGIN_STAGES.map((stage) => (
              <StageNavButton
                key={stage.id}
                stage={stage}
                isActive={active === stage.id}
                onJump={(id) => {
                  setActive(id)
                  document
                    .getElementById(`origin-${id}`)
                    ?.scrollIntoView({
                      behavior: reducedMotion ? 'auto' : 'smooth',
                      block: 'start',
                    })
                }}
                onHover={() => undefined}
              />
            ))}
          </ol>
        </nav>

        {ORIGIN_STAGES.map((stage) => (
          <article
            key={stage.id}
            className="origin__static-stage"
            id={`origin-${stage.id}`}
          >
            <StageNarrative stage={stage} />
            <div className="origin__static-visual">
              <MemoryConstellation
                stage={stage.id}
                reducedMotion
                inView
                previewPulse={false}
                showVideo={stage.id === 'build'}
              />
            </div>
          </article>
        ))}
      </div>

      <OriginConclusion />
      <OriginChapterNav reducedMotion={reducedMotion} />
    </section>
  )
}
