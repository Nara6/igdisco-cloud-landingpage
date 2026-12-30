import { render, screen, within } from "@testing-library/react"
import { HowItWorks } from "@/components/how-it-works"
import { Pricing } from "@/components/pricing"
import { Products } from "@/components/products"
import { content, siteLinks } from "@/lib/site"

const closed = siteLinks("")
const open = siteLinks("https://hosting.igdisco.com")
const names = (level: number) => screen.getAllByRole("heading", { level }).map((h) => h.textContent)

test("how it works: three steps, no timings, no git push in the heading", () => {
  render(<HowItWorks content={content.how} />)
  expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("From upload to live in Phnom Penh.")
  expect(screen.getAllByRole("listitem").length).toBeGreaterThanOrEqual(3)
  expect(screen.getByText("Live in seconds")).toBeInTheDocument()
  expect(screen.queryByText(/\d+ s\b/)).toBeNull()
})

test("how it works: the check comes before going online", () => {
  render(<HowItWorks content={content.how} />)
  expect(names(3)).toEqual(["Upload a zip of your site", "We check it first", "We put it online"])
})

test("products: Web Hosting leads with the primary button; the rest are marked and inert", () => {
  const { container } = render(<Products content={content.products} links={closed} />)
  const panels = container.querySelectorAll("[data-featured]")
  expect(panels).toHaveLength(2)
  expect(within(panels[0] as HTMLElement).getByRole("heading")).toHaveTextContent("Web Hosting")
  expect(within(panels[0] as HTMLElement).getByRole("link", { name: "Launching soon" })).toBeInTheDocument()
  expect(within(panels[1] as HTMLElement).getByRole("heading")).toHaveTextContent("Cloud Servers")
  expect(within(panels[1] as HTMLElement).queryByRole("link")).toBeNull()
  expect(screen.getAllByText("Coming soon")).toHaveLength(9)
  expect(container.textContent).not.toMatch(/\$/)
})

test("products while open: the only link is Get started", () => {
  render(<Products content={content.products} links={open} />)
  expect(screen.getAllByRole("link")).toHaveLength(1)
  expect(screen.getByRole("link", { name: "Get started" })).toHaveAttribute("href", "https://hosting.igdisco.com/login")
  expect(names(2)).toHaveLength(1)
  expect(names(3)).toEqual(content.products.items.map((p) => p.name))
})

test("pricing: four plans, only Free can be started", () => {
  render(<Pricing content={content.pricing} links={open} />)
  expect(names(3)).toEqual(["Free", "Starter", "Pro", "Agency"])
  expect(screen.getAllByRole("link")).toHaveLength(1)
  expect(screen.getByRole("link", { name: "Start with Free" })).toHaveAttribute("href", "https://hosting.igdisco.com/login")
  expect(screen.getAllByText("Coming soon")).toHaveLength(3)
  for (const price of ["$0", "$3", "$9", "$25"]) expect(screen.getByText(price)).toBeInTheDocument()
})

test("pricing while closed: Free reads Launching soon", () => {
  render(<Pricing content={content.pricing} links={closed} />)
  expect(screen.getByRole("link", { name: "Launching soon" })).toHaveAttribute("href", "#sales")
})

test("pricing has no tabs and no calculator", () => {
  render(<Pricing content={content.pricing} links={closed} />)
  expect(screen.queryByRole("tab")).toBeNull()
  expect(screen.queryByRole("slider")).toBeNull()
})
