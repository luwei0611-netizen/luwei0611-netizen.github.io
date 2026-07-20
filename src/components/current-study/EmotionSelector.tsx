import type { CSSProperties } from 'react'
import type { EmotionBranch } from '../../data/currentStudy'

type EmotionSelectorProps = {
  branches: ReadonlyArray<EmotionBranch>
  activeBranchId: string
  onSelect: (id: string) => void
  layout?: 'orbit' | 'rail'
}

export function EmotionSelector({
  branches,
  activeBranchId,
  onSelect,
  layout = 'orbit',
}: EmotionSelectorProps) {
  const count = branches.length

  return (
    <div
      className={`cs-emotion-select cs-emotion-select--${layout}`}
      role="radiogroup"
      aria-label="Emotion states"
    >
      {layout === 'orbit' ? (
        <svg
          className="cs-emotion-select__orbit-ring"
          viewBox="0 0 400 120"
          aria-hidden="true"
          preserveAspectRatio="xMidYMid meet"
        >
          <path
            className="cs-emotion-select__orbit-path"
            d="M 30 60 Q 200 8 370 60"
            fill="none"
          />
        </svg>
      ) : null}

      <ul className="cs-emotion-select__list">
        {branches.map((branch, index) => {
          const active = branch.id === activeBranchId
          const orbitStyle =
            layout === 'orbit'
              ? ({
                  '--orbit-index': index,
                  '--orbit-count': count,
                } as CSSProperties)
              : undefined

          return (
            <li key={branch.id} style={orbitStyle}>
              <button
                type="button"
                role="radio"
                aria-checked={active}
                className={`cs-emotion-select__node${active ? ' is-active' : ''}`}
                onClick={() => onSelect(branch.id)}
              >
                <span className="cs-emotion-select__dot" aria-hidden="true" />
                <span className="cs-emotion-select__label">{branch.label}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
