import { useEffect, useRef, type RefObject } from 'react'
import type { ArchiveArtwork } from '../../data/prototypeArchive'

type ArtifactViewerProps = {
  artwork: ArchiveArtwork
  onClose: () => void
  triggerRef: RefObject<HTMLElement | null>
}

export function ArtifactViewer({ artwork, onClose, triggerRef }: ArtifactViewerProps) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    const trigger = triggerRef.current
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
      trigger?.focus()
    }
  }, [onClose, triggerRef])

  return (
    <div
      className="pa-viewer"
      role="dialog"
      aria-modal="true"
      aria-label={`Expanded artwork: ${artwork.label}`}
    >
      <button
        type="button"
        className="pa-viewer__backdrop"
        aria-label="Close expanded artwork"
        onClick={onClose}
      />
      <div className="pa-viewer__panel">
        <button
          ref={closeRef}
          type="button"
          className="pa-viewer__close"
          onClick={onClose}
          aria-label="Close expanded artwork"
        >
          CLOSE
        </button>
        <img src={artwork.src} alt={artwork.alt} className="pa-viewer__image" />
        <p className="pa-viewer__label">{artwork.label}</p>
      </div>
    </div>
  )
}
