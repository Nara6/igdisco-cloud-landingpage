import { render, screen, within } from "@testing-library/react"
import NotFound, { metadata } from "@/app/not-found"
import { Closing } from "@/components/closing"
import { Contact } from "@/components/contact"
import { Faq } from "@/components/faq"
import { SiteFooter } from "@/components/site-footer"
import { content, siteLinks } from "@/lib/site"

const closed = siteLinks("")
const open = siteLinks("https://hosting.igdisco.com")

function renderFooter(links = closed) {
  return render(<SiteFooter content={content.footer} products={content.products.items} links={links} year={2027} />)
}

test("FAQ is five details elements, readable without JavaScript", () => {
  const { container } = render(<Faq content={content.faq} />)
  expect(container.querySelectorAll("details")).toHaveLength(5)
  expect(container.textContent).toContain("Cloudflare")
})

test("each question is the row's summary, with its answer in the same row", () => {
  const { container } = render(<Faq content={content.faq} />)
  const rows = Array.from(container.querySelectorAll("details"))
  rows.forEach((row, i) => {
    expect(row.querySelector("summary")).toHaveTextContent(content.faq.items[i].q)
    expect(row.querySelector("p")).toHaveTextContent(content.faq.items[i].a)
  })
  expect(screen.getAllByRole("heading", { level: 2 })).toHaveLength(1)
})

test("contact has no form, only details and one email button", () => {
  const { container } = render(<Contact content={content.contact} />)
  expect(container.querySelector("form")).toBeNull()
  expect(screen.getByRole("link", { name: "Write to us" })).toHaveAttribute("href", "mailto:info@igdisco.com")
  expect(screen.getByRole("link", { name: "+855 77 275 458" })).toHaveAttribute("href", "tel:+85577275458")
  expect(screen.getByRole("link", { name: "info@igdisco.com" })).toHaveAttribute("href", "mailto:info@igdisco.com")
  expect(container.textContent).not.toMatch(/working day/)
  expect(screen.getAllByRole("heading", { level: 2 })).toHaveLength(1)
})

test("closing: both buttons, following the dashboard setting", () => {
  const { rerender } = render(<Closing content={content.closing} links={closed} />)
  expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("Start hosting in Phnom Penh.")
  expect(screen.getByRole("link", { name: "Launching soon" })).toHaveAttribute("href", "#sales")
  expect(screen.getByRole("link", { name: "Talk to an engineer" })).toHaveAttribute("href", "#sales")
  rerender(<Closing content={content.closing} links={open} />)
  expect(screen.getByRole("link", { name: "Get started" })).toHaveAttribute("href", "https://hosting.igdisco.com/login")
})

test("footer while closed: no legal links, no status claim", () => {
  renderFooter()
  expect(screen.queryByRole("navigation", { name: "Legal" })).toBeNull()
  expect(screen.queryByText(/operational/i)).toBeNull()
  expect(screen.getByText("© 2027 IGDISCO Co., Ltd.")).toBeInTheDocument()
  expect(screen.getByRole("link", { name: "User guide" })).toHaveAttribute("href", content.docs.userGuide)
  expect(screen.getByRole("link", { name: "Technical docs" })).toHaveAttribute("href", content.docs.technical)
})

test("footer while open: the four legal links", () => {
  renderFooter(open)
  expect(within(screen.getByRole("navigation", { name: "Legal" })).getAllByRole("link").map((a) => a.textContent)).toEqual([
    "Terms",
    "Privacy",
    "Acceptable use",
    "Report abuse",
  ])
})

test("footer: every product links to the products section, and the contact details are real links", () => {
  renderFooter()
  const products = within(screen.getByRole("navigation", { name: "Products" })).getAllByRole("link")
  expect(products.map((a) => a.textContent)).toEqual(content.products.items.map((p) => p.name))
  for (const a of products) expect(a).toHaveAttribute("href", "#products")
  expect(screen.getByRole("link", { name: "+855 77 275 458" })).toHaveAttribute("href", "tel:+85577275458")
  expect(screen.getByRole("link", { name: "info@igdisco.com" })).toHaveAttribute("href", "mailto:info@igdisco.com")
})

test("404: its own title", () => expect(metadata.title).toBe("Page not found · DISCO Cloud"))

test("404: one h1, a way home, and no link to a section that is not on it", () => {
  const { container } = render(<NotFound />)
  expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1)
  expect(screen.getByRole("link", { name: "Back to the home page" })).toHaveAttribute("href", "/")
  expect(screen.getByRole("contentinfo")).toBeInTheDocument()
  expect(container.querySelectorAll('a[href^="#"]')).toHaveLength(0)
  expect(screen.getByRole("link", { name: "Web Hosting" })).toHaveAttribute("href", "/#products")
})
