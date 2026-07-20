import { type KeyboardEvent, type MouseEvent } from 'react'
import { scrollToSection } from '../utils/scrollToSection'
import '../styles/chapter-nav.css'

export type ChapterNavTarget = {
  label: string
  descriptor: string
  href: string
  /** Accessible name; defaults to label + descriptor */
  ariaLabel?: string
}

export type ChapterProgressStep = {
  id: string
  label: string
}

export type ChapterNavigationProps = {
  previous: ChapterNavTarget
  next: ChapterNavTarget
  currentStep?: string
  steps?: ReadonlyArray<ChapterProgressStep>
  variant?: 'dark' | 'light'
  reducedMotion?: boolean
  className?: string
}

const DEFAULT_STEPS: ReadonlyArray<ChapterProgressStep> = [
  { id: 'prologue', label: 'PROLOGUE' },
  { id: '01', label: '01' },
  { id: '02', label: '02' },
  { id: '03', label: '03' },
]

function handleNavigate(
  event: MouseEvent<HTMLAnchorElement> | KeyboardEvent<HTMLAnchorElement>,
  href: string,
  reducedMotion: boolean,
) {
  event.preventDefault()
  scrollToSection(href, { reducedMotion })
}

export function ChapterNavigation({
  previous,
  next,
  currentStep,
  steps = DEFAULT_STEPS,
  variant = 'dark',
  reducedMotion = false,
  className = '',
}: ChapterNavigationProps) {
  return (
    <nav
      className={`chapter-nav chapter-nav--${variant}${className ? ` ${className}` : ''}`}
      aria-label="Chapter navigation"
    >
      <div className="chapter-nav__inner">
        <a
          className="chapter-nav__link chapter-nav__link--prev"
          href={previous.href}
          aria-label={
            previous.ariaLabel ?? `${previous.label}. ${previous.descriptor}`
          }
          onClick={(event) => handleNavigate(event, previous.href, reducedMotion)}
        >
          <span className="chapter-nav__arrow" aria-hidden="true">
            ←
          </span>
          <span className="chapter-nav__text">
            <span className="chapter-nav__label">{previous.label}</span>
            <span className="chapter-nav__descriptor">{previous.descriptor}</span>
          </span>
          <span className="chapter-nav__line" aria-hidden="true" />
        </a>

        {currentStep ? (
          <ol className="chapter-nav__progress" aria-label="Story progress">
            {steps.map((step) => {
              const isCurrent = step.id === currentStep
              return (
                <li
                  key={step.id}
                  className={`chapter-nav__step${isCurrent ? ' is-current' : ''}`}
                  aria-current={isCurrent ? 'step' : undefined}
                >
                  {step.label}
                </li>
              )
            })}
          </ol>
        ) : (
          <div className="chapter-nav__progress chapter-nav__progress--spacer" aria-hidden="true" />
        )}

        <a
          className="chapter-nav__link chapter-nav__link--next"
          href={next.href}
          aria-label={next.ariaLabel ?? `${next.label}. ${next.descriptor}`}
          onClick={(event) => handleNavigate(event, next.href, reducedMotion)}
        >
          <span className="chapter-nav__text">
            <span className="chapter-nav__label">{next.label}</span>
            <span className="chapter-nav__descriptor">{next.descriptor}</span>
          </span>
          <span className="chapter-nav__arrow" aria-hidden="true">
            →
          </span>
          <span className="chapter-nav__line" aria-hidden="true" />
        </a>
      </div>
    </nav>
  )
}
