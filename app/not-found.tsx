import type { Metadata } from "next"
import Link from "next/link"
import { Sky } from "@/components/art/globe"
import { Brand } from "@/components/brand"
import { SiteFooter } from "@/components/site-footer"
import { content, links } from "@/lib/site"
import styles from "./not-found.module.css"

export const metadata: Metadata = { title: "Page not found · DISCO Cloud" }

export default function NotFound() {
  return (
    <div className={`dk ${styles.page}`}>
      <main className={styles.main}>
        <Sky />
        <div className={styles.top}>
          <Brand href="/" label="IGDISCO Cloud, home" />
        </div>
        <div className={styles.body}>
          <h1>{content.notFound.heading}</h1>
          <Link href="/">{content.notFound.back}</Link>
        </div>
      </main>
      <SiteFooter
        content={content.footer}
        products={content.products.items}
        links={links}
        year={new Date().getFullYear()}
        home="/"
      />
    </div>
  )
}
