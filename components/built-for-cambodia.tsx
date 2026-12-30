import type { ReactNode } from "react"
import type { Content } from "@/content/types"
import { InvoiceCard } from "./art/invoice-card"
import styles from "./built-for-cambodia.module.css"
import { SectionHeading } from "./section-heading"

type Props = { content: Content["cambodia"] }

// One icon for each promise, in the content's order: KHQR code, invoice, speech bubble, map pin.
const ICONS: ReactNode[] = [
  <>
    <rect x="3" y="3" width="7" height="7" />
    <rect x="14" y="3" width="7" height="7" />
    <rect x="3" y="14" width="7" height="7" />
    <path d="M14 14h3v3h-3zM18 18h3v3h-3z" />
  </>,
  <>
    <path d="M6 3h9l4 4v14H6z" />
    <path d="M14 3v5h5M9 13h7M9 17h5" />
  </>,
  <>
    <path d="M4 5h16v11H8l-4 4z" />
    <path d="M8 10h8" />
  </>,
  <>
    <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </>,
]

export function BuiltForCambodia({ content }: Props) {
  return (
    <section id="solutions" aria-label="Built for Cambodia" className="sec">
      <div className={`sec-in ${styles.body}`}>
        <div className={styles.main}>
          <div className={styles.heading}>
            <SectionHeading label="Built for Cambodia" heading={content.heading} />
          </div>
          <div className={styles.promises}>
            {content.promises.map((promise, i) => (
              <article key={promise.title} className={styles.promise}>
                <div className={styles.top}>
                  <svg className={`i ${styles.icon}`} viewBox="0 0 24 24" aria-hidden="true">
                    {ICONS[i]}
                  </svg>
                  {promise.soon && <span className={styles.soon}>Coming with paid plans</span>}
                </div>
                <h3>{promise.title}</h3>
                <p>{promise.body}</p>
              </article>
            ))}
          </div>
          <div className={styles.invoice}>
            <InvoiceCard />
          </div>
        </div>
        <div className={styles.industries}>
          <h3>{content.industriesHeading}</h3>
          <ul>
            {content.industries.map(({ name, note }) => (
              <li key={name}>
                <h3>{name}</h3>
                <p>{note}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
