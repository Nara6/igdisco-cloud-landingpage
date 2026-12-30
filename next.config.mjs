import { dirname } from "node:path"
import { fileURLToPath } from "node:url"

const PROJECT_ROOT = dirname(fileURLToPath(import.meta.url))

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  // Pin the tracing root to this repo. Otherwise Next walks up to a stray lockfile in a parent directory and warns.
  outputFileTracingRoot: PROJECT_ROOT,
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
}

export default nextConfig
