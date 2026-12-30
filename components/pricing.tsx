import type { Content } from "@/content/types"
import type { SiteLinks } from "@/lib/site"
import styles from "./pricing.module.css"
import { SectionHeading } from "./section-heading"

type Props = { content: Content["pricing"]; links: SiteLinks }

export function Pricing({ content, links }: Props) {
  return (
    <section id="pricing" aria-label="Pricing" className="sec">
      <div className={`sec-in ${styles.body}`}>
        <div className={styles.head}>
          <SectionHeading label="Pricing" heading={content.heading} />
          <p>{content.intro}</p>
        </div>
        <div className={styles.table}>
          {content.plans.map((plan) => (
            <article key={plan.code} className={`${styles.plan} ${plan.startable ? styles.startable : ""}`}>
              <h3>{plan.name}</h3>
              <p className={styles.forWho}>{plan.forWho}</p>
              <p className={`n ${styles.price}`}>
                <span>{`$${plan.priceUsd}`}</span>
                <small> /month</small>
              </p>
              <ul className={styles.lines}>
                {plan.lines.map((line) => (
                  <li key={line} className="sq n">
                    {line}
                  </li>
                ))}
              </ul>
              {plan.startable ? (
                <a href={links.primary.href} className={`cta ${styles.button}`}>
                  {links.open ? `Start with ${plan.name}` : links.primary.label}
                </a>
              ) : (
                <p className={styles.soon}>Coming soon</p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
