import { useEffect, useRef } from 'react'

type OriginCursorLightProps = {
  enabled: boolean
  sectionRef: React.RefObject<HTMLElement | null>
}

const MAX_RIPPLES = 3
const LERP = 0.2

const INTERACTIVE_SELECTOR =
  'a, button, video, .origin__progress-btn, .origin__continue, .chapter-nav__link, .memory-constellation__video-shell, .memory-constellation__video'

/**
 * Enlarged cursor glow + click awaken ripples for #origin.
 * No React state on pointermove — rAF + direct DOM updates only.
 */
export function OriginCursorLight({ enabled, sectionRef }: OriginCursorLightProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const ripplesRef = useRef<HTMLDivElement>(null)
  const target = useRef({ x: 0, y: 0 })
  const current = useRef({ x: 0, y: 0 })
  const visible = useRef(false)
  const interactive = useRef(false)
  const nearConstellation = useRef(false)
  const activeRipples = useRef(0)
  const raf = useRef(0)

  useEffect(() => {
    if (!enabled) return

    const section = sectionRef.current
    const glow = glowRef.current
    const ripples = ripplesRef.current
    if (!section || !glow || !ripples) return

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t

    const tick = () => {
      current.current.x = lerp(current.current.x, target.current.x, LERP)
      current.current.y = lerp(current.current.y, target.current.y, LERP)

      const opacity = visible.current ? 1 : 0
      const primary = interactive.current ? 118 : nearConstellation.current ? 148 : 138
      const ambient = interactive.current ? 200 : nearConstellation.current ? 240 : 220
      const core = interactive.current ? 0.95 : 0.82
      const mid = interactive.current ? 0.26 : 0.22

      glow.style.transform = `translate3d(${current.current.x}px, ${current.current.y}px, 0) translate(-50%, -50%)`
      glow.style.opacity = String(opacity)
      glow.style.setProperty('--cursor-primary', `${primary}px`)
      glow.style.setProperty('--cursor-ambient', `${ambient}px`)
      glow.style.setProperty('--cursor-core', String(core))
      glow.style.setProperty('--cursor-mid', String(mid))
      glow.classList.toggle('is-interactive', interactive.current)
      glow.classList.toggle('is-near-constellation', nearConstellation.current)
      section.classList.toggle('origin--cursor-near-constellation', nearConstellation.current)
      section.classList.toggle('origin--cursor-interactive', interactive.current)

      raf.current = requestAnimationFrame(tick)
    }

    raf.current = requestAnimationFrame(tick)

    const spawnRipple = (x: number, y: number) => {
      if (activeRipples.current >= MAX_RIPPLES) {
        const oldest = ripples.querySelector('.origin-cursor-ripple')
        oldest?.remove()
        activeRipples.current = Math.max(0, activeRipples.current - 1)
      }

      const node = document.createElement('div')
      node.className = 'origin-cursor-ripple'
      node.style.left = `${x}px`
      node.style.top = `${y}px`
      node.setAttribute('aria-hidden', 'true')

      node.innerHTML = `
        <span class="origin-cursor-ripple__bloom"></span>
        <span class="origin-cursor-ripple__ring origin-cursor-ripple__ring--1"></span>
        <span class="origin-cursor-ripple__ring origin-cursor-ripple__ring--2"></span>
        <span class="origin-cursor-ripple__ring origin-cursor-ripple__ring--3"></span>
      `

      ripples.appendChild(node)
      activeRipples.current += 1
      section.classList.add('origin--cursor-awaken')

      window.setTimeout(() => {
        section.classList.remove('origin--cursor-awaken')
      }, 700)

      window.setTimeout(() => {
        node.remove()
        activeRipples.current = Math.max(0, activeRipples.current - 1)
      }, 1250)
    }

    const onMove = (event: PointerEvent) => {
      const rect = section.getBoundingClientRect()
      target.current.x = event.clientX - rect.left
      target.current.y = event.clientY - rect.top
      visible.current = true

      const el = event.target
      interactive.current =
        el instanceof Element && Boolean(el.closest(INTERACTIVE_SELECTOR))

      nearConstellation.current =
        el instanceof Element &&
        Boolean(el.closest('.origin__center, .memory-constellation'))
    }

    const onEnter = (event: PointerEvent) => {
      const rect = section.getBoundingClientRect()
      const x = event.clientX - rect.left
      const y = event.clientY - rect.top
      target.current = { x, y }
      current.current = { x, y }
      visible.current = true
    }

    const onLeave = () => {
      visible.current = false
      interactive.current = false
      nearConstellation.current = false
      section.classList.remove(
        'origin--cursor-near-constellation',
        'origin--cursor-interactive',
        'origin--cursor-awaken',
      )
      ripples.replaceChildren()
      activeRipples.current = 0
    }

    const onClick = (event: MouseEvent) => {
      if (event.button !== 0) return
      const rect = section.getBoundingClientRect()
      spawnRipple(event.clientX - rect.left, event.clientY - rect.top)
    }

    section.addEventListener('pointermove', onMove)
    section.addEventListener('pointerenter', onEnter)
    section.addEventListener('pointerleave', onLeave)
    section.addEventListener('click', onClick)

    return () => {
      cancelAnimationFrame(raf.current)
      section.removeEventListener('pointermove', onMove)
      section.removeEventListener('pointerenter', onEnter)
      section.removeEventListener('pointerleave', onLeave)
      section.removeEventListener('click', onClick)
      section.classList.remove(
        'origin--cursor-near-constellation',
        'origin--cursor-interactive',
        'origin--cursor-awaken',
      )
      ripples.replaceChildren()
      activeRipples.current = 0
    }
  }, [enabled, sectionRef])

  if (!enabled) return null

  return (
    <div ref={rootRef} className="origin-cursor-root" aria-hidden="true">
      <div ref={glowRef} className="origin-cursor-light">
        <span className="origin-cursor-light__ambient" />
        <span className="origin-cursor-light__primary" />
        <span className="origin-cursor-light__core" />
      </div>
      <div ref={ripplesRef} className="origin-cursor-ripples" />
    </div>
  )
}
