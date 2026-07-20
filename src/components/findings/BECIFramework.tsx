import { useState } from 'react'
import { BECI_FRAMEWORK, BECI_NODES, type BECINode } from '../../data/findings'

type BECIFrameworkProps = {
  reducedMotion: boolean
}

const LAYER_LABELS = {
  translation: BECI_FRAMEWORK.translationLabel,
  appraisal: BECI_FRAMEWORK.appraisalLabel,
  outcome: 'EXPERIENTIAL OUTCOMES',
  condition: 'CROSS-LAYER CONDITIONS',
} as const

function nodeById(id: string): BECINode | undefined {
  return BECI_NODES.find((n) => n.id === id)
}

export function BECIFramework({ reducedMotion }: BECIFrameworkProps) {
  const [activeId, setActiveId] = useState<string>('bounded-interpretation')
  const active = nodeById(activeId) ?? BECI_NODES[1]

  return (
    <article
      className={`fd-scene fd-scene--beci${reducedMotion ? ' fd-scene--reduced' : ''}`}
      aria-labelledby="fd-beci-heading"
    >
      <header className="fd-scene__header fd-scene__header--beci">
        <p className="fd-scene__label">{BECI_FRAMEWORK.title}</p>
        <h3 className="fd-scene__title" id="fd-beci-heading">
          {BECI_FRAMEWORK.name}
        </h3>
        <p className="fd-beci__short-name">{BECI_FRAMEWORK.shortName}</p>
      </header>

      <div className="fd-beci__framework">
        <svg
          className="fd-beci__svg"
          viewBox="0 0 900 720"
          role="img"
          aria-labelledby="fd-beci-svg-title fd-beci-svg-desc"
        >
          <title id="fd-beci-svg-title">
            Bounded Emotion–Consequence Interaction framework diagram
          </title>
          <desc id="fd-beci-svg-desc">
            Interactive layered framework showing system translation, player appraisal,
            experiential outcomes, and cross-layer conditions with a repair loop.
          </desc>

          {/* Layer backgrounds */}
          <rect x="40" y="60" width="820" height="100" rx="8" className="fd-beci__layer fd-beci__layer--translation" />
          <rect x="60" y="200" width="780" height="140" rx="8" className="fd-beci__layer fd-beci__layer--appraisal" />
          <rect x="120" y="380" width="660" height="90" rx="8" className="fd-beci__layer fd-beci__layer--outcome" />

          {/* Translation path */}
          <path
            d="M 80 110 H 820"
            className="fd-beci__path fd-beci__path--amber"
            fill="none"
          />
          {BECI_FRAMEWORK.translationPath.map((label, i) => {
            const x = 80 + i * 200
            const nodeId = ['open-expression', 'bounded-interpretation', 'authored-mapping', 'visible-feedback'][i]
            const isActive = activeId === nodeId
            return (
              <g key={label}>
                <circle
                  cx={x}
                  cy={110}
                  r={isActive ? 12 : 9}
                  className={`fd-beci__node-dot fd-beci__node-dot--amber${isActive ? ' is-active' : ''}`}
                />
                <text x={x} y={145} className="fd-beci__node-label" textAnchor="middle">
                  {label.split(' ').slice(0, 2).join(' ')}
                </text>
                <text x={x} y={162} className="fd-beci__node-label fd-beci__node-label--sub" textAnchor="middle">
                  {label.split(' ').slice(2).join(' ') || ' '}
                </text>
              </g>
            )
          })}

          <text x="50" y="85" className="fd-beci__layer-label">
            {BECI_FRAMEWORK.translationLabel}
          </text>

          {/* Appraisal nodes */}
          {BECI_FRAMEWORK.appraisalNodes.map((label, i) => {
            const x = 180 + i * 240
            const ids = ['semantic-fit', 'consequence-visibility', 'causal-legibility']
            const isActive = activeId === ids[i]
            return (
              <g key={label}>
                <line x1={x} y1="200" x2={x} y2="250" className="fd-beci__connector fd-beci__connector--teal" />
                <circle
                  cx={x}
                  cy={270}
                  r={isActive ? 11 : 8}
                  className={`fd-beci__node-dot fd-beci__node-dot--teal${isActive ? ' is-active' : ''}`}
                />
                <text x={x} y={305} className="fd-beci__node-label fd-beci__node-label--teal" textAnchor="middle">
                  {label}
                </text>
              </g>
            )
          })}

          <text x="70" y="225" className="fd-beci__layer-label fd-beci__layer-label--teal">
            {BECI_FRAMEWORK.appraisalLabel}
          </text>

          {/* Outcomes */}
          {BECI_FRAMEWORK.outcomes.map((label, i) => {
            const x = 300 + i * 300
            const ids = ['perceived-influence', 'acceptance']
            const isActive = activeId === ids[i]
            return (
              <g key={label}>
                <circle
                  cx={x}
                  cy={425}
                  r={isActive ? 11 : 8}
                  className={`fd-beci__node-dot fd-beci__node-dot--ivory${isActive ? ' is-active' : ''}`}
                />
                <text x={x} y={455} className="fd-beci__node-label" textAnchor="middle">
                  {label}
                </text>
              </g>
            )
          })}

          {/* Repair loop */}
          <path
            d="M 420 270 Q 520 200 620 110"
            className="fd-beci__repair-loop"
            fill="none"
          />
          <text x="530" y="195" className="fd-beci__repair-label">
            BOUNDED REPAIR
          </text>
          <text x="530" y="212" className="fd-beci__repair-sublabel">
            repair–exploitation tension
          </text>

          {/* Cross-layer conditions */}
          {BECI_FRAMEWORK.conditions.map((label, i) => {
            const angle = -60 + i * 30
            const rad = (angle * Math.PI) / 180
            const x = 450 + Math.cos(rad) * 380
            const y = 560 + Math.sin(rad) * 80
            const ids = [
              'meaningful-placement',
              'authored-boundaries',
              'genre-fit',
              'technical-maturity',
              'privacy-risk',
            ]
            const isActive = activeId === ids[i]
            return (
              <g key={label}>
                <line x1="450" y1="500" x2={x} y2={y} className="fd-beci__condition-line" />
                <circle
                  cx={x}
                  cy={y}
                  r={isActive ? 9 : 6}
                  className={`fd-beci__node-dot fd-beci__node-dot--condition${isActive ? ' is-active' : ''}`}
                />
                <text x={x} y={y + 22} className="fd-beci__condition-label" textAnchor="middle">
                  {label}
                </text>
              </g>
            )
          })}
        </svg>

        <div className="fd-beci__nodes" role="list" aria-label="Framework nodes">
          {BECI_NODES.map((node) => {
            const selected = node.id === activeId
            return (
              <button
                key={node.id}
                type="button"
                role="listitem"
                className={`fd-beci__node-btn fd-beci__node-btn--${node.layer}${selected ? ' is-active' : ''}`}
                aria-pressed={selected}
                onClick={() => setActiveId(node.id)}
              >
                <span className="fd-beci__node-btn-label">{node.label}</span>
                <span className="fd-beci__node-btn-layer">{LAYER_LABELS[node.layer]}</span>
              </button>
            )
          })}
        </div>

        <div className="fd-beci__detail" role="region" aria-live="polite">
          <span className="fd-beci__detail-layer">{LAYER_LABELS[active.layer]}</span>
          <h4 className="fd-beci__detail-title">{active.label}</h4>
          <p className="fd-beci__detail-text">{active.description}</p>
        </div>
      </div>

      <p className="fd-beci__boundary">{BECI_FRAMEWORK.boundary}</p>
    </article>
  )
}
