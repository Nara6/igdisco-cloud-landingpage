import { BuiltForCambodia } from "@/components/built-for-cambodia"
import { DataCenter, showsDataCenter } from "@/components/data-center"
import { Hero } from "@/components/hero"
import { HowItWorks } from "@/components/how-it-works"
import { OpenTechnology } from "@/components/open-technology"
import { Pricing } from "@/components/pricing"
import { Products } from "@/components/products"
import { SiteHeader } from "@/components/site-header"
import { content, links } from "@/lib/site"

export default function HomePage() {
  return (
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
    </main>
  )
}
