import { render, screen, within } from "@testing-library/react"
import { DeployCard } from "@/components/art/deploy-card"
import { InvoiceCard } from "@/components/art/invoice-card"
import { Hero } from "@/components/hero"
import { SectionHeading } from "@/components/section-heading"
import { SiteHeader } from "@/components/site-header"
import { content, siteLinks } from "@/lib/site"

const closed = siteLinks("")
const open = siteLinks("https://hosting.igdisco.com")

test("one h1 with the headline", () => {
  render(<Hero content={content.hero} links={closed} />)
  expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1)
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Cambodia’s cloud. Up 24/7.")
})

test("closed: Launching soon to the contact section, no Sign in", () => {
  render(
    <>
      <SiteHeader links={closed} hasDataCenter={false} />
      <Hero content={content.hero} links={closed} />
    </>,
  )
  for (const a of screen.getAllByRole("link", { name: "Launching soon" })) expect(a).toHaveAttribute("href", "#sales")
  expect(screen.queryByRole("link", { name: "Sign in" })).toBeNull()
  expect(screen.getByText("Web Hosting opens soon")).toBeInTheDocument()
})

test("open: Get started and Sign in go to the dashboard", () => {
  render(
    <>
      <SiteHeader links={open} hasDataCenter={false} />
      <Hero content={content.hero} links={open} />
    </>,
  )
  expect(screen.getAllByRole("link", { name: "Get started" })[0]).toHaveAttribute("href", "https://hosting.igdisco.com/login")
  expect(screen.getByRole("link", { name: "Sign in" })).toHaveAttribute("href", "https://hosting.igdisco.com/login")
  expect(screen.getByText("Web Hosting is open")).toBeInTheDocument()
})

test("header links: no Data center link while that section is off, no language switch", () => {
  render(<SiteHeader links={closed} hasDataCenter={false} />)
  const nav = screen.getByRole("navigation", { name: "Main" })
  expect(within(nav).getAllByRole("link").map((a) => a.textContent)).toEqual(["Products", "Pricing", "Solutions", "Docs"])
  expect(within(nav).getByRole("link", { name: "Docs" })).toHaveAttribute("href", content.docs.userGuide)
  expect(screen.queryByText("ខ្មែរ")).toBeNull()
})

test("the phone menu is a details element, so it opens without JavaScript", () => {
  const { container } = render(<SiteHeader links={closed} hasDataCenter={false} />)
  expect(container.querySelector("details summary")).toHaveAccessibleName("Menu")
})

test("the phone menu holds the same section links as the desktop row, and nothing else", () => {
  const { container } = render(<SiteHeader links={open} hasDataCenter />)
  const labels = ["Products", "Pricing", "Data center", "Solutions", "Docs"]
  const menu = container.querySelector('details nav[aria-label="Menu"]')
  expect(Array.from(menu?.querySelectorAll("a") ?? [], (a) => a.textContent)).toEqual(labels)
  const main = screen.getByRole("navigation", { name: "Main" })
  expect(within(main).getAllByRole("link").map((a) => a.textContent)).toEqual(labels)
})

test("a header passed to the hero is rendered first inside #top", () => {
  const { container } = render(
    <Hero content={content.hero} links={closed} header={<SiteHeader links={closed} hasDataCenter={false} />} />,
  )
  expect(container.querySelector("section#top")?.firstElementChild?.tagName).toBe("HEADER")
})

test("the cards say what they are", () => {
  render(
    <>
      <DeployCard />
      <InvoiceCard />
    </>,
  )
  expect(screen.getByText("Example")).toBeInTheDocument()
  expect(screen.getByText("Coming with paid plans")).toBeInTheDocument()
})

test("the four facts are shown", () => {
  render(<Hero content={content.hero} links={closed} />)
  for (const f of content.hero.facts) expect(screen.getByText(f.label)).toBeInTheDocument()
})

test("the globe carries no latency figures: the design's are samples", () => {
  const { container } = render(<Hero content={content.hero} links={closed} />)
  expect(container.textContent).not.toMatch(/\d+ ms/)
})

test("a section heading reads as one sentence", () => {
  render(<SectionHeading label="Pricing" heading={["Start free.", "Paid plans are coming."]} />)
  expect(screen.getByRole("heading", { level: 2 }).textContent).toBe("Start free. Paid plans are coming.")
  expect(screen.getByText("Pricing")).toBeInTheDocument()
})
