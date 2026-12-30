import type { Latency } from "@/content/types"
import styles from "./latency-rings.module.css"

// Phnom Penh, in the middle of the rings.
const CX = 270
const CY = 262
const RINGS = [5, 10, 20, 30]

// The square root spreads out the short latencies near the centre.
export function ringRadius(ms: number) {
  return 240 * Math.sqrt(ms / 30)
}

const round = (n: number) => Math.round(n * 10) / 10

function place({ ms, bearingDeg }: Latency) {
  const angle = (bearingDeg * Math.PI) / 180
  return {
    x: round(CX + ringRadius(ms) * Math.sin(angle)),
    y: round(CY - ringRadius(ms) * Math.cos(angle)),
  }
}

export function LatencyRings({ latencies }: { latencies: Latency[] }) {
  const cities = latencies.map((latency) => ({ ...latency, ...place(latency) }))
  const summary = latencies.map(({ city, ms }) => `${city} ${ms} milliseconds`).join(", ")

  return (
    <svg
      role="img"
      aria-label={`Chart of round-trip latency from Phnom Penh: ${summary}`}
      viewBox="0 0 620 512"
      className={styles.chart}
    >
      <line x1={CX} y1="22" x2={CX} y2="502" className={styles.axis} />
      <line x1="30" y1={CY} x2="510" y2={CY} className={styles.axis} />
      <text x={CX} y="12" textAnchor="middle" fontSize="11" className={styles.scale}>
        N
      </text>
      {RINGS.map((ms) => {
        const r = round(ringRadius(ms))
        return (
          <g key={ms}>
            <circle cx={CX} cy={CY} r={r} className={styles.ring} strokeDasharray={ms === 30 ? "2 5" : undefined} />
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
      {cities.map(({ city, ms, x, y }) => {
        // Labels point away from the centre; a city almost straight up or down has room on its right.
        const left = x < CX - 60
        return (
          <g key={city}>
            <circle cx={x} cy={y} r="9" className={styles.halfRing} />
            <circle cx={x} cy={y} r="4.5" className={styles.dot} />
            <text
              x={round(left ? x - 15 : x + 15)}
              y={round(y + 5)}
              textAnchor={left ? "end" : "start"}
              className={`${styles.city} ${styles.halo}`}
            >
              {`${city} `}
              <tspan className={styles.ms}>{`${ms} ms`}</tspan>
            </text>
          </g>
        )
      })}
      <circle cx={CX} cy={CY} r="26" className={`pls ${styles.wave}`} />
      <circle cx={CX} cy={CY} r="17" className={styles.home} />
      <rect x={CX - 4} y={CY - 5} width="8" height="10" className={styles.building} />
      <text x="297" y="234" className={`${styles.homeName} ${styles.halo}`}>
        Phnom Penh
      </text>
    </svg>
  )
}
