import { useCallback, useEffect, useRef, useState } from 'react'
import { scrollToSection } from '../utils/scrollToSection'
import '../styles/scroll-guide.css'

type StorySectionId =
  | 'home'
  | 'origin'
  | 'vision'
  | 'current-study'
  | 'findings'
  | 'research-agenda'
  | 'prototype-archive'
  | 'profile'

type GuideStep = {
  id: StorySectionId
  primary: string
  descriptor: string
  nextId: StorySectionId | null
  returnHref?: string
  ariaLabel: string
  tone: 'light' | 'dark'
}

const STORY_STEPS: ReadonlyArray<GuideStep> = [
  {
    id: 'home',
    primary: 'SCROLL TO BEGIN',
    descriptor: 'Chapter 01 · From Words to Worlds',
    nextId: 'origin',
    ariaLabel: 'Scroll to Chapter 01, From Words to Worlds',
    tone: 'light',
  },
  {
    id: 'origin',
    primary: 'SCROLL TO CONTINUE',
    descriptor: 'Chapter 02 · The Question Becomes a System',
    nextId: 'vision',
    ariaLabel: 'Continue to Chapter 02, The Question Becomes a System',
    tone: 'dark',
  },
  {
    id: 'vision',
    primary: 'SCROLL TO CONTINUE',
    descriptor: 'Chapter 03 · Current Study',
    nextId: 'current-study',
    ariaLabel: 'Continue to Chapter 03, Current Study',
    tone: 'dark',
  },
  {
    id: 'current-study',
    primary: 'SCROLL TO CONTINUE',
    descriptor: 'Chapter 04 · What the Players Revealed',
    nextId: 'findings',
    ariaLabel: 'Continue to Chapter 04, What the Players Revealed',
    tone: 'dark',
  },
  {
    id: 'findings',
    primary: 'SCROLL TO CONTINUE',
    descriptor: 'Chapter 05 · Beyond the First Responsive World',
    nextId: 'research-agenda',
    ariaLabel: 'Continue to Chapter 05, Beyond the First Responsive World',
    tone: 'dark',
  },
  {
    id: 'research-agenda',
    primary: 'SCROLL TO CONTINUE',
    descriptor: 'Interlude · Prototype Archive',
    nextId: 'prototype-archive',
    ariaLabel: 'Continue to the Prototype Archive interlude',
    tone: 'dark',
  },
  {
    id: 'prototype-archive',
    primary: 'SCROLL TO CONTINUE',
    descriptor: 'Epilogue · The Person Behind the System',
    nextId: 'profile',
    ariaLabel: 'Continue to the Epilogue, The Person Behind the System',
    tone: 'dark',
  },
  {
    id: 'profile',
    primary: 'END OF THE CURRENT CHAPTER',
    descriptor: 'RETURN TO ORIGIN',
    nextId: null,
    returnHref: '#home',
    ariaLabel: 'Return to the homepage prologue',
    tone: 'dark',
  },
]

const STEP_BY_ID = Object.fromEntries(
  STORY_STEPS.map((step) => [step.id, step]),
) as Record<StorySectionId, GuideStep>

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

function useIsTouchUi() {
  const [touch, setTouch] = useState(false)

  useEffect(() => {
    const coarse = window.matchMedia('(pointer: coarse)')
    const noHover = window.matchMedia('(hover: none)')
    const update = () => setTouch(coarse.matches || noHover.matches)
    update()
    coarse.addEventListener('change', update)
    noHover.addEventListener('change', update)
    return () => {
      coarse.removeEventListener('change', update)
      noHover.removeEventListener('change', update)
    }
  }, [])

  return touch
}

function useDocumentVisible() {
  const [visible, setVisible] = useState(
    typeof document === 'undefined' ? true : !document.hidden,
  )

  useEffect(() => {
    const update = () => setVisible(!document.hidden)
    document.addEventListener('visibilitychange', update)
    return () => document.removeEventListener('visibilitychange', update)
  }, [])

  return visible
}

/**
 * Prefer the section containing the viewport centre.
 * State updates only when the active id changes — not every scroll pixel.
 */
function useActiveStorySection() {
  const [activeId, setActiveId] = useState<StorySectionId>('home')

  useEffect(() => {
    let frame = 0

    const resolve = (): StorySectionId => {
      const centreY = window.innerHeight * 0.52
      let best: StorySectionId = 'home'
      let bestDistance = Number.POSITIVE_INFINITY

      for (const step of STORY_STEPS) {
        const el = document.getElementById(step.id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.height <= 0) continue

        if (rect.top <= centreY && rect.bottom >= centreY) {
          return step.id
        }

        const mid = (rect.top + rect.bottom) / 2
        const distance = Math.abs(mid - centreY)
        if (distance < bestDistance) {
          bestDistance = distance
          best = step.id
        }
      }

      return best
    }

    const sync = () => {
      frame = 0
      const next = resolve()
      setActiveId((prev) => (prev === next ? prev : next))
    }

    const onScrollOrResize = () => {
      if (frame) return
      frame = window.requestAnimationFrame(sync)
    }

    sync()
    const retryA = window.setTimeout(sync, 120)
    const retryB = window.setTimeout(sync, 450)

    window.addEventListener('scroll', onScrollOrResize, { passive: true })
    window.addEventListener('resize', onScrollOrResize)
    window.addEventListener('hashchange', sync)

    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      window.clearTimeout(retryA)
      window.clearTimeout(retryB)
      window.removeEventListener('scroll', onScrollOrResize)
      window.removeEventListener('resize', onScrollOrResize)
      window.removeEventListener('hashchange', sync)
    }
  }, [])

  return activeId
}

function useChapterNavVisible() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observers: IntersectionObserver[] = []
    const states = new Map<Element, boolean>()

    const update = () => {
      let any = false
      states.forEach((value) => {
        if (value) any = true
      })
      setVisible((prev) => (prev === any ? prev : any))
    }

    const observeBands = () => {
      observers.splice(0).forEach((observer) => observer.disconnect())
      states.clear()

      document.querySelectorAll('.chapter-nav').forEach((band) => {
        const observer = new IntersectionObserver(
          ([entry]) => {
            if (!entry) return
            states.set(
              band,
              entry.isIntersecting && entry.intersectionRatio >= 0.4,
            )
            update()
          },
          { threshold: [0, 0.25, 0.4, 0.6, 0.85] },
        )
        observer.observe(band)
        observers.push(observer)
      })
      update()
    }

    observeBands()
    // Sections mount with App; re-check once after paint for late layout
    const timer = window.setTimeout(observeBands, 400)

    return () => {
      window.clearTimeout(timer)
      observers.forEach((observer) => observer.disconnect())
    }
  }, [])

  return visible
}

function MouseIcon() {
  return (
    <span className="scroll-guide__mouse" aria-hidden="true">
      <svg
        className="scroll-guide__mouse-svg"
        viewBox="0 0 26 40"
        width="26"
        height="40"
        fill="none"
      >
        <rect
          className="scroll-guide__mouse-body"
          x="1.25"
          y="1.25"
          width="23.5"
          height="37.5"
          rx="11.75"
          strokeWidth="1.35"
        />
        <line
          className="scroll-guide__mouse-seam"
          x1="13"
          y1="1.25"
          x2="13"
          y2="16"
          strokeWidth="1.1"
        />
      </svg>
      <span className="scroll-guide__wheel" />
      <span className="scroll-guide__wheel-glow" />
    </span>
  )
}

function SwipeIcon() {
  return (
    <span className="scroll-guide__swipe" aria-hidden="true">
      <span className="scroll-guide__chevron" />
      <span className="scroll-guide__chevron" />
    </span>
  )
}

export function ScrollGuide() {
  const reducedMotion = usePrefersReducedMotion()
  const touchUi = useIsTouchUi()
  const documentVisible = useDocumentVisible()
  const activeId = useActiveStorySection()
  const chapterNavVisible = useChapterNavVisible()

  const [introReady, setIntroReady] = useState(false)
  const [introBright, setIntroBright] = useState(false)
  const [scrolling, setScrolling] = useState(false)
  const introPlayed = useRef(false)
  const scrollTimer = useRef<number | null>(null)

  const step = STEP_BY_ID[activeId]
  const hasAction = Boolean(step?.nextId || step?.returnHref)
  const hidden =
    !hasAction || chapterNavVisible || (!introReady && activeId === 'home')

  useEffect(() => {
    if (introPlayed.current) {
      setIntroReady(true)
      return
    }

    const delay = window.setTimeout(() => {
      introPlayed.current = true
      setIntroReady(true)
      if (!reducedMotion) {
        setIntroBright(true)
        window.setTimeout(() => setIntroBright(false), 2200)
      }
    }, 1300)

    return () => window.clearTimeout(delay)
  }, [reducedMotion])

  useEffect(() => {
    const onScroll = () => {
      setScrolling(true)
      if (scrollTimer.current) window.clearTimeout(scrollTimer.current)
      scrollTimer.current = window.setTimeout(() => {
        setScrolling(false)
        scrollTimer.current = null
      }, 700)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (scrollTimer.current) window.clearTimeout(scrollTimer.current)
    }
  }, [])

  const onActivate = useCallback(() => {
    if (step?.returnHref) {
      scrollToSection(step.returnHref, { reducedMotion })
      return
    }
    if (!step?.nextId) return
    scrollToSection(step.nextId, { reducedMotion })
  }, [reducedMotion, step])

  if (!step || !hasAction) {
    return null
  }

  const primary =
    step.id === 'profile'
      ? step.primary
      : touchUi
        ? step.id === 'home'
          ? 'SWIPE UP TO BEGIN'
          : 'SWIPE UP TO CONTINUE'
        : step.primary

  const paused = !documentVisible || hidden || reducedMotion

  return (
    <div
      className={[
        'scroll-guide',
        `scroll-guide--${step.tone}`,
        `scroll-guide--at-${step.id}`,
        touchUi ? 'scroll-guide--touch' : 'scroll-guide--mouse',
        hidden ? 'is-hidden' : '',
        scrolling ? 'is-scrolling' : '',
        introBright ? 'is-intro' : '',
        paused ? 'is-paused' : '',
        reducedMotion ? 'is-reduced' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      aria-hidden={hidden}
    >
      <button
        type="button"
        className="scroll-guide__button"
        onClick={onActivate}
        tabIndex={hidden ? -1 : 0}
        aria-label={step.ariaLabel}
        aria-hidden={hidden}
      >
        <span className="scroll-guide__icon">
          {touchUi ? <SwipeIcon /> : <MouseIcon />}
        </span>

        <span className="scroll-guide__copy">
          <span className="scroll-guide__primary">{primary}</span>
          <span className="scroll-guide__descriptor">{step.descriptor}</span>
        </span>

        <span className="scroll-guide__trail" aria-hidden="true">
          <span className="scroll-guide__trail-beam" />
        </span>
      </button>
    </div>
  )
}
