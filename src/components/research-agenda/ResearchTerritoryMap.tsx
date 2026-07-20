import {
  useCallback,
  useRef,
  type KeyboardEvent,
} from 'react'
import {
  CENTRAL_RESEARCH_QUESTION,
  RESEARCH_TERRITORIES,
  type TerritoryId,
} from '../../data/researchAgenda'

type ResearchTerritoryMapProps = {
  selectedId: TerritoryId
  onSelect: (id: TerritoryId) => void
}

const TERRITORY_IDS = RESEARCH_TERRITORIES.map((t) => t.id)

export function ResearchTerritoryMap({ selectedId, onSelect }: ResearchTerritoryMapProps) {
  const mapRef = useRef<HTMLDivElement>(null)

  const selectByOffset = useCallback(
    (offset: number) => {
      const currentIndex = TERRITORY_IDS.indexOf(selectedId)
      const nextIndex = (currentIndex + offset + TERRITORY_IDS.length) % TERRITORY_IDS.length
      onSelect(TERRITORY_IDS[nextIndex]!)
    },
    [onSelect, selectedId],
  )

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      selectByOffset(-1)
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      selectByOffset(1)
    }
  }

  return (
    <div
      ref={mapRef}
      className="ra-map"
      role="group"
      aria-label="Research territories map"
      tabIndex={0}
      onKeyDown={onKeyDown}
    >
      <svg
        className="ra-map__svg"
        viewBox="0 0 500 500"
        aria-hidden="true"
      >
        <circle cx="250" cy="250" r="200" className="ra-map__orbit" />
        <circle cx="250" cy="250" r="70" className="ra-map__core" />

        {RESEARCH_TERRITORIES.map((territory) => {
          const rad = (territory.angle * Math.PI) / 180
          const x = 250 + Math.cos(rad) * 165
          const y = 250 + Math.sin(rad) * 165
          const isSelected = territory.id === selectedId
          return (
            <g key={territory.id}>
              <line
                x1="250"
                y1="250"
                x2={x}
                y2={y}
                className={`ra-map__signal${isSelected ? ' is-active' : ''}`}
              />
              <circle
                cx={x}
                cy={y}
                r={isSelected ? 16 : 11}
                className={`ra-map__node${isSelected ? ' is-active' : ''}`}
              />
            </g>
          )
        })}
      </svg>

      <p className="ra-map__question" aria-label={`Central research question: ${CENTRAL_RESEARCH_QUESTION}`}>
        <span className="ra-map__question-label">Central question</span>
        {CENTRAL_RESEARCH_QUESTION}
      </p>

      <div className="ra-map__buttons" role="toolbar" aria-label="Select research territory">
        {RESEARCH_TERRITORIES.map((territory) => {
          const selected = territory.id === selectedId
          return (
            <button
              key={territory.id}
              type="button"
              className={`ra-map__btn${selected ? ' is-selected' : ''}`}
              aria-pressed={selected}
              aria-controls={`ra-territory-panel-${territory.id}`}
              onClick={() => onSelect(territory.id)}
            >
              <span className="ra-map__btn-number" aria-hidden="true">
                {territory.number}
              </span>
              <span className="ra-map__btn-label">{territory.label.split(' · ')[1]}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
