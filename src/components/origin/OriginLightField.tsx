import { useMemo } from 'react'
import {
  createOriginLightPoints,
  ORIGIN_LIGHT_CONNECTIONS,
} from '../../data/originLights'

type OriginLightFieldProps = {
  active: boolean
  reducedMotion: boolean
  compact: boolean
}

export function OriginLightField({
  active,
  reducedMotion,
  compact,
}: OriginLightFieldProps) {
  const points = useMemo(
    () => createOriginLightPoints(compact ? 32 : 60),
    [compact],
  )

  return (
    <div
      className={[
        'origin-lights',
        active && !reducedMotion ? 'is-alive' : 'is-static',
      ].join(' ')}
      aria-hidden="true"
    >
      <svg className="origin-lights__svg" viewBox="0 0 100 100" preserveAspectRatio="none">
        {ORIGIN_LIGHT_CONNECTIONS.map((link, index) => {
          const from = points[link.a]
          const to = points[link.b]
          if (!from || !to) return null
          return (
            <line
              key={`link-${index}`}
              className="origin-lights__link"
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              style={{ animationDelay: `${link.delay}s` }}
            />
          )
        })}
        {points.map((point) => (
          <circle
            key={point.id}
            className={`origin-lights__point origin-lights__point--${point.color}${
              point.twinkle ? ' is-twinkle' : ''
            }`}
            cx={point.x}
            cy={point.y}
            r={point.size * 0.12}
            style={{
              opacity: point.opacity,
              animationDuration: `${point.duration}s`,
              animationDelay: `${point.delay}s`,
            }}
          />
        ))}
      </svg>
    </div>
  )
}
