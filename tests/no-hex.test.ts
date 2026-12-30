// @vitest-environment node
import { existsSync, readdirSync, readFileSync } from "fs"
import path from "path"

const root = path.resolve(__dirname, "..")
const allowed = ["app/tokens.css", "components/art/"]

const sources = ["app", "components", "lib", "content"]
  .filter((dir) => existsSync(path.join(root, dir)))
  .flatMap((dir) =>
    readdirSync(path.join(root, dir), { recursive: true, encoding: "utf8" }).map((file) => `${dir}/${file}`),
  )
  .filter((file) => /\.(tsx?|css)$/.test(file) && !allowed.some((prefix) => file.startsWith(prefix)))

test("hex colours live only in the tokens and the drawings", () => {
  expect(sources.length).toBeGreaterThan(0)
  const offenders = sources.filter((file) => /#[0-9a-fA-F]{3,8}\b/.test(readFileSync(path.join(root, file), "utf8")))
  expect(offenders).toEqual([])
})
