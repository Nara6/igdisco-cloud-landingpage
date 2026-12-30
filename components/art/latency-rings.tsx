import type { Latency } from "@/content/types"
import styles from "./latency-rings.module.css"

const WIDTH = 620
// Phnom Penh, in the middle of the rings.
const CX = 270
const CY = 262
const HOME_RADIUS = 17
const RING_VALUES = [5, 10, 20, 30, 50, 100, 200, 300, 500]

type Point = { x: number; y: number }
type Label = { x: number; y: number; anchor: "start" | "end"; left: number; right: number }

// The square root spreads out the short latencies near the centre.
export function ringRadius(ms: number) {
  return 240 * Math.sqrt(ms / 30)
}

// `limit` is the latency at the outer circle: 30 ms, or the slowest city's when that is more.
const scaledRadius = (ms: number, limit: number) => ringRadius((ms * 30) / limit)

/** Up to four round values that fit; a ring under 90 would put its label on "Phnom Penh". */
export function ringsFor(limit: number) {
  return RING_VALUES.filter((ms) => ms <= limit && scaledRadius(ms, limit) >= 90).slice(-4)
}

const round = (n: number) => Math.round(n * 10) / 10

export function placeCity({ ms, bearingDeg }: Latency, limit: number): Point {
  const angle = (bearingDeg * Math.PI) / 180
  const r = scaledRadius(ms, limit)
  return { x: round(CX + r * Math.sin(angle)), y: round(CY - r * Math.cos(angle)) }
}

// Rather too wide than too narrow: 8 for each letter of the name, 7.8 for each of the latency.
const labelWidth = ({ city, ms }: Latency) => city.length * 8 + 4 + `${ms} ms`.length * 7.8

/** Beside the dot, away from the centre; else on its other side; else above or below it. */
export function placeLabel(latency: Latency, { x, y }: Point): Label {
  const width = labelWidth(latency)
  const beside = { y: round(y + 5) }
  const toRight: Label = { ...beside, x: round(x + 15), anchor: "start", left: x + 15, right: x + 15 + width }
  const toLeft: Label = { ...beside, x: round(x - 15), anchor: "end", left: x - 15 - width, right: x - 15 }
  const fits = ({ left, right }: Label) => left >= 0 && right <= WIDTH
  const missesHome = ({ left, right }: Label) =>
    Math.abs(y - CY) > HOME_RADIUS + 10 || right < CX - HOME_RADIUS || left > CX + HOME_RADIUS

  // A city almost straight up or down has room on its right.
  const [first, second] = x < CX - 60 ? [toLeft, toRight] : [toRight, toLeft]
  if (fits(first)) return first
  if (fits(second) && missesHome(second)) return second

  const left = Math.max(0, Math.min(x - width / 2, WIDTH - width))
  // Away from the centre, except at the very top and bottom, where that would leave the drawing.
  const below = y < 40 || (y >= CY && y < 480)
  return { x: round(left), y: round(below ? y + 26 : y - 17), anchor: "start", left, right: left + width }
}

export function LatencyRings({ latencies }: { latencies: Latency[] }) {
  const limit = Math.max(30, ...latencies.map(({ ms }) => ms))
  const rings = ringsFor(limit)
  const cities = latencies.map((latency) => {
    const point = placeCity(latency, limit)
    return { ...latency, ...point, label: placeLabel(latency, point) }
  })
  const summary = latencies.map(({ city, ms }) => `${city} ${ms} milliseconds`).join(", ")

  return (
    <svg
      role="img"
      aria-label={`Chart of round-trip latency from Phnom Penh: ${summary}`}
      viewBox={`0 0 ${WIDTH} 512`}
      className={styles.chart}
    >
      <line x1={CX} y1="22" x2={CX} y2="502" className={styles.axis} />
      <line x1="30" y1={CY} x2="510" y2={CY} className={styles.axis} />
      <text x={CX} y="12" textAnchor="middle" fontSize="11" className={styles.scale}>
        N
      </text>
      {rings.map((ms, i) => {
        const r = round(scaledRadius(ms, limit))
        return (
          <g key={ms}>
            <circle cx={CX} cy={CY} r={r} className={styles.ring} strokeDasharray={i === rings.length - 1 ? "2 5" : undefined} />
            <text
              x={round(CX + r * Math.cos(Math.PI / 6) + 6)}
              y={round(CY - r / 2 - 4)}
              fontSize="10.5"
              className={`${styles.scale} ${styles.halo}`}
            >
              {`${ms} ms`}
            </text>
          </g>
        )
      })}
      {cities.map(({ city, x, y }, i) => (
        <g key={city}>
          <line x1={CX} y1={CY} x2={x} y2={y} className={styles.path} />
          <line
            x1={CX}
            y1={CY}
            x2={x}
            y2={y}
            className={`dash ${styles.pulse}`}
            style={{ animationDelay: `${-0.7 * i}s` }}
          />
        </g>
      ))}
      {cities.map(({ city, ms, x, y, label }) => (
        <g key={city}>
          <circle cx={x} cy={y} r="9" className={styles.halfRing} />
          <circle cx={x} cy={y} r="4.5" className={styles.dot} />
          <text x={label.x} y={label.y} textAnchor={label.anchor} className={`${styles.city} ${styles.halo}`}>
            {`${city} `}
            <tspan className={styles.ms}>{`${ms} ms`}</tspan>
          </text>
        </g>
      ))}
      <circle cx={CX} cy={CY} r="26" className={`pls ${styles.wave}`} />
      <circle cx={CX} cy={CY} r={HOME_RADIUS} className={styles.home} />
      <rect x={CX - 4} y={CY - 5} width="8" height="10" className={styles.building} />
      <text x="297" y="234" className={`${styles.homeName} ${styles.halo}`}>
        Phnom Penh
      </text>
    </svg>
  )
}
