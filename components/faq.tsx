import type { Content } from "@/content/types"
import styles from "./faq.module.css"
import { SectionHeading } from "./section-heading"

type Props = { content: Content["faq"] }

export function Faq({ content }: Props) {
  return (
    <section id="faq" aria-label="Questions" className="sec">
      <div className={`sec-in ${styles.body}`}>
        <div className={styles.head}>
          <SectionHeading label="Questions" heading={content.heading} />
          <p>
            {content.more.text} <a href={content.more.link.href}>{content.more.link.label}</a>.
          </p>
        </div>
        <div className={styles.rows}>
          {content.items.map(({ q, a }, i) => (
            <details key={q} open={i === 0}>
              <summary>
                {q}
                <span className={styles.mark} aria-hidden="true">
                  +
                </span>
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
