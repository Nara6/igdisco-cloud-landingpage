import type { Cta } from "@/content/types"
import { content, type SiteLinks } from "@/lib/site"
import { Brand } from "./brand"
import styles from "./site-header.module.css"
import { ThemeToggle } from "./theme-toggle"

type Props = { links: SiteLinks; hasDataCenter: boolean }

export function SiteHeader({ links, hasDataCenter }: Props) {
  const sections: Cta[] = [
    { label: "Products", href: "#products" },
    { label: "Pricing", href: "#pricing" },
    ...(hasDataCenter ? [{ label: "Data center", href: "#datacenter" }] : []),
    { label: "Solutions", href: "#solutions" },
    { label: "Docs", href: content.docs.userGuide },
  ]
  const sectionLinks = sections.map(({ label, href }) => (
    <a key={href} href={href}>
      {label}
    </a>
  ))

  return (
    <header className={styles.header}>
      <Brand href="#top" label="IGDISCO Cloud, home" className={styles.brand} />
      <nav aria-label="Main" className={styles.main}>
        {sectionLinks}
      </nav>
      <div className={styles.actions}>
        <ThemeToggle />
        {links.signIn && (
          <a href={links.signIn.href} className={styles.signIn}>
            {links.signIn.label}
          </a>
        )}
        <a href={links.primary.href} className={styles.primary}>
          {links.primary.label}
        </a>
        <details className={styles.menu}>
          <summary aria-label="Menu" className={styles.menuButton}>
            <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </summary>
          <nav aria-label="Menu" className={styles.menuPanel}>
            {sectionLinks}
          </nav>
        </details>
      </div>
    </header>
  )
}
