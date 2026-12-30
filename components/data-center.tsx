import type { DataCenter as DataCenterContent } from "@/content/types"
import { LatencyRings } from "./art/latency-rings"
import styles from "./data-center.module.css"
import { SectionHeading } from "./section-heading"

type Props = { content: DataCenterContent | null }

/** Whether there is a section to show. The header's link asks the same question. */
export function showsDataCenter(dc: DataCenterContent | null): boolean {
  return dc !== null && (dc.specs.length > 0 || dc.latencies.length > 0)
}

/** Shows only what has real values; with none, there is no section. */
export function DataCenter({ content }: Props) {
  if (!content || !showsDataCenter(content)) return null
  const { intro, specs, latencies } = content

  return (
    <section id="datacenter" aria-label="Data center" className="sec">
      <div className={`sec-in ${styles.body}`}>
        <div className={styles.text}>
          <SectionHeading label="Data center" heading={["Built in Phnom Penh.", "Connected to the region."]} />
          <p className={styles.intro}>{intro}</p>
          {specs.length > 0 && (
            <dl className={styles.specs}>
              {specs.map(({ label, value }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd className="n">{value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
        {latencies.length > 0 && (
          <figure className={styles.chart}>
            <LatencyRings latencies={latencies} />
            <figcaption>
              Round-trip latency from Phnom Penh, 11.56° N 104.93° E. Direction is true; distance from the centre is
              latency
            </figcaption>
          </figure>
        )}
      </div>
    </section>
  )
}
