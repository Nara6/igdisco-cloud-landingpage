import type { Metadata } from "next"
import localFont from "next/font/local"
import type { ReactNode } from "react"
import { siteMetadata } from "@/lib/metadata"
import { themeInitScript } from "@/lib/theme"
import "./tokens.css"
import "./globals.css"

const display = localFont({ src: "./fonts/space-grotesk-latin.woff2", weight: "300 700", display: "swap", variable: "--font-display", fallback: ["sans-serif"] })
const body = localFont({ src: "./fonts/plus-jakarta-sans-latin.woff2", weight: "200 800", display: "swap", variable: "--font-body", fallback: ["sans-serif"] })
const mono = localFont({ src: "./fonts/jetbrains-mono-latin.woff2", weight: "400 800", display: "swap", variable: "--font-mono", fallback: ["monospace"] })

export const metadata: Metadata = { ...siteMetadata }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // The script below changes these attributes before React starts.
    <html lang="en" data-theme="dark" className={`${display.variable} ${body.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
