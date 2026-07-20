import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type PointerEvent,
} from 'react'
import { motion, type Variants } from 'framer-motion'
import { HeroReveal, type HeroRevealHandle } from './HeroReveal'
import { Navigation } from './Navigation'
import '../styles/hero.css'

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

function useIsTouchDevice() {
  const [isTouch, setIsTouch] = useState(false)

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    const update = () => setIsTouch(!finePointer.matches)
    update()
    finePointer.addEventListener('change', update)
    return () => finePointer.removeEventListener('change', update)
  }, [])

  return isTouch
}

function isInteractiveTarget(target: EventTarget | null) {
  if (!(target instanceof Element)) return false
  return Boolean(
    target.closest(
      'a, button, input, textarea, select, summary, [role="button"], [role="link"], [role="menuitem"], [contenteditable="true"]',
    ),
  )
}

const worldVariants: Variants = {
  hidden: { opacity: 0, scale: 1.02 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.95, ease: [0.22, 1, 0.36, 1] },
  },
}

const copyContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.32,
      staggerChildren: 0.08,
    },
  },
}

const copyItem: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
}

const headlineContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.42,
      staggerChildren: 0.1,
    },
  },
}

const headlineLine: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
}

const scrollCueVariants: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { delay: 1.35, duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
}

export function Hero() {
  const reducedMotion = usePrefersReducedMotion()
  const isTouch = useIsTouchDevice()
  const revealRef = useRef<HeroRevealHandle>(null)
  const ctaRef = useRef<HTMLAnchorElement>(null)
  const [ctaHovered, setCtaHovered] = useState(false)
  const [pathPulse, setPathPulse] = useState(false)

  const exploreResearch = useCallback(
    (event?: MouseEvent<HTMLAnchorElement>) => {
      event?.preventDefault()
      revealRef.current?.burstExpand()

      const origin = document.getElementById('origin')
      if (origin) {
        origin.scrollIntoView({
          behavior: reducedMotion ? 'auto' : 'smooth',
          block: 'start',
        })
      }
    },
    [reducedMotion],
  )

  useEffect(() => {
    if (reducedMotion) return
    const timer = window.setTimeout(() => setPathPulse(true), 1100)
    const clear = window.setTimeout(() => setPathPulse(false), 2100)
    return () => {
      window.clearTimeout(timer)
      window.clearTimeout(clear)
    }
  }, [reducedMotion])

  const localPoint = (event: PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    return {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    }
  }

  const onPointerEnter = (event: PointerEvent<HTMLElement>) => {
    if (isTouch) return
    const { x, y } = localPoint(event)
    revealRef.current?.enter(x, y)
  }

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (isTouch) return
    const { x, y } = localPoint(event)
    revealRef.current?.move(x, y)
  }

  const onPointerLeave = () => {
    if (isTouch) return
    revealRef.current?.leave()
  }

  const onCtaEnter = () => {
    setCtaHovered(true)
    revealRef.current?.setCtaHover(true)
  }

  const onCtaLeave = () => {
    setCtaHovered(false)
    revealRef.current?.setCtaHover(false)
  }

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Enter' || event.defaultPrevented) return
      if (event.metaKey || event.ctrlKey || event.altKey) return
      if (isInteractiveTarget(event.target)) return

      event.preventDefault()
      exploreResearch()
      ctaRef.current?.focus()
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [exploreResearch])

  return (
    <section
      className={`hero${pathPulse ? ' hero--path-pulse' : ''}`}
      id="home"
      aria-label="Lu Wei PhD research portfolio introduction"
      onPointerEnter={onPointerEnter}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <motion.div
        className="hero__visual"
        initial={reducedMotion ? false : 'hidden'}
        animate="visible"
        variants={reducedMotion ? undefined : worldVariants}
      >
        <HeroReveal
          ref={revealRef}
          reducedMotion={reducedMotion}
          isTouch={isTouch}
        />
        <div className="hero__scrim" />
        <div className="hero__grain" aria-hidden="true" />
      </motion.div>

      <Navigation reducedMotion={reducedMotion} />

      <div className="hero__copy-shell">
        <motion.div
          className="hero__copy"
          initial={reducedMotion ? false : 'hidden'}
          animate="visible"
          variants={reducedMotion ? undefined : copyContainer}
        >
          <motion.p className="hero__eyebrow" variants={copyItem}>
            PhD Research Portfolio · HCI × Game AI
          </motion.p>

          <motion.h1 className="hero__headline" variants={headlineContainer}>
            <motion.span className="hero__headline-line" variants={headlineLine}>
              Building AI-native game worlds
            </motion.span>
            <motion.span className="hero__headline-line" variants={headlineLine}>
              that respond to people.
            </motion.span>
          </motion.h1>

          <motion.p className="hero__body" variants={copyItem}>
            I investigate how AI can move beyond generated dialogue to shape
            characters, game mechanics, narratives, and meaningful player
            consequences.
          </motion.p>

          <motion.p className="hero__direction" variants={copyItem}>
            My current work studies emotion-aware NPC decision-making. My PhD
            direction extends toward AI-native play and deployable, game-specific
            compact models.
          </motion.p>

          <motion.div className="hero__cta-block" variants={copyItem}>
            <div
              className={`hero__cta-wrap${ctaHovered ? ' is-hovered' : ''}`}
            >
              <a
                ref={ctaRef}
                className="hero__cta"
                href="#origin"
                onClick={exploreResearch}
                onMouseEnter={onCtaEnter}
                onMouseLeave={onCtaLeave}
                onFocus={onCtaEnter}
                onBlur={onCtaLeave}
              >
                Explore the Research World
                <span className="hero__cta-arrow" aria-hidden="true">
                  →
                </span>
              </a>
              <span className="hero__cta-signal" aria-hidden="true" />
            </div>

            <a
              className="hero__secondary-link"
              href="#current-study"
              onClick={(event) => event.preventDefault()}
            >
              View current study
            </a>
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        className="hero__scroll-cue"
        href="#origin"
        onClick={exploreResearch}
        initial={reducedMotion ? false : 'hidden'}
        animate="visible"
        variants={reducedMotion ? undefined : scrollCueVariants}
      >
        <span className="hero__scroll-cue-label">Scroll to enter</span>
        <span className="hero__scroll-cue-line" aria-hidden="true" />
      </motion.a>
    </section>
  )
}
