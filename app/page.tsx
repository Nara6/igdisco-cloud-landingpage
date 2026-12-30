import { BuiltForCambodia } from "@/components/built-for-cambodia"
import { Closing } from "@/components/closing"
import { Contact } from "@/components/contact"
import { DataCenter, showsDataCenter } from "@/components/data-center"
import { Faq } from "@/components/faq"
import { Hero } from "@/components/hero"
import { HowItWorks } from "@/components/how-it-works"
import { OpenTechnology } from "@/components/open-technology"
import { Pricing } from "@/components/pricing"
import { Products } from "@/components/products"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { content, links } from "@/lib/site"

export default function HomePage() {
  return (
    <>
      <main>
        <Hero
          content={content.hero}
          links={links}
          header={<SiteHeader links={links} hasDataCenter={showsDataCenter(content.dataCenter)} />}
        />
        <HowItWorks content={content.how} />
        <Products content={content.products} links={links} />
        <Pricing content={content.pricing} links={links} />
        <DataCenter content={content.dataCenter} />
        <BuiltForCambodia content={content.cambodia} />
        <OpenTechnology content={content.technology} />
        <Faq content={content.faq} />
        <Contact content={content.contact} />
        <Closing content={content.closing} links={links} />
      </main>
      <SiteFooter content={content.footer} products={content.products.items} links={links} year={new Date().getFullYear()} />
    </>
  )
}
