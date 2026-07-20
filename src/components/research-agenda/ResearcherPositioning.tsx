import { RESEARCHER_POSITIONING } from '../../data/researchAgenda'

export function ResearcherPositioning() {
  return (
    <article className="ra-scene ra-scene--positioning" aria-labelledby="ra-positioning-heading">
      <header className="ra-scene__header ra-scene__header--spacious">
        <p className="ra-scene__label">RESEARCHER POSITIONING</p>
        <h3 className="ra-scene__title" id="ra-positioning-heading">
          Why this research matters to me
        </h3>
      </header>

      <p className="ra-positioning__main">{RESEARCHER_POSITIONING.main}</p>

      <div className="ra-positioning__connections" role="list" aria-label="Background connections">
        {RESEARCHER_POSITIONING.connections.map((conn) => (
          <div key={conn.label} className="ra-positioning__connection" role="listitem">
            <span className="ra-positioning__connection-label">{conn.label}</span>
            <span className="ra-positioning__connection-note">{conn.note}</span>
          </div>
        ))}
      </div>

      <p className="ra-positioning__closing">{RESEARCHER_POSITIONING.closing}</p>
    </article>
  )
}
