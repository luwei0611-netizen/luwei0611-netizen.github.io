import { useEffect, useRef, useState } from 'react'
import { PARTICIPANT_OUTCOME } from '../../data/findings'

type ParticipantOutcomeVisualProps = {
  reducedMotion: boolean
}

type NodeOutcome = 'higher-a' | 'equal' | 'lower-a'

const NODE_OUTCOMES: ReadonlyArray<NodeOutcome> = [
  ...Array<NodeOutcome>(22).fill('higher-a'),
  'equal',
  'lower-a',
]

function nodePosition(outcome: NodeOutcome, index: number) {
  const cx = 400
  const cy = 200
  const spread = 140
  const row = Math.floor(index / 8)
  const col = index % 8
  const jitterX = (col - 3.5) * 18 + (row % 2) * 9
  const jitterY = (row - 1.5) * 22

  if (outcome === 'equal') {
    return { x: cx, y: cy, outcome }
  }
  if (outcome === 'higher-a') {
    return { x: cx - spread - 40 + jitterX * 0.3, y: cy + jitterY, outcome }
  }
  return { x: cx + spread + 40 + jitterX * 0.3, y: cy + jitterY, outcome }
}

const NODES = NODE_OUTCOMES.map((outcome, i) => nodePosition(outcome, i))

export function ParticipantOutcomeVisual({ reducedMotion }: ParticipantOutcomeVisualProps) {
  const sceneRef = useRef<HTMLElement>(null)
  const [active, setActive] = useState(false)

  useEffect(() => {
    const el = sceneRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setActive(true)
      },
      { threshold: 0.15 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const entered = active || reducedMotion
  const { conditionA, conditionB, stats } = PARTICIPANT_OUTCOME
  const scaleMin = 1
  const scaleMax = 7
  const aY = 280 - ((conditionA.mean - scaleMin) / (scaleMax - scaleMin)) * 200
  const bY = 280 - ((conditionB.mean - scaleMin) / (scaleMax - scaleMin)) * 200

  return (
    <article
      ref={sceneRef}
      className={`fd-scene fd-scene--outcome${entered ? ' is-active' : ''}`}
      aria-labelledby="fd-outcome-heading"
    >
      <header className="fd-scene__header">
        <p className="fd-scene__label">THE CENTRAL RESULT</p>
        <h3 className="fd-scene__title" id="fd-outcome-heading">
          Perceived influence across matched participants
        </h3>
      </header>

      <p className="sr-only">{PARTICIPANT_OUTCOME.srSummary}</p>

      <div className="fd-outcome__visual" role="img" aria-label={PARTICIPANT_OUTCOME.srSummary}>
        <svg
          className="fd-outcome__svg"
          viewBox="0 0 800 420"
          aria-hidden="true"
        >
          <text x="120" y="50" className="fd-outcome__axis-label">
            CONDITION A
          </text>
          <text x="520" y="50" className="fd-outcome__axis-label">
            CONDITION B
          </text>

          <line x1="200" y1="80" x2="200" y2="300" className="fd-outcome__scale-line" />
          <line x1="600" y1="80" x2="600" y2="300" className="fd-outcome__scale-line" />

          {[1, 2, 3, 4, 5, 6, 7].map((tick) => {
            const y = 280 - ((tick - scaleMin) / (scaleMax - scaleMin)) * 200
            return (
              <g key={tick}>
                <line x1="188" y1={y} x2="212" y2={y} className="fd-outcome__tick" />
                <line x1="588" y1={y} x2="612" y2={y} className="fd-outcome__tick" />
                <text x="175" y={y + 4} className="fd-outcome__tick-label" textAnchor="end">
                  {tick}
                </text>
                <text x="625" y={y + 4} className="fd-outcome__tick-label">
                  {tick}
                </text>
              </g>
            )
          })}

          <circle cx="200" cy={aY} r="10" className="fd-outcome__mean fd-outcome__mean--a" />
          <circle cx="600" cy={bY} r="10" className="fd-outcome__mean fd-outcome__mean--b" />
          <line x1="210" y1={aY} x2="590" y2={bY} className="fd-outcome__diff-line" />

          {NODES.map((node, i) => (
            <circle
              key={i}
              cx={entered ? node.x : 400}
              cy={entered ? node.y : 200}
              r={node.outcome === 'equal' ? 5 : 4}
              className={`fd-outcome__node fd-outcome__node--${node.outcome}`}
              style={{ transitionDelay: reducedMotion ? '0ms' : `${i * 25}ms` }}
            />
          ))}
        </svg>

        <div className="fd-outcome__ratio">
          <span className="fd-outcome__ratio-value">{PARTICIPANT_OUTCOME.ratioLabel}</span>
          <span className="fd-outcome__ratio-line">{PARTICIPANT_OUTCOME.supportLine}</span>
        </div>
      </div>

      <div className="fd-outcome__comparison">
        <div className="fd-outcome__condition">
          <span className="fd-outcome__condition-label">{conditionA.label}</span>
          <span className="fd-outcome__condition-name">{conditionA.name}</span>
          <span className="fd-outcome__condition-mean">
            Mean perceived influence: <strong>{conditionA.mean.toFixed(2)}</strong>
          </span>
        </div>
        <div className="fd-outcome__condition">
          <span className="fd-outcome__condition-label">{conditionB.label}</span>
          <span className="fd-outcome__condition-name">{conditionB.name}</span>
          <span className="fd-outcome__condition-mean">
            Mean perceived influence: <strong>{conditionB.mean.toFixed(2)}</strong>
          </span>
        </div>
      </div>

      <dl className="fd-outcome__stats">
        <div className="fd-outcome__stat">
          <dt>Mean paired difference</dt>
          <dd>{stats.meanDiff.toFixed(2)}</dd>
        </div>
        <div className="fd-outcome__stat">
          <dt>95% CI</dt>
          <dd>{stats.ci}</dd>
        </div>
        <div className="fd-outcome__stat">
          <dt>t({stats.df})</dt>
          <dd>{stats.t}</dd>
        </div>
        <div className="fd-outcome__stat">
          <dt>p</dt>
          <dd>{stats.p}</dd>
        </div>
        <div className="fd-outcome__stat">
          <dt>dz</dt>
          <dd>{stats.dz}</dd>
        </div>
      </dl>

      <ul className="fd-outcome__counterpoints">
        {PARTICIPANT_OUTCOME.counterpoints.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </article>
  )
}
