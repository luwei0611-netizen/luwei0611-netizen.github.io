import { useEffect, useRef } from 'react'

type ImageLightboxProps = {
  src: string
  alt: string
  onClose: () => void
}

export function ImageLightbox({ src, alt, onClose }: ImageLightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [onClose])

  return (
    <div
      className="cs-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`Expanded view: ${alt}`}
    >
      <button
        type="button"
        className="cs-lightbox__backdrop"
        aria-label="Close expanded image"
        onClick={onClose}
      />
      <div className="cs-lightbox__panel">
        <button
          ref={closeRef}
          type="button"
          className="cs-lightbox__close"
          onClick={onClose}
          aria-label="Close expanded image"
        >
          CLOSE
        </button>
        <img src={src} alt={alt} className="cs-lightbox__image" />
      </div>
    </div>
  )
}
