import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from 'react'
import { ARCHIVE_ARTWORKS, ARCHIVE_IDENTITY } from '../../data/prototypeArchive'
import { ArtifactViewer } from './ArtifactViewer'

type ArtifactOrbitProps = {
  reducedMotion: boolean
}

export function ArtifactOrbit({ reducedMotion }: ArtifactOrbitProps) {
  const [index, setIndex] = useState(0)
  const [viewerOpen, setViewerOpen] = useState(false)
  const [dragOffset, setDragOffset] = useState(0)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const dragStartX = useRef<number | null>(null)
  const orbitRef = useRef<HTMLDivElement>(null)

  const total = ARCHIVE_ARTWORKS.length
  const current = ARCHIVE_ARTWORKS[index]!
  const prevIndex = (index - 1 + total) % total
  const nextIndex = (index + 1) % total

  const goTo = useCallback((next: number) => {
    setIndex(((next % total) + total) % total)
    setDragOffset(0)
  }, [total])

  const goPrev = useCallback(() => goTo(index - 1), [goTo, index])
  const goNext = useCallback(() => goTo(index + 1), [goTo, index])

  useEffect(() => {
    const preload = (i: number) => {
      const img = new Image()
      img.src = ARCHIVE_ARTWORKS[i]!.src
    }
    preload(prevIndex)
    preload(nextIndex)
  }, [prevIndex, nextIndex])

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      goPrev()
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      goNext()
    }
  }

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    dragStartX.current = event.clientX
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return
    setDragOffset(event.clientX - dragStartX.current)
  }

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return
    const delta = event.clientX - dragStartX.current
    dragStartX.current = null
    setDragOffset(0)
    if (Math.abs(delta) > 60) {
      if (delta > 0) goPrev()
      else goNext()
    }
  }

  const counter = `${String(current.index).padStart(2, '0')} / ${String(total).padStart(2, '0')}`

  return (
    <div
      ref={orbitRef}
      className={`pa-orbit${reducedMotion ? ' pa-orbit--reduced' : ''}`}
      onKeyDown={onKeyDown}
      tabIndex={0}
      role="region"
      aria-label="Prototype archive artwork selector"
    >
      <div className="pa-orbit__stage">
        <button
          type="button"
          className="pa-orbit__nav pa-orbit__nav--prev"
          onClick={goPrev}
          aria-label="Previous artwork"
        >
          <span aria-hidden="true">←</span>
        </button>

        <div
          className="pa-orbit__artwork-wrap"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          style={{ '--drag': `${dragOffset}px` } as CSSProperties}
        >
          {ARCHIVE_ARTWORKS.map((artwork, i) => {
            const isCurrent = i === index
            const isAdjacent = i === prevIndex || i === nextIndex
            if (!isCurrent && !isAdjacent && !reducedMotion) return null
            return (
              <div
                key={artwork.id}
                className={[
                  'pa-orbit__slide',
                  isCurrent ? 'is-current' : '',
                  i === prevIndex ? 'is-prev' : '',
                  i === nextIndex ? 'is-next' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                aria-hidden={!isCurrent}
              >
                <button
                  ref={isCurrent ? triggerRef : undefined}
                  type="button"
                  className="pa-orbit__artwork-btn"
                  onClick={() => isCurrent && setViewerOpen(true)}
                  aria-label={isCurrent ? `Expand artwork: ${artwork.label}` : undefined}
                  tabIndex={isCurrent ? 0 : -1}
                >
                  <img
                    src={artwork.src}
                    alt={artwork.alt}
                    className="pa-orbit__image"
                    loading={isCurrent || isAdjacent ? 'eager' : 'lazy'}
                    draggable={false}
                  />
                </button>
              </div>
            )
          })}
        </div>

        <button
          type="button"
          className="pa-orbit__nav pa-orbit__nav--next"
          onClick={goNext}
          aria-label="Next artwork"
        >
          <span aria-hidden="true">→</span>
        </button>
      </div>

      <div className="pa-orbit__meta">
        <span className="pa-orbit__counter" aria-live="polite">
          {counter}
        </span>
        <span className="pa-orbit__label">{current.label}</span>
        <span className="pa-orbit__descriptor">{ARCHIVE_IDENTITY.descriptor}</span>
        <button
          type="button"
          className="pa-orbit__expand"
          onClick={() => setViewerOpen(true)}
        >
          EXPAND ARTWORK
        </button>
      </div>

      <div className="pa-orbit__rail" role="toolbar" aria-label="Select artwork">
        {ARCHIVE_ARTWORKS.map((artwork, i) => (
          <button
            key={artwork.id}
            type="button"
            className={`pa-orbit__node${i === index ? ' is-active' : ''}`}
            aria-pressed={i === index}
            aria-label={`${artwork.label}, ${String(artwork.index).padStart(2, '0')} of ${String(total).padStart(2, '0')}`}
            onClick={() => goTo(i)}
          >
            <span className="pa-orbit__node-num">{String(artwork.index).padStart(2, '0')}</span>
          </button>
        ))}
      </div>

      {viewerOpen && (
        <ArtifactViewer
          artwork={current}
          onClose={() => setViewerOpen(false)}
          triggerRef={triggerRef}
        />
      )}
    </div>
  )
}
