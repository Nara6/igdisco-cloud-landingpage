import type { Cta } from "@/content/types"

export { content } from "@/content/en"

export type SiteLinks = {
  open: boolean
  primary: Cta
  signIn: Cta | null
  statusLine: string
  legal: Cta[]
}

// Every link that depends on the dashboard address. No address means the dashboard is not open yet.
export function siteLinks(raw: string | undefined): SiteLinks {
  const trimmed = (raw ?? "").trim()

  if (!trimmed) {
    return {
      open: false,
      primary: { label: "Launching soon", href: "#sales" },
      signIn: null,
      statusLine: "Web Hosting opens soon",
      legal: [],
    }
  }

  const url = trimmed.replace(/\/$/, "")
  // A bad value throws, so it fails the build.
  if (!/^https:\/\/[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(url)) {
    throw new Error("NEXT_PUBLIC_DASHBOARD_URL must be an https address such as https://hosting.igdisco.com")
  }

  return {
    open: true,
    primary: { label: "Get started", href: `${url}/login` },
    signIn: { label: "Sign in", href: `${url}/login` },
    statusLine: "Web Hosting is open",
    legal: [
      { label: "Terms", href: `${url}/legal/terms` },
      { label: "Privacy", href: `${url}/legal/privacy` },
      { label: "Acceptable use", href: `${url}/legal/acceptable-use` },
      { label: "Report abuse", href: `${url}/report-abuse` },
    ],
  }
}

export const links: SiteLinks = siteLinks(process.env.NEXT_PUBLIC_DASHBOARD_URL)

export function telHref(phone: string): string {
  return `tel:${phone.replace(/\s/g, "")}`
}
