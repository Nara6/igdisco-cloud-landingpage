import { Fragment } from "react"
import type { Content, Cta } from "@/content/types"
import { telHref, type SiteLinks } from "@/lib/site"
import { Brand } from "./brand"
import styles from "./site-footer.module.css"

type Props = {
  content: Content["footer"]
  products: Content["products"]["items"]
  links: SiteLinks
  year: number
  /** Put before the links to sections, on a page that isn't the home page. */
  home?: string
}

export function SiteFooter({ content, products, links, year, home = "" }: Props) {
  const productLinks = products.map(({ name }) => ({ label: name, href: `${home}#products` }))

  return (
    <footer className={`dk ${styles.footer}`}>
      <div className={styles.columns}>
        <div className={styles.about}>
          <Brand href={`${home}#top`} label="IGDISCO Cloud, back to top" className={styles.brand} />
          <p className={styles.tags}>{content.tags.join(" | ")}</p>
          <address className="n">
            {content.legalName}
            {content.address.map((line) => (
              <Fragment key={line}>
                <br />
                {line}
              </Fragment>
            ))}
            <br />
            <a href={telHref(content.phone)}>{content.phone}</a> · <a href={`mailto:${content.email}`}>{content.email}</a>
          </address>
        </div>
        <Column title="Products" links={productLinks} />
        <Column title="Resources" links={content.resources} />
        <Column title="Company" links={content.company} />
        {links.legal.length > 0 && <Column title="Legal" links={links.legal} />}
      </div>
      <div className={styles.end}>
        <p className="n">{`© ${year} ${content.legalName}`}</p>
      </div>
    </footer>
  )
}

function Column({ title, links }: { title: string; links: Cta[] }) {
  return (
    <nav aria-label={title} className={styles.column}>
      <h2>{title}</h2>
      {links.map(({ label, href }) => (
        <a key={label} href={href}>
          {label}
        </a>
      ))}
    </nav>
  )
}
