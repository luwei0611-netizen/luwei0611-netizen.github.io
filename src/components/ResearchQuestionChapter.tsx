import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChapterNavigation } from './ChapterNavigation'
import '../styles/research-question.css'

type WorldState = 'scripted' | 'responsive'

const SCRIPTED_IMAGE = '/images/research/question/question-scripted-world.png'
const RESPONSIVE_IMAGE = '/images/research/question/question-responsive-world.png'

const SCRIPTED_NODES = [
  { id: 'trigger', label: 'TRIGGER', symbol: 'trigger' as const },
  { id: 'logic', label: 'FIXED NPC LOGIC', symbol: 'fixed' as const },
  { id: 'consequence', label: 'PREDETERMINED CONSEQUENCE', symbol: 'fixedEnd' as const },
]

const RESPONSIVE_NODES = [
  { id: 'expression', label: 'PLAYER EXPRESSION', symbol: 'wave' as const },
  { id: 'emotion', label: 'EMOTION INTERPRETATION', symbol: 'layered' as const },
  { id: 'decision', label: 'NPC DECISION', symbol: 'branch' as const },
  { id: 'consequence', label: 'GAME CONSEQUENCE', symbol: 'world' as const },
]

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

type PathSymbolType =
  | 'trigger'
  | 'fixed'
  | 'fixedEnd'
  | 'wave'
  | 'layered'
  | 'branch'
  | 'world'

function PathSymbol({ type }: { type: PathSymbolType }) {
  switch (type) {
    case 'trigger':
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true" className="rq-path__symbol">
          <circle cx="16" cy="16" r="5" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <path d="M16 4v4M16 24v4M4 16h4M24 16h4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      )
    case 'fixed':
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true" className="rq-path__symbol">
          <rect x="7" y="10" width="18" height="12" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <path d="M11 16h10M11 20h6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      )
    case 'fixedEnd':
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true" className="rq-path__symbol">
          <path d="M6 16h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="24" cy="16" r="4" fill="none" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      )
    case 'wave':
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true" className="rq-path__symbol">
          <path
            d="M4 16c2.5-6 5-6 7.5 0s5 6 7.5 0 5-6 7.5 0"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      )
    case 'layered':
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true" className="rq-path__symbol">
          <circle cx="16" cy="16" r="8" fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.45" />
          <circle cx="16" cy="16" r="5" fill="none" stroke="currentColor" strokeWidth="1.3" opacity="0.75" />
          <circle cx="16" cy="16" r="2.2" fill="currentColor" />
          <path d="M6 10l4 3M26 10l-4 3M6 22l4-3M26 22l-4-3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      )
    case 'branch':
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true" className="rq-path__symbol">
          <path
            d="M6 16h8M14 16l8-7M14 16l8 7"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="24" cy="9" r="2" fill="currentColor" />
          <circle cx="24" cy="23" r="2" fill="currentColor" opacity="0.55" />
        </svg>
      )
    case 'world':
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true" className="rq-path__symbol">
          <path d="M5 18h10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="22" cy="16" r="6" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <path d="M17 16h10M22 11c2 1.6 2 7.4 0 10M22 11c-2 1.6-2 7.4 0 10" fill="none" stroke="currentColor" strokeWidth="1.1" />
        </svg>
      )
    default:
      return null
  }
}

function SystemPath({
  world,
  reducedMotion,
  activating,
}: {
  world: WorldState
  reducedMotion: boolean
  activating: boolean
}) {
  const nodes = world === 'scripted' ? SCRIPTED_NODES : RESPONSIVE_NODES

  return (
    <div
      className={`rq-path rq-path--${world}${activating ? ' is-activating' : ''}${reducedMotion ? ' is-reduced' : ''}`}
      aria-live="polite"
    >
      <p className="rq-path__eyebrow">System path</p>
      <ol className="rq-path__list">
        {nodes.map((node, index) => (
          <li
            key={`${world}-${node.id}`}
            className="rq-path__node"
            style={
              reducedMotion || world === 'scripted'
                ? undefined
                : { animationDelay: `${0.35 + index * 0.18}s` }
            }
          >
            <span className="rq-path__icon">
              <PathSymbol type={node.symbol} />
            </span>
            <span className="rq-path__label">{node.label}</span>
            {index < nodes.length - 1 ? (
              <span className="rq-path__connector" aria-hidden="true">
                →
              </span>
            ) : null}
          </li>
        ))}
      </ol>
    </div>
  )
}

function WorldOverlay({
  world,
  preview,
}: {
  world: WorldState
  preview: WorldState | null
}) {
  const emphasizeScripted =
    world === 'scripted' || preview === 'scripted'
  const emphasizeResponsive =
    world === 'responsive' || preview === 'responsive'

  return (
    <svg
      className={`rq-overlay${emphasizeScripted && world === 'scripted' ? ' rq-overlay--scripted-emph' : ''}${emphasizeResponsive && world === 'responsive' ? ' rq-overlay--responsive-emph' : ''}${preview === 'responsive' && world === 'scripted' ? ' rq-overlay--preview-responsive' : ''}${preview === 'scripted' && world === 'responsive' ? ' rq-overlay--preview-scripted' : ''}`}
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {/* Dormant / fixed path — scripted */}
      <g className="rq-overlay__scripted-paths">
        <path
          className="rq-overlay__path rq-overlay__path--fixed"
          d="M780 720 C820 620, 880 520, 980 430 C1050 370, 1140 320, 1220 280"
          fill="none"
          strokeWidth="2.2"
        />
        <circle className="rq-overlay__node rq-overlay__node--dormant" cx="780" cy="720" r="5" />
        <circle className="rq-overlay__node rq-overlay__node--dormant" cx="980" cy="430" r="4.5" />
        <circle className="rq-overlay__node rq-overlay__node--dormant" cx="1220" cy="280" r="5" />
      </g>

      {/* Activated responsive signal path */}
      <g className="rq-overlay__responsive-paths">
        <path
          className="rq-overlay__path rq-overlay__path--signal"
          d="M790 730 C860 640, 940 540, 1040 440 C1120 370, 1220 310, 1320 250"
          fill="none"
          strokeWidth="2.6"
        />
        <path
          className="rq-overlay__path rq-overlay__path--branch"
          d="M1040 440 C1100 480, 1180 500, 1260 470"
          fill="none"
          strokeWidth="1.8"
        />
        <path
          className="rq-overlay__path rq-overlay__path--branch"
          d="M1040 440 C1080 390, 1160 360, 1240 340"
          fill="none"
          strokeWidth="1.8"
        />
        <circle className="rq-overlay__node rq-overlay__node--lit rq-overlay__node--lit-1" cx="790" cy="730" r="6" />
        <circle className="rq-overlay__node rq-overlay__node--lit rq-overlay__node--lit-2" cx="1040" cy="440" r="5.5" />
        <circle className="rq-overlay__node rq-overlay__node--lit rq-overlay__node--lit-3" cx="1260" cy="470" r="4.5" />
        <circle className="rq-overlay__node rq-overlay__node--lit rq-overlay__node--lit-4" cx="1240" cy="340" r="4.5" />
        <circle className="rq-overlay__node rq-overlay__node--world" cx="1320" cy="250" r="7" />
      </g>
    </svg>
  )
}

export function ResearchQuestionChapter() {
  const reducedMotion = usePrefersReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const [world, setWorld] = useState<WorldState>('scripted')
  const [preview, setPreview] = useState<WorldState | null>(null)
  const [activating, setActivating] = useState(false)
  const [hasActivatedResponsive, setHasActivatedResponsive] = useState(false)
  const [headingEntered, setHeadingEntered] = useState(false)
  const [imagesReady, setImagesReady] = useState(false)
  const tabId = useId()
  const activateTimer = useRef<number | null>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setHeadingEntered(true)
          if (!imagesReady) {
            ;[SCRIPTED_IMAGE, RESPONSIVE_IMAGE].forEach((src) => {
              const img = new Image()
              img.src = src
            })
            setImagesReady(true)
          }
        }
      },
      { rootMargin: '200px 0px', threshold: 0.08 },
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [imagesReady])

  useEffect(() => {
    return () => {
      if (activateTimer.current) window.clearTimeout(activateTimer.current)
    }
  }, [])

  const selectWorld = useCallback(
    (next: WorldState) => {
      if (next === world && !activating) return

      setPreview(null)

      if (activateTimer.current) {
        window.clearTimeout(activateTimer.current)
        activateTimer.current = null
      }

      if (reducedMotion) {
        setWorld(next)
        setActivating(false)
        if (next === 'responsive') setHasActivatedResponsive(true)
        return
      }

      setActivating(true)
      setWorld(next)

      if (next === 'responsive') {
        setHasActivatedResponsive(true)
        activateTimer.current = window.setTimeout(() => {
          setActivating(false)
          activateTimer.current = null
        }, 1500)
      } else {
        activateTimer.current = window.setTimeout(() => {
          setActivating(false)
          activateTimer.current = null
        }, 1000)
      }
    },
    [activating, reducedMotion, world],
  )

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, target: WorldState) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault()
      selectWorld(target === 'scripted' ? 'responsive' : 'scripted')
    }
    if (event.key === 'Home') {
      event.preventDefault()
      selectWorld('scripted')
    }
    if (event.key === 'End') {
      event.preventDefault()
      selectWorld('responsive')
    }
  }

  const isResponsive = world === 'responsive'

  return (
    <section
      ref={sectionRef}
      className={`rq${isResponsive ? ' rq--responsive' : ' rq--scripted'}${activating ? ' rq--activating' : ''}${reducedMotion ? ' rq--reduced' : ''}`}
      id="vision"
      aria-labelledby="vision-heading"
      tabIndex={-1}
    >
      <div className="rq__atmosphere" aria-hidden="true">
        <div className="rq__atmosphere-warm" />
        <div className="rq__atmosphere-teal" />
        <div className="rq__atmosphere-vignette" />
      </div>

      <div className="rq__shell">
        <div className="rq__intro">
          <header
            className={`rq__chapter-mark${headingEntered || reducedMotion ? ' is-entered' : ''}`}
            aria-label="Chapter 02. The Question Becomes a System"
          >
            <div className="rq__chapter-veil" aria-hidden="true" />
            <div className="rq__chapter-kicker">
              <span className="rq__chapter-line" aria-hidden="true">
                <span className="rq__chapter-line-bar" />
                <span className="rq__chapter-line-dot" />
              </span>
              <span className="rq__chapter-num">CHAPTER 02</span>
            </div>
            <p className="rq__chapter-title">THE QUESTION BECOMES A SYSTEM</p>
          </header>

          <h2 className="rq__headline" id="vision-heading">
            <span>WHEN DOES A GAME WORLD</span>
            <span>BEGIN TO LISTEN?</span>
          </h2>

          <div className="rq__copy">
            <p className="rq__lead">
              Most game characters can speak.
              <br />
              But their decisions rarely depend on
              <br />
              what the player is actually expressing.
            </p>
            <p className="rq__body">
              My research asks what changes when a player’s expression
              becomes part of the game state—and when that interpretation
              can alter an NPC’s decision and the consequence that follows.
            </p>
            <p className="rq__human">
              <span className="rq__human-soft">The technical mechanism interprets emotion.</span>
              <span className="rq__human-strong">
                The human question is whether the player feels
                that the world has truly listened.
              </span>
            </p>
          </div>
        </div>

        <div className="rq__stage">
          <div
            className="rq__toggle"
            role="tablist"
            aria-label="World system state"
          >
            <button
              type="button"
              role="tab"
              id={`${tabId}-scripted`}
              aria-selected={world === 'scripted'}
              aria-controls={`${tabId}-panel`}
              tabIndex={world === 'scripted' ? 0 : -1}
              className={`rq__toggle-btn${world === 'scripted' ? ' is-active' : ''}`}
              onClick={() => selectWorld('scripted')}
              onMouseEnter={() => setPreview('scripted')}
              onMouseLeave={() => setPreview(null)}
              onFocus={() => setPreview('scripted')}
              onBlur={() => setPreview(null)}
              onKeyDown={(event) => onTabKeyDown(event, 'scripted')}
            >
              SCRIPTED WORLD
            </button>
            <button
              type="button"
              role="tab"
              id={`${tabId}-responsive`}
              aria-selected={world === 'responsive'}
              aria-controls={`${tabId}-panel`}
              tabIndex={world === 'responsive' ? 0 : -1}
              className={`rq__toggle-btn${world === 'responsive' ? ' is-active' : ''}`}
              onClick={() => selectWorld('responsive')}
              onMouseEnter={() => setPreview('responsive')}
              onMouseLeave={() => setPreview(null)}
              onFocus={() => setPreview('responsive')}
              onBlur={() => setPreview(null)}
              onKeyDown={(event) => onTabKeyDown(event, 'responsive')}
            >
              RESPONSIVE WORLD
            </button>
          </div>

          <div
            className="rq__visual"
            id={`${tabId}-panel`}
            role="tabpanel"
            aria-labelledby={
              world === 'scripted' ? `${tabId}-scripted` : `${tabId}-responsive`
            }
          >
            <div className="rq__visual-frame">
              <div className="rq__layers" data-world={world} data-preview={preview ?? ''}>
                <div className="rq__layer rq__layer--scripted" aria-hidden={isResponsive}>
                  <img
                    src={SCRIPTED_IMAGE}
                    alt=""
                    className="rq__image"
                    decoding="async"
                  />
                  <div className="rq__layer-tint rq__layer-tint--scripted" />
                  <div className="rq__layer-vignette" />
                </div>
                <div className="rq__layer rq__layer--responsive" aria-hidden={!isResponsive}>
                  <img
                    src={RESPONSIVE_IMAGE}
                    alt=""
                    className="rq__image"
                    decoding="async"
                  />
                  <div className="rq__layer-tint rq__layer-tint--responsive" />
                  <div className="rq__layer-glow" />
                </div>
                <div className="rq__signal" aria-hidden="true" />
                <WorldOverlay world={world} preview={preview} />
              </div>

              <div className="rq__visual-scrim" aria-hidden="true" />

              <p className="rq__state-desc">
                {world === 'scripted' ? (
                  <>
                    A world may offer dialogue and apparent choices
                    <br />
                    while its NPC logic and consequences remain predetermined.
                  </>
                ) : (
                  <>
                    The player’s expression becomes part of the game state—
                    <br />
                    interpreted, connected to NPC decision logic,
                    <br />
                    and allowed to influence what happens next.
                  </>
                )}
              </p>

              <SystemPath
                world={world}
                reducedMotion={reducedMotion}
                activating={activating && world === 'responsive'}
              />
            </div>
          </div>
        </div>

        <AnimatePresence>
          {hasActivatedResponsive ? (
            <motion.div
              className="rq__conclusion"
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reducedMotion ? 0.2 : 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="rq__conclusion-lines">
                <span>One player.</span>
                <span>Two ways for a world to respond.</span>
                <span>A different sense of influence.</span>
              </p>
              <p className="rq__conclusion-bridge">
                To investigate this question,
                <br />
                I built a playable system and studied how players experienced it.
              </p>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <ChapterNavigation
          variant="dark"
          reducedMotion={reducedMotion}
          currentStep="02"
          previous={{
            label: 'RETURN TO THE ORIGIN',
            descriptor: 'Chapter 01 · From Words to Worlds',
            href: '#origin',
            ariaLabel: 'Return to Chapter 01, From Words to Worlds',
          }}
          next={{
            label: 'ENTER THE CURRENT STUDY',
            descriptor: 'From research question to empirical study',
            href: '#current-study',
            ariaLabel: 'Continue to Chapter 03, Current Study',
          }}
        />
      </div>
    </section>
  )
}
