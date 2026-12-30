import type { Metadata } from "next"

const title = "DISCO Cloud: web hosting in Phnom Penh"
const description = "Host your website on servers in Phnom Penh. Start free, with no card."
// A still of the hero. Retake it when the hero changes.
const images = [{ url: "/landing-assets/share.png", width: 1200, height: 630, alt: "DISCO Cloud: Cambodia’s cloud" }]

export const siteMetadata = {
  metadataBase: new URL("https://cloud.igdisco.com"),
  title,
  description,
  alternates: { canonical: "/" },
  icons: "/landing-assets/favicon.ico",
  robots: { index: true, follow: true },
  openGraph: { type: "website", siteName: "DISCO Cloud", url: "/", title, description, images },
  twitter: { card: "summary_large_image", title, description, images },
} satisfies Metadata
