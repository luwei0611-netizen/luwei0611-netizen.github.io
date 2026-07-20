/** Deterministic seeded light points for the Origin atmosphere. */

export type OriginLightPoint = {
  id: number
  x: number
  y: number
  size: number
  opacity: number
  color: 'ivory' | 'amber' | 'teal'
  twinkle: boolean
  duration: number
  delay: number
}

function seeded(n: number) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453
  return x - Math.floor(x)
}

export function createOriginLightPoints(count = 60): OriginLightPoint[] {
  const points: OriginLightPoint[] = []

  for (let i = 0; i < count; i += 1) {
    const a = seeded(i + 1)
    const b = seeded(i + 17)
    const c = seeded(i + 41)
    const d = seeded(i + 73)
    const e = seeded(i + 99)

    // Bias away from the left narrative column (~0–38%)
    let x = 8 + a * 88
    if (x < 36 && b > 0.45) {
      x = 40 + c * 55
    }

    const y = 6 + b * 88
    const sizeRoll = d
    const size =
      sizeRoll > 0.93 ? 4 : sizeRoll > 0.72 ? 2.5 : sizeRoll > 0.4 ? 1.8 : 1.2

    const colorRoll = e
    const color: OriginLightPoint['color'] =
      colorRoll > 0.72 ? 'amber' : colorRoll > 0.42 ? 'teal' : 'ivory'

    points.push({
      id: i,
      x,
      y,
      size,
      opacity: 0.14 + seeded(i + 130) * 0.3,
      color,
      twinkle: seeded(i + 200) > 0.42,
      duration: 5 + seeded(i + 250) * 7,
      delay: seeded(i + 300) * 8,
    })
  }

  return points
}

export const ORIGIN_LIGHT_CONNECTIONS = [
  { a: 8, b: 19, delay: 0 },
  { a: 24, b: 31, delay: 3.5 },
  { a: 42, b: 51, delay: 7 },
] as const
