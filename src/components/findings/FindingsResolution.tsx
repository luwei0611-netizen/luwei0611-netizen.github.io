import { ChapterNavigation } from '../ChapterNavigation'
import { CHAPTER_STEPS_FINDINGS, FINDINGS_RESOLUTION } from '../../data/findings'

type FindingsResolutionProps = {
  reducedMotion: boolean
}

export function FindingsResolution({ reducedMotion }: FindingsResolutionProps) {
  return (
    <footer className="fd-resolution">
      <div className="fd-resolution__copy">
        <p className="fd-resolution__main">
          <span>{FINDINGS_RESOLUTION.main[0]}</span>
          <span>{FINDINGS_RESOLUTION.main[1]}</span>
        </p>
        <p className="fd-resolution__support">{FINDINGS_RESOLUTION.support}</p>
      </div>

      <ChapterNavigation
        variant="dark"
        reducedMotion={reducedMotion}
        currentStep="04"
        steps={CHAPTER_STEPS_FINDINGS}
        className="fd-resolution__nav"
        previous={{
          label: 'RETURN TO THE EXPERIMENT',
          descriptor: 'Chapter 03 · Making the Question Playable',
          href: '#current-study',
          ariaLabel: 'Return to Chapter 03, Making the Question Playable',
        }}
        next={{
          label: 'EXPLORE THE RESEARCH AHEAD',
          descriptor: 'Chapter 05 · Beyond the First Responsive World',
          href: '#research-agenda',
          ariaLabel: 'Continue to Chapter 05, Beyond the First Responsive World',
        }}
      />
    </footer>
  )
}
