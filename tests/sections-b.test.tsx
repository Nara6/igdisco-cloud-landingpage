import { render, screen, within } from "@testing-library/react"
import { ringRadius } from "@/components/art/latency-rings"
import { BuiltForCambodia } from "@/components/built-for-cambodia"
import { DataCenter, showsDataCenter } from "@/components/data-center"
import { OpenTechnology } from "@/components/open-technology"
import { content } from "@/lib/site"

const dc = {
  intro: "Test intro.",
  specs: [{ label: "Power", value: "Test value" }],
  latencies: [{ city: "Siem Reap", ms: 6, bearingDeg: 330 }],
}

test("no values, no section", () => {
  const { container } = render(<DataCenter content={null} />)
  expect(container).toBeEmptyDOMElement()
})

test("with values it shows the specs and the chart", () => {
  render(<DataCenter content={dc} />)
  expect(screen.getByRole("region", { name: "Data center" })).toBeInTheDocument()
  expect(screen.getByText("Test value")).toBeInTheDocument()
  expect(screen.getByRole("img", { name: /latency/i })).toBeInTheDocument()
  expect(screen.getByText(/Siem Reap/)).toBeInTheDocument()
})

test("specs without latencies: no chart", () => {
  render(<DataCenter content={{ ...dc, latencies: [] }} />)
  expect(screen.queryByRole("img", { name: /latency/i })).toBeNull()
  expect(screen.queryByRole("figure")).toBeNull()
  expect(screen.getByText("Test value")).toBeInTheDocument()
})

test("latencies without specs: no empty list", () => {
  const { container } = render(<DataCenter content={{ ...dc, specs: [] }} />)
  expect(container.querySelector("dl")).toBeNull()
  expect(screen.getByRole("img", { name: /latency/i })).toBeInTheDocument()
})

test("nothing at all is the same as null", () => {
  const { container } = render(<DataCenter content={{ intro: "x", specs: [], latencies: [] }} />)
  expect(container).toBeEmptyDOMElement()
})

test("the section and its header link show only with at least one real value", () => {
  expect(showsDataCenter(null)).toBe(false)
  expect(showsDataCenter({ ...dc, specs: [], latencies: [] })).toBe(false)
  expect(showsDataCenter({ ...dc, latencies: [] })).toBe(true)
  expect(showsDataCenter({ ...dc, specs: [] })).toBe(true)
})

test("ring radius follows latency", () => {
  expect(ringRadius(30)).toBeCloseTo(240)
  expect(ringRadius(7.5)).toBeCloseTo(120)
  expect(ringRadius(0)).toBe(0)
})

test("the chart puts a city at its bearing and names it with its latency", () => {
  // 7.5 ms due east: 120 to the right of the centre (270, 262).
  render(<DataCenter content={{ ...dc, latencies: [{ city: "Eastville", ms: 7.5, bearingDeg: 90 }] }} />)
  const chart = screen.getByRole("img", { name: /Eastville 7.5 milliseconds/ })
  expect(chart.querySelector('circle[cx="390"][cy="262"]')).not.toBeNull()
  expect(chart).toHaveTextContent("Eastville 7.5 ms")
  expect(chart).not.toHaveTextContent("Siem Reap")
})

test("Built for Cambodia: two promises are marked as coming, heading does not say Trusted", () => {
  render(<BuiltForCambodia content={content.cambodia} />)
  expect(screen.getAllByText("Coming with paid plans").length).toBeGreaterThanOrEqual(2)
  expect(screen.getByText("Built for the work that cannot go down")).toBeInTheDocument()
  expect(screen.queryByText(/Trusted/)).toBeNull()
})

test("Built for Cambodia: only the promises that are coming carry the tag", () => {
  render(<BuiltForCambodia content={content.cambodia} />)
  const tagged = screen
    .getAllByRole("article")
    .filter((promise) => within(promise).queryByText("Coming with paid plans"))
    .map((promise) => within(promise).getByRole("heading", { level: 3 }).textContent)
  expect(tagged).toEqual(["Pay with KHQR", "One invoice a month"])
  expect(screen.getAllByRole("heading", { level: 2 })).toHaveLength(1)
})

test("open technology lists the four real tools", () => {
  render(<OpenTechnology content={content.technology} />)
  for (const t of ["OpenStack", "Ubuntu", "PostgreSQL", "Caddy"]) expect(screen.getByText(t)).toBeInTheDocument()
  expect(screen.getAllByRole("listitem")).toHaveLength(4)
})
