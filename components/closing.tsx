import type { Content } from "@/content/types"
import type { SiteLinks } from "@/lib/site"
import { Arrow } from "./art/arrow"
import { Horizon } from "./art/globe"
import styles from "./closing.module.css"

type Props = { content: Content["closing"]; links: SiteLinks }

export function Closing({ content, links }: Props) {
  return (
    <section aria-label="Get started" className={`dk sec ${styles.closing}`}>
      <Horizon />
      <div className={`sec-in ${styles.body}`}>
        <h2>{content.heading}</h2>
        <div className={styles.side}>
          <p>{content.body}</p>
          <div className={styles.buttons}>
            <a href={links.primary.href} className={`cta ${styles.primary}`}>
              {links.primary.label}
              <Arrow />
            </a>
            <a href={content.secondary.href} className={styles.secondary}>
              {content.secondary.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
