import type { EvidenceSource } from '../../data/findings'

type EvidenceSourcePanelProps = {
  source: EvidenceSource
}

export function EvidenceSourcePanel({ source }: EvidenceSourcePanelProps) {
  return (
    <div className="fd-evidence__panel" role="region" aria-labelledby={`fd-evidence-panel-${source.id}`}>
      <h4 className="fd-evidence__panel-title" id={`fd-evidence-panel-${source.id}`}>
        {source.label} — {source.role}
      </h4>
      <p className="fd-evidence__panel-purpose">{source.purpose}</p>
      <p className="fd-evidence__panel-insight">{source.keyInsight}</p>

      {source.excerpt && (
        <blockquote className="fd-evidence__excerpt">{source.excerpt}</blockquote>
      )}

      {source.details && source.details.length > 0 && (
        <dl className="fd-evidence__details">
          {source.details.map((item) => (
            <div key={item.label} className="fd-evidence__detail">
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
      )}

      {source.nuance && (
        <div className="fd-evidence__nuance">
          {source.nuance.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      )}

      {source.supplementary && (
        <p className="fd-evidence__supplementary">{source.supplementary}</p>
      )}

      <div className="fd-evidence__limits">
        <div className="fd-evidence__limit">
          <span className="fd-evidence__limit-label">WHAT IT SHOWS</span>
          <p>{source.shows}</p>
        </div>
        <div className="fd-evidence__limit">
          <span className="fd-evidence__limit-label">WHAT IT CANNOT SHOW ALONE</span>
          <p>{source.cannotShow}</p>
        </div>
      </div>
    </div>
  )
}
