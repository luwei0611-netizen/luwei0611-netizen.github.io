import { useEffect, useId, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { OriginStageId } from '../../data/originStages'
import { ORIGIN_BUILD, STAGE_FRAGMENTS } from '../../data/originStages'

const MAIN_PATH =
  'M 48 18 C 78 22, 88 42, 82 58 C 76 76, 54 86, 36 78 C 18 70, 14 48, 26 32 C 34 22, 40 18, 48 18'

const ORBIT =
  'M 50 14 C 78 16, 90 38, 86 58 C 82 80, 58 90, 36 84 C 14 78, 10 48, 22 30 C 30 18, 40 14, 50 14'

const WAVE =
  'M 18 72 C 28 64, 34 80, 46 72 C 58 64, 64 80, 76 70 C 82 66, 86 68, 90 66'

const NODES = [
  { x: 50, y: 50, r: 7, delay: '0s' },
  { x: 48, y: 18, r: 3.2, delay: '0.4s' },
  { x: 82, y: 42, r: 3.6, delay: '0.8s' },
  { x: 72, y: 74, r: 3.1, delay: '1.2s' },
  { x: 28, y: 78, r: 3.4, delay: '0.2s' },
  { x: 18, y: 46, r: 3.0, delay: '1.0s' },
  { x: 34, y: 28, r: 2.6, delay: '1.5s' },
  { x: 66, y: 28, r: 2.8, delay: '0.6s' },
] as const

type MemoryConstellationProps = {
  stage: OriginStageId
  reducedMotion: boolean
  inView: boolean
  previewPulse: boolean
  showVideo: boolean
}

export function MemoryConstellation({
  stage,
  reducedMotion,
  inView,
  previewPulse,
  showVideo,
}: MemoryConstellationProps) {
  const uid = useId().replace(/:/g, '')
  const animating = inView && !reducedMotion
  const fragments = STAGE_FRAGMENTS[stage]

  return (
    <div
      className={[
        'memory-constellation',
        `memory-constellation--${stage}`,
        animating ? 'is-animating' : 'is-static',
        previewPulse ? 'is-preview-pulse' : '',
        showVideo ? 'is-build-focus' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      aria-hidden={!showVideo}
    >
      <div className="memory-constellation__glow" />
      <div className="memory-constellation__glow memory-constellation__glow--teal" />

      <svg
        className="memory-constellation__svg"
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <radialGradient id={`${uid}-core`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#D39A45" stopOpacity="0.55" />
            <stop offset="45%" stopColor="#A65F3C" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#D39A45" stopOpacity="0" />
          </radialGradient>
          <filter id={`${uid}-soft`} x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="1.2" />
          </filter>
        </defs>

        <ellipse
          className="memory-constellation__orbit"
          cx="50"
          cy="50"
          rx="34"
          ry="36"
          pathLength={1}
        />
        <path className="memory-constellation__orbit-path" d={ORBIT} pathLength={1} />
        <path className="memory-constellation__main-path" d={MAIN_PATH} pathLength={1} />
        <path className="memory-constellation__wave" d={WAVE} pathLength={1} />

        {(stage === 'question' || stage === 'explain' || stage === 'build') && (
          <g className="memory-constellation__network">
            {NODES.slice(1).map((node, index) => (
              <line
                key={index}
                className="memory-constellation__link"
                x1="50"
                y1="50"
                x2={node.x}
                y2={node.y}
                style={{ animationDelay: node.delay }}
              />
            ))}
          </g>
        )}

        {stage === 'question' && (
          <path
            className="memory-constellation__question-mark"
            d="M 44 34 C 44 28, 56 26, 56 36 C 56 44, 50 46, 50 52"
            pathLength={1}
          />
        )}

        {stage === 'explain' && (
          <circle className="memory-constellation__pulse-ring" cx="50" cy="50" r="16" />
        )}

        <circle
          className="memory-constellation__core-glow"
          cx="50"
          cy="50"
          r="18"
          fill={`url(#${uid}-core)`}
          filter={`url(#${uid}-soft)`}
        />

        {NODES.map((node, index) => (
          <circle
            key={index}
            className={`memory-constellation__node${index === 0 ? ' is-core' : ''}`}
            cx={node.x}
            cy={node.y}
            r={node.r}
            style={{ animationDelay: node.delay }}
          />
        ))}

        {!reducedMotion && (
          <circle
            className="memory-constellation__signal"
            r="1.8"
            style={{ offsetPath: `path('${MAIN_PATH}')` }}
          />
        )}

        <AnimatePresence mode="wait">
          {!showVideo && (
            <motion.g
              key={stage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.85 }}
            >
              {fragments.map((fragment, index) => (
                <text
                  key={fragment.word}
                  className="memory-constellation__fragment"
                  x={fragment.x}
                  y={fragment.y}
                  style={{ animationDelay: `${index * 0.35}s` }}
                >
                  {fragment.word}
                </text>
              ))}
            </motion.g>
          )}
        </AnimatePresence>
      </svg>

      <AnimatePresence>
        {showVideo && (
          <motion.div
            className="memory-constellation__video-shell"
            initial={reducedMotion ? false : { opacity: 0, scale: 0.86 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="memory-constellation__video-frame">
              <BuildVideo reducedMotion={reducedMotion} />
            </div>
            <p className="memory-constellation__mechanism-label">
              {ORIGIN_BUILD.mechanismLabel}
            </p>
            <ol className="memory-constellation__mechanism">
              {ORIGIN_BUILD.mechanismSteps.map((step, index) => (
                <li key={step}>
                  <span>{step}</span>
                  {index < ORIGIN_BUILD.mechanismSteps.length - 1 ? (
                    <span className="memory-constellation__mech-arrow" aria-hidden="true">
                      →
                    </span>
                  ) : null}
                </li>
              ))}
            </ol>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function BuildVideo({ reducedMotion }: { reducedMotion: boolean }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const frame = requestAnimationFrame(() => setReady(true))
    return () => cancelAnimationFrame(frame)
  }, [])

  useEffect(() => {
    const video = ref.current
    if (!video || reducedMotion) return
    void video.play().catch(() => undefined)
  }, [ready, reducedMotion])

  if (!ready) {
    return <div className="memory-constellation__video-placeholder" />
  }

  return (
    <video
      ref={ref}
      className="memory-constellation__video"
      src={ORIGIN_BUILD.videoSrc}
      muted
      loop
      playsInline
      autoPlay={!reducedMotion}
      preload="metadata"
      controls={reducedMotion}
      aria-label="Playable research prototype: player expression leads to emotion interpretation, NPC decisions, and game consequences"
    />
  )
}
