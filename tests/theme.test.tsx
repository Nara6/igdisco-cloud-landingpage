import { fireEvent, render, screen } from "@testing-library/react"
import { ThemeToggle } from "@/components/theme-toggle"
import { THEME_KEY, themeInitScript } from "@/lib/theme"

const run = () => new Function(themeInitScript)()
const prefers = (light: boolean) =>
  vi.stubGlobal("matchMedia", (q: string) => ({ matches: light && q.includes("light") }))

beforeEach(() => {
  localStorage.clear()
  delete document.documentElement.dataset.theme
  delete document.documentElement.dataset.js
})

test("first visit follows the device", () => {
  prefers(true)
  run()
  expect(document.documentElement.dataset.theme).toBe("light")
  prefers(false)
  run()
  expect(document.documentElement.dataset.theme).toBe("dark")
})

test("a stored choice wins over the device", () => {
  prefers(true)
  localStorage.setItem(THEME_KEY, "dark")
  run()
  expect(document.documentElement.dataset.theme).toBe("dark")
})

test("junk in storage falls back to the device", () => {
  prefers(true)
  localStorage.setItem(THEME_KEY, '{"state":1}')
  run()
  expect(document.documentElement.dataset.theme).toBe("light")
})

test("blocked storage still paints, and marks JavaScript as on", () => {
  prefers(false)
  vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
    throw new Error("blocked")
  })
  run()
  expect(document.documentElement.dataset.theme).toBe("dark")
  expect(document.documentElement.dataset.js).toBe("1")
})

test("the switch flips the page, remembers it and names the next mode", () => {
  document.documentElement.dataset.theme = "dark"
  render(<ThemeToggle />)
  const button = screen.getByRole("button", { name: "Switch to light mode" })
  fireEvent.click(button)
  expect(document.documentElement.dataset.theme).toBe("light")
  expect(localStorage.getItem(THEME_KEY)).toBe("light")
  expect(screen.getByRole("button", { name: "Switch to dark mode" })).toBeInTheDocument()
})

test("the switch still works when storage refuses the write", () => {
  document.documentElement.dataset.theme = "dark"
  vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
    throw new Error("blocked")
  })
  render(<ThemeToggle />)
  fireEvent.click(screen.getByRole("button", { name: "Switch to light mode" }))
  expect(document.documentElement.dataset.theme).toBe("light")
})
