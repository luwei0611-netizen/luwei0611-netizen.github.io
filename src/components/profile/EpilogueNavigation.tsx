import { ChapterNavigation } from '../ChapterNavigation'
import { EPILOGUE_NAV } from '../../data/profile'

const EPILOGUE_STEPS = [
  { id: 'prologue', label: 'PROLOGUE' },
  { id: '01', label: '01' },
  { id: '02', label: '02' },
  { id: '03', label: '03' },
  { id: '04', label: '04' },
  { id: '05', label: '05' },
  { id: 'epilogue', label: 'END' },
] as const

type EpilogueNavigationProps = {
  reducedMotion: boolean
}

export function EpilogueNavigation({ reducedMotion }: EpilogueNavigationProps) {
  return (
    <footer className="ep-resolution">
      <ChapterNavigation
        variant="dark"
        reducedMotion={reducedMotion}
        currentStep="epilogue"
        steps={EPILOGUE_STEPS}
        className="ep-resolution__nav"
        previous={EPILOGUE_NAV.previous}
        next={EPILOGUE_NAV.origin}
      />
    </footer>
  )
}
