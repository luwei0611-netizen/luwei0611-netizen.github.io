import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { STUDY_SCENES, type SceneId } from '../../data/currentStudy'
import { BranchDetails } from './BranchDetails'
import { EmotionSelector } from './EmotionSelector'
import { ImageLightbox } from './ImageLightbox'
import { SceneSelector } from './SceneSelector'

type EmotionBranchExplorerProps = {
  reducedMotion: boolean
}

type SelectionState = Record<SceneId, string>

const DEFAULT_SELECTION: SelectionState = {
  'witch-doctor': 'calm',
  merchant: 'calm',
}

function preloadImages(paths: ReadonlyArray<string>) {
  paths.forEach((src) => {
    const img = new Image()
    img.src = src
  })
}

export function EmotionBranchExplorer({ reducedMotion }: EmotionBranchExplorerProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const [sceneId, setSceneId] = useState<SceneId>('witch-doctor')
  const [selection, setSelection] = useState<SelectionState>(DEFAULT_SELECTION)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [isCompact, setIsCompact] = useState(false)

  const allImages = useMemo(
    () => STUDY_SCENES.flatMap((scene) => scene.branches.map((b) => b.image)),
    [],
  )

  useEffect(() => {
    preloadImages(allImages)
  }, [allImages])

  useEffect(() => {
    const query = window.matchMedia('(max-width: 768px)')
    const update = () => setIsCompact(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  const scene = STUDY_SCENES.find((item) => item.id === sceneId) ?? STUDY_SCENES[0]
  const activeBranchId = selection[sceneId]
  const activeBranch =
    scene.branches.find((branch) => branch.id === activeBranchId) ?? scene.branches[0]
  const branchIndex = scene.branches.findIndex((branch) => branch.id === activeBranch.id)

  const selectBranch = useCallback((branchId: string) => {
    setSelection((prev) => ({ ...prev, [sceneId]: branchId }))
  }, [sceneId])

  const stepBranch = useCallback(
    (direction: -1 | 1) => {
      const nextIndex =
        (branchIndex + direction + scene.branches.length) % scene.branches.length
      selectBranch(scene.branches[nextIndex].id)
    },
    [branchIndex, scene.branches, selectBranch],
  )

  const onPanelKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      stepBranch(1)
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      stepBranch(-1)
    }
  }

  return (
    <section
      className="cs-explorer"
      aria-labelledby="cs-scene-explorer"
      onKeyDown={onPanelKeyDown}
    >
      <h3 className="cs-scene__title" id="cs-scene-explorer">
        Interactive emotion branch explorer
      </h3>
      <p className="cs-scene__lede">
        Player-written expression enters bounded interpretation, then authored NPC rules,
        then visible gameplay consequences.
      </p>

      <SceneSelector
        scenes={STUDY_SCENES}
        activeSceneId={sceneId}
        onSelect={setSceneId}
      />

      <div
        ref={panelRef}
        className="cs-explorer__panel"
        id={`cs-explorer-panel-${sceneId}`}
        role="tabpanel"
        tabIndex={0}
        aria-label={`${scene.tabLabel} emotion branches`}
      >
        <div className="cs-explorer__stage">
          <button
            type="button"
            className="cs-explorer__nav cs-explorer__nav--prev"
            onClick={() => stepBranch(-1)}
            aria-label="Previous emotion state"
          >
            ←
          </button>

          <div className="cs-explorer__image-wrap">
            <button
              type="button"
              className="cs-explorer__image-btn"
              onClick={() => setLightboxOpen(true)}
              aria-label={`Expand screenshot: ${activeBranch.imageAlt}`}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeBranch.image}
                  src={activeBranch.image}
                  alt={activeBranch.imageAlt}
                  className="cs-explorer__image"
                  initial={reducedMotion ? false : { opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reducedMotion ? undefined : { opacity: 0, scale: 1.01 }}
                  transition={{ duration: reducedMotion ? 0.15 : 0.38 }}
                  loading="eager"
                  decoding="async"
                />
              </AnimatePresence>
            </button>
            <button
              type="button"
              className="cs-explorer__expand"
              onClick={() => setLightboxOpen(true)}
            >
              EXPAND IMAGE
            </button>
          </div>

          <button
            type="button"
            className="cs-explorer__nav cs-explorer__nav--next"
            onClick={() => stepBranch(1)}
            aria-label="Next emotion state"
          >
            →
          </button>
        </div>

        <EmotionSelector
          branches={scene.branches}
          activeBranchId={activeBranch.id}
          onSelect={selectBranch}
          layout={isCompact ? 'rail' : 'orbit'}
        />

        <BranchDetails branch={activeBranch} />
      </div>

      <AnimatePresence>
        {lightboxOpen ? (
          <ImageLightbox
            src={activeBranch.image}
            alt={activeBranch.imageAlt}
            onClose={() => setLightboxOpen(false)}
          />
        ) : null}
      </AnimatePresence>
    </section>
  )
}
