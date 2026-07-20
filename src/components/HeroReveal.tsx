import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
} from 'react'
import { animate, useMotionValue, useSpring } from 'framer-motion'

/** Desktop reveal radius — tune via this constant (180–260). */
export const REVEAL_RADIUS = 220
const CTA_RADIUS = 290
const BURST_RADIUS = 520
const TOUCH_RADIUS = 160
const PARTICLE_COUNT = 6
const SPRING = { stiffness: 130, damping: 26, mass: 0.75 }

export type HeroRevealHandle = {
  enter: (x: number, y: number) => void
  move: (x: number, y: number) => void
  leave: () => void
  setCtaHover: (active: boolean) => void
  burstExpand: () => void
}

type Particle = {
  id: number
  angle: number
  radiusOffset: number
  size: number
  drift: number
  phase: number
}

type HeroRevealProps = {
  reducedMotion: boolean
  isTouch: boolean
}

function buildParticles(): Particle[] {
  return Array.from({ length: PARTICLE_COUNT }, (_, id) => ({
    id,
    angle: (Math.PI * 2 * id) / PARTICLE_COUNT + Math.random() * 0.3,
    radiusOffset: -10 + Math.random() * 24,
    size: 2 + Math.random() * 2,
    drift: 0.35 + Math.random() * 0.5,
    phase: Math.random() * Math.PI * 2,
  }))
}

function maskValue(x: number, y: number, radius: number, opacity: number) {
  const soft = Math.max(radius * 0.62, 56)
  const wobbleX = Math.sin(x * 0.01) * 4
  const wobbleY = Math.cos(y * 0.01) * 3
  return `radial-gradient(circle ${radius + soft}px at ${x + wobbleX}px ${y + wobbleY}px, rgba(0,0,0,${opacity}) 0%, rgba(0,0,0,${opacity * 0.95}) ${radius * 0.38}px, rgba(0,0,0,${opacity * 0.5}) ${radius * 0.72}px, rgba(0,0,0,0) ${radius + soft}px)`
}

export const HeroReveal = forwardRef<HeroRevealHandle, HeroRevealProps>(
  function HeroReveal({ reducedMotion, isTouch }, ref) {
    const rootRef = useRef<HTMLDivElement>(null)
    const awakenedRef = useRef<HTMLImageElement>(null)
    const particleRefs = useRef<(HTMLSpanElement | null)[]>([])
    const particles = useRef(buildParticles()).current
    const inside = useRef(false)
    const ctaHover = useRef(false)
    const touchDragging = useRef(false)

    const rawX = useMotionValue(0)
    const rawY = useMotionValue(0)
    const mouseX = useSpring(rawX, SPRING)
    const mouseY = useSpring(rawY, SPRING)
    const radius = useMotionValue(0)
    const opacity = useMotionValue(0)

    useEffect(() => {
      const el = rootRef.current
      if (!el) return

      const { width, height } = el.getBoundingClientRect()
      rawX.jump(width * 0.58)
      rawY.jump(height * 0.52)
    }, [rawX, rawY])

    // Touch / coarse pointer: slow automatic partial reveal + drag support
    useEffect(() => {
      if (reducedMotion || !isTouch) return

      const el = rootRef.current
      if (!el) return

      const { width, height } = el.getBoundingClientRect()
      const cx = width * 0.56
      const cy = height * 0.5
      rawX.jump(cx)
      rawY.jump(cy)
      mouseX.jump(cx)
      mouseY.jump(cy)

      animate(opacity, 0.85, { duration: 1.1, ease: [0.22, 1, 0.36, 1] })
      animate(radius, TOUCH_RADIUS, {
        type: 'spring',
        stiffness: 60,
        damping: 18,
      })

      let frame = 0
      const start = performance.now()

      const breathe = (now: number) => {
        if (!touchDragging.current) {
          const t = (now - start) * 0.00055
          const pulse = TOUCH_RADIUS + Math.sin(t) * 28
          radius.set(pulse)
          const driftX = cx + Math.sin(t * 0.7) * 18
          const driftY = cy + Math.cos(t * 0.55) * 12
          rawX.set(driftX)
          rawY.set(driftY)
        }
        frame = requestAnimationFrame(breathe)
      }

      frame = requestAnimationFrame(breathe)

      const onPointerDown = (event: PointerEvent) => {
        touchDragging.current = true
        const rect = el.getBoundingClientRect()
        const x = event.clientX - rect.left
        const y = event.clientY - rect.top
        rawX.set(x)
        rawY.set(y)
        animate(radius, REVEAL_RADIUS, {
          type: 'spring',
          stiffness: 100,
          damping: 20,
        })
      }

      const onPointerMove = (event: PointerEvent) => {
        if (!touchDragging.current) return
        const rect = el.getBoundingClientRect()
        rawX.set(event.clientX - rect.left)
        rawY.set(event.clientY - rect.top)
      }

      const onPointerUp = () => {
        touchDragging.current = false
        animate(radius, TOUCH_RADIUS, {
          type: 'spring',
          stiffness: 70,
          damping: 18,
        })
      }

      el.addEventListener('pointerdown', onPointerDown)
      el.addEventListener('pointermove', onPointerMove)
      el.addEventListener('pointerup', onPointerUp)
      el.addEventListener('pointercancel', onPointerUp)

      return () => {
        cancelAnimationFrame(frame)
        el.removeEventListener('pointerdown', onPointerDown)
        el.removeEventListener('pointermove', onPointerMove)
        el.removeEventListener('pointerup', onPointerUp)
        el.removeEventListener('pointercancel', onPointerUp)
      }
    }, [isTouch, mouseX, mouseY, opacity, radius, rawX, rawY, reducedMotion])

    // Desktop cursor-follow render loop
    useEffect(() => {
      if (reducedMotion || isTouch) return

      let frame = 0

      const render = () => {
        const x = mouseX.get()
        const y = mouseY.get()
        const baseR = radius.get()
        const r = ctaHover.current ? Math.max(baseR, CTA_RADIUS) : baseR
        const o = opacity.get()
        const img = awakenedRef.current
        const boost = ctaHover.current ? 1.7 : 1
        const sizeBoost = ctaHover.current ? 1.4 : 1

        if (img) {
          const gradient = maskValue(x, y, r, o)
          img.style.webkitMaskImage = gradient
          img.style.maskImage = gradient
          img.style.opacity = String(o > 0.01 ? 1 : 0)
        }

        const time = performance.now() * 0.001
        particles.forEach((particle, index) => {
          const node = particleRefs.current[index]
          if (!node) return

          if (o < 0.05 || r < 8) {
            node.style.opacity = '0'
            return
          }

          const wobble = Math.sin(time * particle.drift + particle.phase) * 10
          const angle =
            particle.angle + Math.sin(time * 0.45 + particle.phase) * 0.18
          const dist = r * 0.9 + particle.radiusOffset + wobble
          const px = x + Math.cos(angle) * dist
          const py = y + Math.sin(angle) * dist
          const pulse =
            0.35 +
            0.5 * (0.5 + 0.5 * Math.sin(time * (ctaHover.current ? 2.4 : 1.5) + particle.phase))

          node.style.left = `${px}px`
          node.style.top = `${py}px`
          node.style.width = `${particle.size * sizeBoost}px`
          node.style.height = `${particle.size * sizeBoost}px`
          node.style.opacity = String(Math.min(1, pulse * o * boost))
        })

        frame = requestAnimationFrame(render)
      }

      frame = requestAnimationFrame(render)
      return () => cancelAnimationFrame(frame)
    }, [isTouch, mouseX, mouseY, opacity, particles, radius, reducedMotion])

    // Touch render loop (mask only; particles off)
    useEffect(() => {
      if (reducedMotion || !isTouch) return

      let frame = 0
      const render = () => {
        const img = awakenedRef.current
        if (img) {
          const gradient = maskValue(
            mouseX.get(),
            mouseY.get(),
            radius.get(),
            opacity.get(),
          )
          img.style.webkitMaskImage = gradient
          img.style.maskImage = gradient
          img.style.opacity = '1'
        }
        frame = requestAnimationFrame(render)
      }
      frame = requestAnimationFrame(render)
      return () => cancelAnimationFrame(frame)
    }, [isTouch, mouseX, mouseY, opacity, radius, reducedMotion])

    useImperativeHandle(
      ref,
      () => ({
        enter: (x: number, y: number) => {
          if (reducedMotion || isTouch) return
          rawX.jump(x)
          rawY.jump(y)
          mouseX.jump(x)
          mouseY.jump(y)
          inside.current = true
          animate(radius, REVEAL_RADIUS, {
            type: 'spring',
            stiffness: 90,
            damping: 18,
            mass: 0.9,
          })
          animate(opacity, 1, { duration: 0.4, ease: [0.22, 1, 0.36, 1] })
        },
        move: (x: number, y: number) => {
          if (reducedMotion || isTouch) return
          rawX.set(x)
          rawY.set(y)
          if (!inside.current) {
            inside.current = true
            animate(radius, REVEAL_RADIUS, {
              type: 'spring',
              stiffness: 90,
              damping: 18,
              mass: 0.9,
            })
            animate(opacity, 1, { duration: 0.4, ease: [0.22, 1, 0.36, 1] })
          }
        },
        leave: () => {
          if (reducedMotion || isTouch) return
          inside.current = false
          ctaHover.current = false
          animate(radius, 0, {
            type: 'spring',
            stiffness: 110,
            damping: 22,
            mass: 0.85,
          })
          animate(opacity, 0, { duration: 0.35, ease: [0.4, 0, 0.2, 1] })
        },
        setCtaHover: (active: boolean) => {
          if (reducedMotion) return
          ctaHover.current = active
          if (!isTouch && inside.current) {
            animate(radius, active ? CTA_RADIUS : REVEAL_RADIUS, {
              type: 'spring',
              stiffness: 100,
              damping: 20,
            })
          }
        },
        burstExpand: () => {
          if (reducedMotion) return
          const el = rootRef.current
          if (el) {
            const { width, height } = el.getBoundingClientRect()
            rawX.set(width * 0.55)
            rawY.set(height * 0.48)
          }
          animate(opacity, 1, { duration: 0.25 })
          animate(radius, BURST_RADIUS, {
            type: 'spring',
            stiffness: 70,
            damping: 16,
          }).then(() => {
            if (isTouch) {
              animate(radius, TOUCH_RADIUS, {
                type: 'spring',
                stiffness: 80,
                damping: 20,
              })
            } else if (!inside.current) {
              animate(radius, 0, { duration: 0.8, ease: [0.4, 0, 0.2, 1] })
              animate(opacity, 0, { duration: 0.8, ease: [0.4, 0, 0.2, 1] })
            } else {
              animate(radius, REVEAL_RADIUS, {
                type: 'spring',
                stiffness: 90,
                damping: 20,
              })
            }
          })
        },
      }),
      [isTouch, mouseX, mouseY, opacity, radius, rawX, rawY, reducedMotion],
    )

    const modeClass = [
      'hero-reveal',
      reducedMotion ? 'hero-reveal--reduced' : '',
      isTouch && !reducedMotion ? 'hero-reveal--touch' : '',
    ]
      .filter(Boolean)
      .join(' ')

    return (
      <div ref={rootRef} className={modeClass} aria-hidden="true">
        <img
          className="hero-reveal__img hero-reveal__dormant"
          src="/images/hero-dormant.png"
          alt=""
          draggable={false}
        />
        <img
          ref={awakenedRef}
          className="hero-reveal__img hero-reveal__awakened"
          src="/images/hero-awakened.png"
          alt=""
          draggable={false}
          style={
            reducedMotion
              ? { opacity: 0 }
              : {
                  opacity: 0,
                  WebkitMaskImage: maskValue(0, 0, 0, 0),
                  maskImage: maskValue(0, 0, 0, 0),
                }
          }
        />

        {!reducedMotion && !isTouch && (
          <div className="hero-reveal__particles">
            {particles.map((particle, index) => (
              <span
                key={particle.id}
                ref={(node) => {
                  particleRefs.current[index] = node
                }}
                className="hero-reveal__particle"
              />
            ))}
          </div>
        )}

        <div className="hero-reveal__path-glow" aria-hidden="true" />
      </div>
    )
  },
)
