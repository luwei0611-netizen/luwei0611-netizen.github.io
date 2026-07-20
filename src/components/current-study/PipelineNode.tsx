import type { PipelineNode as PipelineNodeData } from '../../data/currentStudy'

type PipelineNodeProps = {
  node: PipelineNodeData
  index: number
  isActive: boolean
  isLit: boolean
  onSelect: () => void
}

export function PipelineNode({
  node,
  index,
  isActive,
  isLit,
  onSelect,
}: PipelineNodeProps) {
  return (
    <li className="cs-pipeline__item">
      <button
        type="button"
        className={`cs-pipeline__node${isActive ? ' is-active' : ''}${isLit ? ' is-lit' : ''}`}
        onClick={onSelect}
        aria-pressed={isActive}
        aria-label={`${node.label}. ${node.description}`}
      >
        <span className="cs-pipeline__node-index" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="cs-pipeline__node-label">{node.label}</span>
        <span className="cs-pipeline__node-glow" aria-hidden="true" />
      </button>
      {index < 3 ? (
        <span className="cs-pipeline__connector" aria-hidden="true">
          <span className="cs-pipeline__connector-line" />
          <span className="cs-pipeline__connector-signal" />
        </span>
      ) : null}
    </li>
  )
}
