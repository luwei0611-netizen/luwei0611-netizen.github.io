import { useState } from 'react'
import {
  CENTRAL_FINDING,
  EVIDENCE_SOURCES,
  type EvidenceSourceId,
} from '../../data/findings'
import { EvidenceSourcePanel } from './EvidenceSourcePanel'

type EvidenceConvergenceProps = {
  reducedMotion: boolean
}

const SOURCE_POSITIONS: Record<EvidenceSourceId, { angle: number }> = {
  interviews: { angle: -90 },
  questionnaires: { angle: 30 },
  logs: { angle: 150 },
}

export function EvidenceConvergence({ reducedMotion }: EvidenceConvergenceProps) {
  const [activeId, setActiveId] = useState<EvidenceSourceId>('interviews')
  const active = EVIDENCE_SOURCES.find((s) => s.id === activeId) ?? EVIDENCE_SOURCES[0]

  return (
    <article
      className={`fd-scene fd-scene--evidence${reducedMotion ? ' fd-scene--reduced' : ''}`}
      aria-labelledby="fd-evidence-heading"
    >
      <header className="fd-scene__header">
        <p className="fd-scene__label">THREE FORMS OF EVIDENCE</p>
        <h3 className="fd-scene__title" id="fd-evidence-heading">
          Converging on the central finding
        </h3>
      </header>

      <div className="fd-evidence__convergence">
        <div className="fd-evidence__diagram" aria-hidden="true">
          <svg className="fd-evidence__svg" viewBox="0 0 500 500">
            <circle cx="250" cy="250" r="180" className="fd-evidence__orbit" />
            <circle cx="250" cy="250" r="52" className="fd-evidence__core" />
            <text x="250" y="242" className="fd-evidence__core-label" textAnchor="middle">
              RECOGNITION–
            </text>
            <text x="250" y="262" className="fd-evidence__core-label" textAnchor="middle">
              CONSEQUENCE
            </text>
            <text x="250" y="282" className="fd-evidence__core-label" textAnchor="middle">
              COUPLING
            </text>

            {EVIDENCE_SOURCES.map((source) => {
              const { angle } = SOURCE_POSITIONS[source.id]
              const rad = (angle * Math.PI) / 180
              const x = 250 + Math.cos(rad) * 165
              const y = 250 + Math.sin(rad) * 165
              const isActive = source.id === activeId
              return (
                <g key={source.id}>
                  <line
                    x1={x}
                    y1={y}
                    x2="250"
                    y2="250"
                    className={`fd-evidence__stream${isActive ? ' is-active' : ''}`}
                  />
                  <circle
                    cx={x}
                    cy={y}
                    r={isActive ? 14 : 10}
                    className={`fd-evidence__node${isActive ? ' is-active' : ''}`}
                  />
                </g>
              )
            })}
          </svg>
        </div>

        <div className="fd-evidence__selector" role="tablist" aria-label="Evidence sources">
          {EVIDENCE_SOURCES.map((source) => {
            const selected = source.id === activeId
            return (
              <button
                key={source.id}
                type="button"
                role="tab"
                id={`fd-evidence-tab-${source.id}`}
                aria-selected={selected}
                aria-controls={`fd-evidence-panel-${source.id}`}
                className={`fd-evidence__tab${selected ? ' is-active' : ''}`}
                onClick={() => setActiveId(source.id)}
              >
                <span className="fd-evidence__tab-label">{source.label}</span>
                <span className="fd-evidence__tab-role">{source.role}</span>
              </button>
            )
          })}
        </div>

        <div
          role="tabpanel"
          id={`fd-evidence-panel-${active.id}`}
          aria-labelledby={`fd-evidence-tab-${active.id}`}
          className="fd-evidence__panel-wrap"
        >
          <p className="fd-evidence__central" aria-label={`Central finding: ${CENTRAL_FINDING}`}>
            {CENTRAL_FINDING}
          </p>
          <EvidenceSourcePanel source={active} />
        </div>
      </div>
    </article>
  )
}
