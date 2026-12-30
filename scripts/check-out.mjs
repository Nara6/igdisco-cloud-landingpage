// Fails the build if out/ holds anything at its root that could clash with the Docs site.
import { readdirSync } from "node:fs"
import { fileURLToPath, pathToFileURL } from "node:url"

const ALLOWED = new Set(["index.html", "index.txt", "404.html", "404", "_next", "landing-assets", "_not-found"])

/**
 * @param {string[]} entries names at the root of out/
 * @returns {string[]} the problems, empty when fine
 */
export function checkOut(entries) {
  const problems = entries
    .filter((entry) => !ALLOWED.has(entry))
    .map((entry) => `out/${entry} is not on the allow-list`)
  if (!entries.includes("index.html")) problems.push("out/index.html is missing")
  return problems
}

// Only when run as a script: importing this file reads nothing.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const problems = checkOut(readdirSync(fileURLToPath(new URL("../out/", import.meta.url))))
  if (problems.length > 0) {
    console.error(problems.join("\n"))
    process.exit(1)
  }
}
