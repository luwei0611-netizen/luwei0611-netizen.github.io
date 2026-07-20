import { useEffect, useRef, type RefObject } from 'react'

type EpilogueCursorLightProps = {
  enabled: boolean
  sectionRef: RefObject<HTMLElement | null>
}

const LERP = 0.16

/**
 * Softer cursor illumination for the epilogue — lower intensity than #origin.
 */
export function EpilogueCursorLight({ enabled, sectionRef }: EpilogueCursorLightProps) {
  const glowRef = useRef<HTMLDivElement>(null)
  const target = useRef({ x: 0, y: 0 })
  const current = useRef({ x: 0, y: 0 })
  const visible = useRef(false)
  const raf = useRef(0)

  useEffect(() => {
    if (!enabled) return

    const section = sectionRef.current
    const glow = glowRef.current
    if (!section || !glow) return

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t

    const tick = () => {
      current.current.x = lerp(current.current.x, target.current.x, LERP)
      current.current.y = lerp(current.current.y, target.current.y, LERP)
      glow.style.transform = `translate3d(${current.current.x}px, ${current.current.y}px, 0) translate(-50%, -50%)`
      glow.style.opacity = visible.current ? '0.55' : '0'
      raf.current = requestAnimationFrame(tick)
    }

    raf.current = requestAnimationFrame(tick)

    const onMove = (event: PointerEvent) => {
      const rect = section.getBoundingClientRect()
      target.current.x = event.clientX - rect.left
      target.current.y = event.clientY - rect.top
      visible.current = true
    }

    const onEnter = (event: PointerEvent) => {
      const rect = section.getBoundingClientRect()
      target.current = { x: event.clientX - rect.left, y: event.clientY - rect.top }
      current.current = { ...target.current }
      visible.current = true
    }

    const onLeave = () => {
      visible.current = false
    }

    section.addEventListener('pointermove', onMove)
    section.addEventListener('pointerenter', onEnter)
    section.addEventListener('pointerleave', onLeave)

    return () => {
      cancelAnimationFrame(raf.current)
      section.removeEventListener('pointermove', onMove)
      section.removeEventListener('pointerenter', onEnter)
      section.removeEventListener('pointerleave', onLeave)
    }
  }, [enabled, sectionRef])

  if (!enabled) return null

  return (
    <div className="ep-cursor-root" aria-hidden="true">
      <div ref={glowRef} className="ep-cursor-light">
        <span className="ep-cursor-light__ambient" />
        <span className="ep-cursor-light__core" />
      </div>
    </div>
  )
}
