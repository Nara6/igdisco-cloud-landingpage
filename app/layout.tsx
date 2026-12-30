import type { Metadata } from "next"
import { JetBrains_Mono, Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google"
import type { ReactNode } from "react"
import { siteMetadata } from "@/lib/metadata"
import { themeInitScript } from "@/lib/theme"
import "./tokens.css"
import "./globals.css"

const display = Space_Grotesk({ weight: ["500", "700"], subsets: ["latin"], display: "swap", variable: "--font-display" })
const body = Plus_Jakarta_Sans({ weight: ["400", "600", "700"], subsets: ["latin"], display: "swap", variable: "--font-body" })
const mono = JetBrains_Mono({ weight: ["400", "500"], subsets: ["latin"], display: "swap", variable: "--font-mono" })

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
