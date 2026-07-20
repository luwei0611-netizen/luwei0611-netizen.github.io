import type { SceneId, StudyScene } from '../../data/currentStudy'

type SceneSelectorProps = {
  scenes: ReadonlyArray<StudyScene>
  activeSceneId: SceneId
  onSelect: (id: SceneId) => void
}

export function SceneSelector({ scenes, activeSceneId, onSelect }: SceneSelectorProps) {
  return (
    <div className="cs-scene-tabs" role="tablist" aria-label="Encounter scenes">
      {scenes.map((scene) => {
        const selected = scene.id === activeSceneId
        return (
          <button
            key={scene.id}
            type="button"
            role="tab"
            className={`cs-scene-tabs__btn${selected ? ' is-active' : ''}`}
            aria-selected={selected}
            aria-controls={`cs-explorer-panel-${scene.id}`}
            tabIndex={selected ? 0 : -1}
            onClick={() => onSelect(scene.id)}
          >
            <span className="cs-scene-tabs__label">{scene.tabLabel}</span>
            <span className="cs-scene-tabs__desc">{scene.tabDescriptor}</span>
          </button>
        )
      })}
    </div>
  )
}
