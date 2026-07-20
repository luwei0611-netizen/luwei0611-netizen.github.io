import type { EmotionBranch } from '../../data/currentStudy'

type BranchDetailsProps = {
  branch: EmotionBranch
}

export function BranchDetails({ branch }: BranchDetailsProps) {
  return (
    <dl className="cs-branch-details">
      <div className="cs-branch-details__row">
        <dt>Recognised state</dt>
        <dd>{branch.recognisedState}</dd>
      </div>
      <div className="cs-branch-details__row">
        <dt>NPC decision</dt>
        <dd>{branch.npcDecision}</dd>
      </div>
      <div className="cs-branch-details__row">
        <dt>What changed next</dt>
        <dd>{branch.consequence}</dd>
      </div>
    </dl>
  )
}
