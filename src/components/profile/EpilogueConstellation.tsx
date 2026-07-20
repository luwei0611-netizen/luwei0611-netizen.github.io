type EpilogueConstellationProps = {
  reducedMotion: boolean
}

export function EpilogueConstellation({ reducedMotion }: EpilogueConstellationProps) {
  return (
    <svg
      className={`ep-constellation${reducedMotion ? ' ep-constellation--reduced' : ''}`}
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <line x1="180" y1="120" x2="420" y2="280" className="ep-constellation__line ep-constellation__line--1" />
      <line x1="420" y1="280" x2="680" y2="200" className="ep-constellation__line ep-constellation__line--2" />
      <line x1="680" y1="200" x2="920" y2="360" className="ep-constellation__line ep-constellation__line--3" />
      <line x1="920" y1="360" x2="980" y2="520" className="ep-constellation__line ep-constellation__line--4" />

      <circle cx="180" cy="120" r="4" className="ep-constellation__node ep-constellation__node--dim" />
      <circle cx="420" cy="280" r="5" className="ep-constellation__node ep-constellation__node--mid" />
      <circle cx="680" cy="200" r="4" className="ep-constellation__node ep-constellation__node--dim" />
      <circle cx="920" cy="360" r="5" className="ep-constellation__node ep-constellation__node--mid" />
      <circle cx="980" cy="520" r="10" className="ep-constellation__node ep-constellation__node--warm" />
    </svg>
  )
}
