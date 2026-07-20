import { ChapterNavigation } from '../ChapterNavigation'

const CHAPTER_STEPS = [
  { id: 'prologue', label: 'PROLOGUE' },
  { id: '01', label: '01' },
  { id: '02', label: '02' },
  { id: '03', label: '03' },
  { id: '04', label: '04' },
] as const

type ChapterResolutionProps = {
  reducedMotion: boolean
}

export function ChapterResolution({ reducedMotion }: ChapterResolutionProps) {
  return (
    <footer className="cs-resolution">
      <div className="cs-resolution__copy">
        <p className="cs-resolution__main">
          <span>The prototype made the question playable.</span>
          <span>The experiment made its consequences observable.</span>
        </p>
        <p className="cs-resolution__support">
          What mattered next was not only whether the system worked—but how players
          understood what it had done.
        </p>
      </div>

      <ChapterNavigation
        variant="dark"
        reducedMotion={reducedMotion}
        currentStep="03"
        steps={CHAPTER_STEPS}
        className="cs-resolution__nav"
        previous={{
          label: 'RETURN TO THE QUESTION',
          descriptor: 'Chapter 02 · The Question Becomes a System',
          href: '#vision',
          ariaLabel: 'Return to Chapter 02, The Question Becomes a System',
        }}
        next={{
          label: 'SEE WHAT THE PLAYERS REVEALED',
          descriptor: 'Chapter 04 · What the Players Revealed',
          href: '#findings',
          ariaLabel: 'Continue to Chapter 04, What the Players Revealed',
        }}
      />
    </footer>
  )
}
