import { ChapterNavigation } from '../ChapterNavigation'
import { CHAPTER_STEPS_AGENDA } from '../../data/researchAgenda'

type AgendaResolutionProps = {
  reducedMotion: boolean
}

export function AgendaResolution({ reducedMotion }: AgendaResolutionProps) {
  return (
    <footer className="ra-resolution">
      <ChapterNavigation
        variant="dark"
        reducedMotion={reducedMotion}
        currentStep="05"
        steps={CHAPTER_STEPS_AGENDA}
        className="ra-resolution__nav"
        previous={{
          label: 'RETURN TO THE EVIDENCE',
          descriptor: 'Chapter 04 · What the Players Revealed',
          href: '#findings',
          ariaLabel: 'Return to Chapter 04, What the Players Revealed',
        }}
        next={{
          label: 'OPEN THE PROTOTYPE ARCHIVE',
          descriptor: 'Selected Character and World Explorations',
          href: '#prototype-archive',
          ariaLabel: 'Open the Prototype Archive, Selected Character and World Explorations',
        }}
      />
    </footer>
  )
}
