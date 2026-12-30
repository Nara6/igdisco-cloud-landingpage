import { render, screen } from "@testing-library/react"
import Page from "@/app/page"
import { siteMetadata } from "@/lib/metadata"
import { bannedWords } from "./banned-words"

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

// Everything a visitor or a screen reader gets from the page. The text is taken twice: as it runs together, and
// piece by piece, so a word at the edge of an element still counts as a word.
function wording(container: HTMLElement): string {
  const texts = [container.textContent ?? ""]
  const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT)
  while (walker.nextNode()) texts.push(walker.currentNode.textContent ?? "")
  for (const name of ["aria-label", "alt", "title"]) {
    for (const element of container.querySelectorAll(`[${name}]`)) texts.push(element.getAttribute(name) ?? "")
  }
  return texts.join("\n")
}

test.each([
  ["closed", "", "Launching soon"],
  ["open", "https://hosting.igdisco.com", "Get started"],
])("no banned words or sample claims on the page while %s", async (_, address, button) => {
  // The links are read from the address when the modules load, so load them again with this one.
  vi.stubEnv("NEXT_PUBLIC_DASHBOARD_URL", address)
  vi.resetModules()
  try {
    const { default: PageInThisMode } = await import("@/app/page")
    const { container } = render(<PageInThisMode />)
    const words = wording(container)
    expect(words).toContain(button)
    expect(words).toContain("Switch to light mode")
    expect(words).not.toMatch(bannedWords)
  } finally {
    vi.unstubAllEnvs()
  }
})

test("no banned words or sample claims in the title and description", () => {
  expect(`${siteMetadata.title}\n${siteMetadata.description}`).not.toMatch(bannedWords)
})
