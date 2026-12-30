import type { ReactNode } from "react"
import type { Content, Product } from "@/content/types"
import type { SiteLinks } from "@/lib/site"
import styles from "./products.module.css"
import { SectionHeading } from "./section-heading"

type Props = { content: Content["products"]; links: SiteLinks }

export function Products({ content, links }: Props) {
  const featured = content.items.filter((p) => p.featured)
  const catalogue = content.items.filter((p) => !p.featured)

  return (
    <section id="products" aria-label="Products" className="sec">
      <div className={`sec-in ${styles.body}`}>
        <div className={styles.head}>
          <div className={styles.heading}>
            <SectionHeading label="Products" heading={content.heading} />
          </div>
          <p className={styles.intro}>{content.intro}</p>
        </div>
        <div className={styles.panels}>
          {featured.map((product) => (
            <Panel key={product.id} product={product} links={links} />
          ))}
        </div>
        <div className={styles.catalogue}>
          {catalogue.map((product) => (
            <article key={product.id} className={styles.row}>
              <span className={styles.rowIcon}>
                <Icon id={product.id} />
              </span>
              <div className={styles.rowHead}>
                <h3>{product.name}</h3>
                {product.status === "soon" && <span className={styles.soon}>Coming soon</span>}
              </div>
              <p>{product.blurb}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Panel({ product, links }: { product: Product; links: SiteLinks }) {
  const live = product.status === "live"

  return (
    <article data-featured className={`dk ${styles.panel} ${live ? styles.live : styles.next}`}>
      {live ? <Rack /> : <span className={`${styles.soon} ${styles.tag}`}>Coming soon</span>}
      <span className={styles.panelIcon}>
        <Icon id={product.id} />
      </span>
      <h3>{product.name}</h3>
      <p>{product.blurb}</p>
      {product.points.length > 0 && (
        <ul className={styles.points}>
          {product.points.map((point) => (
            <li key={point} className="sq sqw">
              {point}
            </li>
          ))}
        </ul>
      )}
      {live && (
        <a href={links.primary.href} className={styles.button}>
          {links.primary.label}
          <svg className="ar" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7 17L17 7M9 7h8v8" />
          </svg>
        </a>
      )}
    </article>
  )
}

// Three server units with blinking lights: [fill, delay of the first light, delay of the second].
const UNITS = [
  ["72%", "-0.2s", "-1.3s"],
  ["46%", "-1.4s", "-2.5s"],
  ["88%", "-0.8s", "-1.9s"],
]

function Rack() {
  return (
    <div className={`hide-sm ${styles.rack}`} aria-hidden="true">
      {UNITS.map(([width, first, second]) => (
        <div key={width} className={styles.unit}>
          <span className={`tw ${styles.light}`} style={{ animationDelay: first }} />
          <span className={`tw ${styles.light}`} style={{ animationDelay: second }} />
          <span className={styles.bar}>
            <span style={{ width }} />
          </span>
        </div>
      ))}
    </div>
  )
}

const ICONS: Record<string, ReactNode> = {
  "web-hosting": (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />
    </>
  ),
  "cloud-servers": (
    <>
      <rect x="3" y="4" width="18" height="7" />
      <rect x="3" y="13" width="18" height="7" />
      <path d="M7 7.5h.01M7 16.5h.01" />
    </>
  ),
  "security-operations": (
    <>
      <path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z" />
      <path d="M8.5 12l2.5 2.5 4.5-5" />
    </>
  ),
  kubernetes: (
    <>
      <path d="M12 2l8.5 5v10L12 22l-8.5-5V7z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  databases: (
    <>
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5" />
      <path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
    </>
  ),
  "object-storage": (
    <>
      <path d="M4 7h16v13H4z" />
      <path d="M8 7V4h8v3" />
      <path d="M4 12h16" />
    </>
  ),
  "load-balancers": (
    <>
      <path d="M12 3v6M12 15v6M5 12H3M21 12h-2" />
      <circle cx="12" cy="12" r="3" />
      <path d="M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3" />
    </>
  ),
  backups: (
    <>
      <path d="M3 12a9 9 0 1 0 3-6.7" />
      <path d="M3 4v4h4" />
      <path d="M12 8v4l3 2" />
    </>
  ),
  "private-vpn": (
    <>
      <rect x="5" y="11" width="14" height="10" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </>
  ),
  monitoring: (
    <>
      <path d="M3 20h18" />
      <path d="M5 16l4-5 4 3 6-8" />
    </>
  ),
}

function Icon({ id }: { id: string }) {
  return (
    <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
      {ICONS[id]}
    </svg>
  )
}
