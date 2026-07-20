import type { ResearchTerritory } from '../../data/researchAgenda'

type TerritoryDetailsProps = {
  territory: ResearchTerritory
}

export function TerritoryDetails({ territory }: TerritoryDetailsProps) {
  return (
    <div
      className="ra-territory__details"
      role="region"
      aria-labelledby={`ra-territory-title-${territory.id}`}
    >
      <p className="ra-territory__details-label">{territory.label}</p>
      <h4 className="ra-territory__details-title" id={`ra-territory-title-${territory.id}`}>
        {territory.title}
      </h4>

      <div className="ra-territory__block">
        <span className="ra-territory__block-label">Research question</span>
        <p>{territory.researchQuestion}</p>
      </div>

      <div className="ra-territory__block">
        <span className="ra-territory__block-label">Research focus</span>
        <ul>
          {territory.researchFocus.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      {territory.prototypeDirections && (
        <div className="ra-territory__block">
          <span className="ra-territory__block-label">Prototype directions</span>
          <ul className="ra-territory__tags">
            {territory.prototypeDirections.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      )}

      {territory.prototypeDirection && (
        <div className="ra-territory__block">
          <span className="ra-territory__block-label">Prototype direction</span>
          <p>{territory.prototypeDirection}</p>
        </div>
      )}

      {territory.importantBoundary && (
        <div className="ra-territory__block ra-territory__block--boundary">
          <span className="ra-territory__block-label">Important boundary</span>
          <p>{territory.importantBoundary}</p>
        </div>
      )}

      {territory.evaluation && (
        <div className="ra-territory__block">
          <span className="ra-territory__block-label">Evaluation</span>
          <ul>
            {territory.evaluation.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      )}

      {territory.deploymentNote && (
        <div className="ra-territory__block ra-territory__block--note">
          <span className="ra-territory__block-label">Deployment concept</span>
          <p>{territory.deploymentNote}</p>
        </div>
      )}

      <div className="ra-territory__block ra-territory__block--contribution">
        <span className="ra-territory__block-label">Expected contribution</span>
        <p>{territory.expectedContribution}</p>
      </div>
    </div>
  )
}
