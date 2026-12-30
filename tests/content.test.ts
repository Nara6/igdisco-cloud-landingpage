import { content } from "@/lib/site"
import { bannedWords } from "./banned-words"

const all = JSON.stringify(content)
test("exactly one product is live and it is Web Hosting", () =>
  expect(content.products.items.filter((p) => p.status === "live").map((p) => p.id)).toEqual(["web-hosting"]))
test("the two featured products are Web Hosting then Cloud Servers", () =>
  expect(content.products.items.filter((p) => p.featured).map((p) => p.id)).toEqual(["web-hosting", "cloud-servers"]))
test("a product that is not live makes no promises", () => {
  for (const p of content.products.items.filter((p) => p.status === "soon")) {
    expect(p.points).toEqual([]); expect(p.blurb).not.toMatch(/\$|\d+ ?(GB|TB|ms|vCPU|%|Gbps|minute|hour)/i)
  }
})
test("plans are the product's real ones", () =>
  expect(content.pricing.plans.map((p) => [p.code, p.priceUsd, p.startable])).toEqual(
    [["free", 0, true], ["starter", 3, false], ["pro", 9, false], ["agency", 25, false]]))
test("no banned words or sample claims", () =>
  expect(all).not.toMatch(bannedWords))
test("24/7 appears only in the headline", () =>
  expect(all.match(/24\/7/g)).toHaveLength(1))
test("every link has a real target", () => {
  const hrefs = [...all.matchAll(/"href":"([^"]*)"/g)].map((m) => m[1])
  expect(hrefs.length).toBeGreaterThan(0)
  for (const h of hrefs) expect(h).toMatch(/^(https:\/\/|mailto:|tel:|\/[a-z]|#[a-z])/)
})
test("the docs addresses", () =>
  expect(content.docs).toEqual({ userGuide: "/user/doc/", technical: "/technical/doc/" }))
test("the data center section is off until real values arrive", () => expect(content.dataCenter).toBeNull())
test("five questions", () => expect(content.faq.items).toHaveLength(5))
test("the upload is checked before the site goes online", () =>
  expect(content.how.steps.map((s) => s.title)).toEqual(["Upload a zip of your site", "We check it first", "We put it online"]))
