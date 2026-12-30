// @vitest-environment node
import { existsSync } from "fs"
import path from "path"
import { siteMetadata } from "@/lib/metadata"

const title = "DISCO Cloud: web hosting in Phnom Penh"
const description = "Host your website on servers in Phnom Penh. Start free, with no card."
const publicFile = (url: string) => path.resolve(__dirname, "../public", url.slice(1))

test("title, description and address", () => {
  expect(siteMetadata.title).toBe(title)
  expect(siteMetadata.description).toBe(description)
  expect(String(siteMetadata.metadataBase)).toBe("https://cloud.igdisco.com/")
})

test("shared links show the hero picture with the same words", () => {
  const image = { url: "/landing-assets/share.png", width: 1200, height: 630 }
  expect(siteMetadata.openGraph).toMatchObject({ title, description, images: [image] })
  expect(siteMetadata.twitter).toMatchObject({ card: "summary_large_image", title, description, images: [image] })
  expect(existsSync(publicFile(image.url))).toBe(true)
})

test("the favicon is ours", () => {
  expect(siteMetadata.icons).toBe("/landing-assets/favicon.ico")
  expect(existsSync(publicFile("/landing-assets/favicon.ico"))).toBe(true)
})

test("the page names its one address", () => {
  expect(siteMetadata.alternates).toEqual({ canonical: "/" })
})

test("search engines may list the page", () => {
  expect(siteMetadata.robots).toMatchObject({ index: true, follow: true })
})
