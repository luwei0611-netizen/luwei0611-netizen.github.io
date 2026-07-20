import { useState } from 'react'
import { RESEARCH_TERRITORIES, type TerritoryId } from '../../data/researchAgenda'
import { ResearchTerritoryMap } from './ResearchTerritoryMap'
import { TerritoryDetails } from './TerritoryDetails'

export function ResearchTerritories() {
  const [selectedId, setSelectedId] = useState<TerritoryId>('mechanic')
  const territory = RESEARCH_TERRITORIES.find((t) => t.id === selectedId) ?? RESEARCH_TERRITORIES[0]

  return (
    <article className="ra-scene ra-scene--territories" aria-labelledby="ra-territories-heading">
      <header className="ra-scene__header">
        <p className="ra-scene__label">INTERACTIVE RESEARCH TERRITORIES</p>
        <h3 className="ra-scene__title" id="ra-territories-heading">
          Four connected research directions
        </h3>
      </header>

      <div className="ra-territories__layout">
        <ResearchTerritoryMap selectedId={selectedId} onSelect={setSelectedId} />
        <div id={`ra-territory-panel-${territory.id}`}>
          <TerritoryDetails territory={territory} />
        </div>
      </div>
    </article>
  )
}
