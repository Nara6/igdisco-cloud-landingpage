import { render, screen } from "@testing-library/react"
import Page from "@/app/page"

test("sections in order, one h1, no dead links", () => {
  const { container } = render(<Page />)
  expect(Array.from(container.querySelectorAll("section[id]")).map((s) => s.id)).toEqual([
    "top",
    "how",
    "products",
    "pricing",
    "solutions",
    "technology",
    "faq",
    "sales",
  ])
  expect(container.querySelectorAll("h1")).toHaveLength(1)
  for (const a of Array.from(container.querySelectorAll("a"))) {
    const href = a.getAttribute("href") ?? ""
    expect(href).not.toBe("")
    expect(href).not.toBe("#")
    if (href.startsWith("#")) expect(container.querySelector(href), href).not.toBeNull()
  }
  expect(container.textContent).not.toMatch(/thailand|bangkok|lorem|sample/i)
})

test("the footer is outside main and carries this year", () => {
  render(<Page />)
  const footer = screen.getByRole("contentinfo")
  expect(footer.closest("main")).toBeNull()
  expect(footer).toHaveTextContent(`© ${new Date().getFullYear()} IGDISCO Co., Ltd.`)
})
