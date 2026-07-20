import { CENTRAL_RESEARCH_QUESTION, CONNECTED_PROGRAMME } from '../../data/researchAgenda'

export function ConnectedProgramme() {
  return (
    <article className="ra-scene ra-scene--programme" aria-labelledby="ra-programme-heading">
      <header className="ra-scene__header">
        <p className="ra-scene__label">ONE CONNECTED PROGRAMME</p>
        <h3 className="ra-scene__title" id="ra-programme-heading">
          How the territories connect
        </h3>
      </header>

      <div className="ra-programme__loop" role="img" aria-label="Research programme loop connecting four territories">
        <svg className="ra-programme__svg" viewBox="0 0 600 400" aria-hidden="true">
          <ellipse cx="300" cy="200" rx="220" ry="140" className="ra-programme__ring" fill="none" />
          {CONNECTED_PROGRAMME.loop.map((label, i) => {
            const angle = -90 + i * 90
            const rad = (angle * Math.PI) / 180
            const x = 300 + Math.cos(rad) * 220
            const y = 200 + Math.sin(rad) * 140
            const nextAngle = -90 + ((i + 1) % 4) * 90
            const nextRad = (nextAngle * Math.PI) / 180
            const nx = 300 + Math.cos(nextRad) * 220
            const ny = 200 + Math.sin(nextRad) * 140
            const midX = (x + nx) / 2
            const midY = (y + ny) / 2
            return (
              <g key={label}>
                <path
                  d={`M ${x} ${y} Q ${midX} ${midY - 30} ${nx} ${ny}`}
                  className="ra-programme__arc"
                  fill="none"
                  markerEnd="url(#ra-arrow)"
                />
                <circle cx={x} cy={y} r="8" className="ra-programme__node" />
                <text x={x} y={y + (angle === -90 ? -18 : angle === 90 ? 28 : 4)} className="ra-programme__label" textAnchor="middle">
                  {label.split(' ').slice(0, 2).join(' ')}
                </text>
                <text x={x} y={y + (angle === -90 ? -6 : angle === 90 ? 40 : 16)} className="ra-programme__label ra-programme__label--sub" textAnchor="middle">
                  {label.split(' ').slice(2).join(' ')}
                </text>
              </g>
            )
          })}
          <defs>
            <marker id="ra-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6" className="ra-programme__arrowhead" />
            </marker>
          </defs>
        </svg>

        <p className="ra-programme__question">{CENTRAL_RESEARCH_QUESTION}</p>
      </div>

      <ol className="ra-programme__relationships">
        {CONNECTED_PROGRAMME.relationships.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ol>

      <p className="ra-programme__caveat">{CONNECTED_PROGRAMME.caveat}</p>
    </article>
  )
}
