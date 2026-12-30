import { Fragment } from "react"
import type { Content } from "@/content/types"
import { telHref } from "@/lib/site"
import { Arrow } from "./art/arrow"
import styles from "./contact.module.css"
import { SectionHeading } from "./section-heading"

type Props = { content: Content["contact"] }

export function Contact({ content }: Props) {
  return (
    <section id="sales" aria-label="Contact sales" className="sec">
      <div className={`sec-in ${styles.body}`}>
        <div className={styles.head}>
          <SectionHeading label="Contact sales" heading={content.heading} />
          <p>{content.intro}</p>
        </div>
        <div className={styles.reach}>
          <ul className={styles.details}>
            <li>
              <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
              </svg>
              <a className="n" href={telHref(content.phone)}>
                {content.phone}
              </a>
            </li>
            <li>
              <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" />
                <path d="M3 7l9 6 9-6" />
              </svg>
              <a href={`mailto:${content.email}`}>{content.email}</a>
            </li>
            <li>
              <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
                <circle cx="12" cy="9.5" r="2.5" />
              </svg>
              <address>
                {content.address.map((line, i) => (
                  <Fragment key={line}>
                    {i > 0 && <br />}
                    {line}
                  </Fragment>
                ))}
              </address>
            </li>
          </ul>
          <a href={content.button.href} className={`cta ${styles.button}`}>
            {content.button.label}
            <Arrow />
          </a>
        </div>
      </div>
    </section>
  )
}
