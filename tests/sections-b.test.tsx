import { render, screen, within } from "@testing-library/react"
import { placeCity, placeLabel, ringRadius, ringsFor } from "@/components/art/latency-rings"
import { BuiltForCambodia } from "@/components/built-for-cambodia"
import { DataCenter, showsDataCenter } from "@/components/data-center"
import { OpenTechnology } from "@/components/open-technology"
import { content } from "@/lib/site"

const dc = {
  heading: ["Test heading.", "Second phrase."] as [string, string],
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

test("the data center's words all come from its content", () => {
  const { container } = render(<DataCenter content={dc} />)
  expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("Test heading. Second phrase.")
  expect(container).not.toHaveTextContent(/° [NE]/)
  expect(container).not.toHaveTextContent("Connected to the region")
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
  const { container } = render(<DataCenter content={{ ...dc, specs: [], latencies: [] }} />)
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

const fromCentre = ({ x, y }: { x: number; y: number }) => Math.hypot(x - 270, y - 262)

test("a city slower than 30 ms stays inside the outer circle, and the rings keep true values", () => {
  const cities = [
    { city: "Near", ms: 10, bearingDeg: 0 },
    { city: "Farville", ms: 45, bearingDeg: 180 },
  ]
  render(<DataCenter content={{ ...dc, latencies: cities }} />)
  const chart = screen.getByRole("img", { name: /Farville 45 milliseconds/ })
  const dots = Array.from(chart.querySelectorAll('circle[r="4.5"]')).map((dot) =>
    fromCentre({ x: Number(dot.getAttribute("cx")), y: Number(dot.getAttribute("cy")) }),
  )
  expect(dots).toHaveLength(2)
  expect(dots[1]).toBeCloseTo(240, 0)
  // The 10 ms ring runs through the 10 ms city.
  const ring = screen.getByText("10 ms", { selector: "g > text" }).previousElementSibling
  expect(Number(ring?.getAttribute("r"))).toBeCloseTo(dots[0], 0)
})

test("the rings fit the scale and stay clear of the middle", () => {
  expect(ringsFor(30)).toEqual([5, 10, 20, 30])
  expect(ringsFor(45)).toEqual([10, 20, 30])
  expect(ringsFor(120)).toEqual([20, 30, 50, 100])
})

test.each([
  ["east-south-east", { city: "Ho Chi Minh City", ms: 20, bearingDeg: 113 }],
  ["west", { city: "Farthest Westville", ms: 30, bearingDeg: 270 }],
  ["west, across the centre", { city: "A Very Long Westville", ms: 20, bearingDeg: 270 }],
  ["east, too long for either side", { city: "A City With A Remarkably Long Name Indeed", ms: 10, bearingDeg: 90 }],
  ["north", { city: "Northville", ms: 30, bearingDeg: 0 }],
  ["south", { city: "A City With A Remarkably Long Name Indeed", ms: 30, bearingDeg: 180 }],
])("a label stays inside the drawing: %s", (_, latency) => {
  const { left, right, y } = placeLabel(latency, placeCity(latency, 30))
  expect(left).toBeGreaterThanOrEqual(0)
  expect(right).toBeLessThanOrEqual(620)
  expect(y).toBeGreaterThan(12)
  expect(y).toBeLessThan(510)
  // Clear of the mark in the centre.
  expect(right < 253 || left > 287 || Math.abs(y - 262) > 20).toBe(true)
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
