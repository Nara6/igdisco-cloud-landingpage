import type { ReactNode } from "react"
import type { Content } from "@/content/types"
import type { SiteLinks } from "@/lib/site"
import { DeployCard } from "./art/deploy-card"
import { Globe, Sky } from "./art/globe"
import { InvoiceCard } from "./art/invoice-card"
import styles from "./hero.module.css"

type Props = { content: Content["hero"]; links: SiteLinks; header?: ReactNode }

export function Hero({ content, links, header }: Props) {
  return (
    <section id="top" className={`dk ${styles.hero}`}>
      {header}
      <Sky />
      <div className={styles.body}>
        <a href="#products" className={styles.status}>
          <span className={`tw ${styles.dot}`} data-open={links.open} aria-hidden="true" />
          {links.statusLine}
          <Arrow />
        </a>
        <h1 className={styles.headline}>
          <span className={`gt ${styles.first}`}>{content.headline[0]}</span>{" "}
          <span className={`n ${styles.second}`}>{content.headline[1]}</span>
        </h1>
        <p className={styles.text}>{content.body}</p>
        <div className={styles.buttons}>
          <a href={links.primary.href} className={styles.primary}>
            {links.primary.label}
            <Arrow />
          </a>
          <a href={content.secondary.href} className={`glass ${styles.secondary}`}>
            {content.secondary.label}
          </a>
        </div>
        <div className={styles.stage}>
          <Globe />
          <div className={`hide-md flt ${styles.deploy}`}>
            <DeployCard />
          </div>
          <div className={`hide-md flt ${styles.invoice}`}>
            <InvoiceCard />
          </div>
        </div>
        <dl className={styles.facts}>
          {content.facts.map((fact) => (
            <div key={fact.label} className={styles.fact}>
              <dt>{fact.label}</dt>
              <dd className="n gt">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

function Arrow() {
  return (
    <svg className="ar" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 17L17 7M9 7h8v8" />
    </svg>
  )
}
