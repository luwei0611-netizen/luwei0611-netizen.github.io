import { ChapterNavigation } from '../ChapterNavigation'
import { ARCHIVE_IDENTITY } from '../../data/prototypeArchive'

const INTERLUDE_STEPS = [
  { id: 'prologue', label: 'PROLOGUE' },
  { id: '01', label: '01' },
  { id: '02', label: '02' },
  { id: '03', label: '03' },
  { id: '04', label: '04' },
  { id: '05', label: '05' },
] as const

type ArchiveClosingProps = {
  reducedMotion: boolean
}

export function ArchiveClosing({ reducedMotion }: ArchiveClosingProps) {
  return (
    <footer className="pa-closing">
      <div className="pa-closing__copy">
        <p className="pa-closing__main">{ARCHIVE_IDENTITY.closing}</p>
        <p className="pa-closing__bridge">{ARCHIVE_IDENTITY.closingBridge}</p>
      </div>

      <ChapterNavigation
        variant="dark"
        reducedMotion={reducedMotion}
        currentStep="05"
        steps={INTERLUDE_STEPS}
        className="pa-closing__nav"
        previous={{
          label: 'RETURN TO THE RESEARCH AGENDA',
          descriptor: 'Chapter 05 · Beyond the First Responsive World',
          href: '#research-agenda',
          ariaLabel: 'Return to Chapter 05, Beyond the First Responsive World',
        }}
        next={{
          label: 'MEET THE RESEARCHER',
          descriptor: 'Epilogue · The Person Behind the System',
          href: '#profile',
          ariaLabel: 'Continue to the Epilogue, The Person Behind the System',
        }}
      />
    </footer>
  )
}
