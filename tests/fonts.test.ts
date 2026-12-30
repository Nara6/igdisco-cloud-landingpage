import { readFileSync, statSync } from "node:fs"
import { resolve } from "node:path"
import { describe, expect, it } from "vitest"

const layout = readFileSync(resolve(process.cwd(), "app/layout.tsx"), "utf8")

describe("fonts", () => {
  it("come from committed files, so the build downloads nothing", () => {
    expect(layout).not.toContain("next/font/google")
    expect(layout).toContain('from "next/font/local"')
  })

  it("are all present in app/fonts/", () => {
    const files = [...layout.matchAll(/["']\.\/fonts\/([^"']+)["']/g)].map(([, name]) => name)
    expect(new Set(files).size).toBe(3)
    for (const name of files) expect(statSync(resolve(process.cwd(), "app/fonts", name)).size).toBeGreaterThan(5 * 1024)
  })
})
