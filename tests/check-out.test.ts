// @vitest-environment node
import { checkOut } from "@/scripts/check-out.mjs"

test("accepts what the export writes", () => {
  expect(checkOut(["index.html", "404.html", "_next", "landing-assets"])).toEqual([])
})

test("names a file that would clash with the Docs site", () => {
  expect(checkOut(["index.html", "robots.txt"])).toEqual([expect.stringContaining("robots.txt")])
})

test.each(["technical", "user", "favicon.ico", "cdn-cgi", "surprise.txt"])("rejects %s", (entry) => {
  expect(checkOut(["index.html", entry])).toHaveLength(1)
})

test("requires index.html", () => {
  expect(checkOut(["_next"])).toEqual([expect.stringContaining("index.html")])
})
