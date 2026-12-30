Ticket: DHS-77

# Landing page for cloud.igdisco.com: implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the chosen landing page design as a Next.js static export whose every claim is true on day one, with buttons that switch on when the dashboard opens.

**Architecture:** One page of server components that read a single typed content file; the build writes plain files to `out/`. One build setting, `NEXT_PUBLIC_DASHBOARD_URL`, decides every dashboard link through one pure function. The only client component is the theme switch; the phone menu and the FAQ use `<details>`, so the page works with JavaScript off.

**Tech Stack:** Next 15.5.29 (App Router, `output: "export"`), React 19, TypeScript 5, CSS Modules plus two global CSS files, vitest 1.6 + Testing Library + jsdom, eslint 8 + eslint-config-next 15.5.29, Node 20. No Tailwind, no Astryx, no other packages.

**Spec:** `docs/superpowers/specs/2026-12-30-DHS-77-landing-page-design.md` (read it first). This plan was written before three decisions taken during the build: the repo is on GitHub with Vercel hosting (a GitHub Actions workflow, not `.gitlab-ci.yml`), the fonts are committed in `app/fonts/` (not `next/font/google`), and Node is 22 (not 20). Where the tasks below say otherwise, the spec's "Changes after approval" wins. Design source: `docs/design/landing/` (read its README).

## Global Constraints

- Repo rules: work on `feat/DHS-77-landing-page`; never commit to `master` or `develop`; never push (no GitLab project exists yet; Nara says when). Commit messages end with `(DHS-77)`.
- Package versions equal the dashboard's: `next` 15.5.29, `react` and `react-dom` ^19.3.1, `typescript` ^5, `vitest` ^1.6.0, `vite` ^5.4.21, `@vitejs/plugin-react` ^4.2.1, `jsdom` ^24.0.0, `@testing-library/react` ^16.3.3, `@testing-library/dom` ^10.4.2, `@testing-library/jest-dom` ^6.4.2, `eslint` ^8, `eslint-config-next` 15.5.29, `@types/node` ^20, `@types/react` ^19.3.0, `@types/react-dom` ^19.3.0. Nothing else.
- Every number, price and claim comes from this plan or the spec's table, never from the design files.
- No Thailand or Bangkok anywhere. No certifications, awards, customer stories, customer logos or news.
- Colours: hex values only in `app/tokens.css` and in `components/art/*` (the drawings). Everything else uses the CSS variables. Fonts only through the three variables set in `app/layout.tsx`.
- Every animation stops under `prefers-reduced-motion: reduce`. All content is readable with JavaScript off.
- Section ids stay the design's: `top`, `how`, `products`, `pricing`, `datacenter`, `solutions`, `technology`, `faq`, `sales`.
- Our own static files live in `public/landing-assets/` only. No `app/favicon.ico`, no `robots.txt`.
- Visual checks: `npm run build`, serve `out/` with `python3 -m http.server 8765 --bind 127.0.0.1 -d out` as a background task, look with chrome-devtools-mcp in Nara's Chrome (never the claude-in-chrome extension), then stop the server by its own process id.
- Before every commit: `npm run lint && npm run typecheck && npm test`.

## Review Focus

1. `NEXT_PUBLIC_DASHBOARD_URL` given without `https://`, with a path, with spaces or a trailing slash: a person expects working absolute links or a build that refuses, never a relative link to nowhere. (Task 2)
2. `localStorage` blocked, or holding junk from an older version: the page must still paint, in the device's mode, and the switch must still work for the visit. (Task 1)
3. JavaScript off: every section readable, the phone menu and FAQ open, no dead theme button. (Tasks 1, 3, 6)
4. Data center values filled in only partly (specs but no latencies, or the reverse): the section shows what exists and never an empty chart or an empty list. (Task 5)
5. A 320 px wide screen or 200% zoom: no sideways scrolling, no clipped price table. (Task 7)

---

## File structure

```
package.json  package-lock.json  next.config.mjs  tsconfig.json  .eslintrc.json  vitest.config.ts  .nvmrc
.gitlab-ci.yml  .env.example  CLAUDE.md  README.md
app/layout.tsx            fonts, metadata, theme script, <html data-theme="dark">
app/page.tsx              the sections, in order
app/not-found.tsx         404 page in the same look
app/tokens.css            the dark and light colour sets (the only hex outside the drawings)
app/globals.css           resets, helper classes, keyframes, focus ring, reduced motion
content/types.ts          the shape of all copy
content/en.ts             all English copy
lib/site.ts               siteLinks(): every link that depends on the dashboard
lib/theme.ts              storage key and the before-paint script
lib/metadata.ts           title, description, share image
components/theme-toggle.tsx          the only client component
components/section-heading.tsx       numbered label + two-tone h2
components/site-header.tsx           logo, links, <details> phone menu, buttons
components/hero.tsx                  headline, status line, buttons, facts
components/art/globe.tsx             dotted globe drawing
components/art/deploy-card.tsx       "Example" deploy card
components/art/invoice-card.tsx      KHQR invoice card
components/art/latency-rings.tsx     ring chart
components/how-it-works.tsx  products.tsx  pricing.tsx  data-center.tsx
components/built-for-cambodia.tsx  open-technology.tsx  faq.tsx  contact.tsx  closing.tsx  site-footer.tsx
components/*.module.css              one per component that needs styles
public/landing-assets/               logo-white.png  logo-colour.png  favicon.ico  share.png
scripts/check-out.mjs                fails the build if out/ holds anything that could clash with the Docs site
tests/setup.ts  tests/*.test.ts(x)
```

---

### Task 1: Project, tokens, theme and pipeline

**Files:**
- Create: `package.json`, `package-lock.json`, `next.config.mjs`, `tsconfig.json`, `.eslintrc.json`, `vitest.config.ts`, `.nvmrc`, `.env.example`, `.gitlab-ci.yml`, `CLAUDE.md`
- Create: `app/layout.tsx`, `app/page.tsx`, `app/not-found.tsx`, `app/tokens.css`, `app/globals.css`
- Create: `lib/theme.ts`, `components/theme-toggle.tsx`, `components/theme-toggle.module.css`
- Create: `scripts/check-out.mjs`, `public/landing-assets/{logo-white.png,logo-colour.png,favicon.ico}`
- Modify: `README.md` (add the commands), `.gitignore` (add `next-env.d.ts`, `*.tsbuildinfo`)
- Test: `tests/setup.ts`, `tests/theme.test.tsx`, `tests/no-hex.test.ts`, `tests/check-out.test.ts`

**Interfaces:**
- Produces: `THEME_KEY = "disco-landing-theme"`, `type Theme = "dark" | "light"`, `themeInitScript: string` (from `lib/theme.ts`); `<ThemeToggle />`; `checkOut(entries: string[]): string[]` exported from `scripts/check-out.mjs` (returns the problems, empty when fine); CSS variables `--bg --ink --body --soft --mute --dim --hair --hair2 --surf --cell --lift --blue --link --on --onfg --err --ok --shade` and font variables `--font-display --font-body --font-mono`; helper classes `eb sq sqw ar i n dk`.

- [ ] **Step 1: Scaffold by hand** (no `create-next-app`). `package.json`: name `disco-cloud-landing`, private, scripts `dev` (`next dev`), `build` (`next build && node scripts/check-out.mjs`), `lint` (`next lint`), `typecheck` (`tsc --noEmit`), `test` (`vitest run`); the versions from Global Constraints. `next.config.mjs`: `output: "export"`, `trailingSlash: true`, `images: { unoptimized: true }`, `poweredByHeader: false`. `tsconfig.json` and `.eslintrc.json` as the dashboard's (`../frontend`), without its `ignorePatterns`. `vitest.config.ts`: jsdom, `globals: true`, `setupFiles: ["./tests/setup.ts"]`, `css: false`, alias `@` to the repo root. `.nvmrc`: `20`. `.env.example`: `NEXT_PUBLIC_DASHBOARD_URL=` with a one-line comment. Run `npm install` to write the lockfile.

- [ ] **Step 2: Logo files.** Copy `docs/design/landing/assets/logo-dark.png` to `public/landing-assets/logo-white.png`, `logo-light.png` to `logo-colour.png` and `favicon.ico` as is. Resize the two PNGs to 176 px wide with `sips --resampleWidth 176` (they show at 44 to 60 px).

- [ ] **Step 3: Write the failing tests**

```ts
// tests/theme.test.tsx
import { THEME_KEY, themeInitScript } from "@/lib/theme"
const run = () => new Function(themeInitScript)()
const prefers = (light: boolean) =>
  vi.stubGlobal("matchMedia", (q: string) => ({ matches: light && q.includes("light") }))

beforeEach(() => { localStorage.clear(); delete document.documentElement.dataset.theme; delete document.documentElement.dataset.js })

test("first visit follows the device", () => {
  prefers(true); run()
  expect(document.documentElement.dataset.theme).toBe("light")
  prefers(false); run()
  expect(document.documentElement.dataset.theme).toBe("dark")
})
test("a stored choice wins over the device", () => {
  prefers(true); localStorage.setItem(THEME_KEY, "dark"); run()
  expect(document.documentElement.dataset.theme).toBe("dark")
})
test("junk in storage falls back to the device", () => {
  prefers(true); localStorage.setItem(THEME_KEY, '{"state":1}'); run()
  expect(document.documentElement.dataset.theme).toBe("light")
})
test("blocked storage still paints, and marks JavaScript as on", () => {
  prefers(false)
  vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => { throw new Error("blocked") })
  run()
  expect(document.documentElement.dataset.theme).toBe("dark")
  expect(document.documentElement.dataset.js).toBe("1")
})
test("the switch flips the page, remembers it and names the next mode", () => {
  document.documentElement.dataset.theme = "dark"
  render(<ThemeToggle />)
  const button = screen.getByRole("button", { name: "Switch to light mode" })
  fireEvent.click(button)
  expect(document.documentElement.dataset.theme).toBe("light")
  expect(localStorage.getItem(THEME_KEY)).toBe("light")
  expect(screen.getByRole("button", { name: "Switch to dark mode" })).toBeInTheDocument()
})
test("the switch still works when storage refuses the write", () => {
  document.documentElement.dataset.theme = "dark"
  vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => { throw new Error("blocked") })
  render(<ThemeToggle />)
  fireEvent.click(screen.getByRole("button", { name: "Switch to light mode" }))
  expect(document.documentElement.dataset.theme).toBe("light")
})
```

```ts
// tests/no-hex.test.ts: walk app/, components/, lib/, content/ (ts, tsx, css)
// expect no /#[0-9a-fA-F]{3,8}\b/ outside app/tokens.css and components/art/
// tests/check-out.test.ts
expect(checkOut(["index.html", "404.html", "_next", "landing-assets"])).toEqual([])
expect(checkOut(["index.html", "robots.txt"])).toEqual([expect.stringContaining("robots.txt")])
expect(checkOut(["index.html", "technical"])).toHaveLength(1)
expect(checkOut(["index.html", "user"])).toHaveLength(1)
expect(checkOut(["index.html", "favicon.ico"])).toHaveLength(1)
expect(checkOut(["index.html", "surprise.txt"])).toHaveLength(1)   // not on the allow-list
expect(checkOut(["_next"])).toEqual([expect.stringContaining("index.html")])   // must exist
```

- [ ] **Step 4: Run them.** `npm test`. Expected: FAIL, modules not found.

- [ ] **Step 5: Implement.**
  - `app/tokens.css`: copy the two colour sets from line 14 of the design file's `<helmet>` (`.th,.dk{…}` and `.th[data-theme=light]{…}`). Selectors become `:root, .dk { … }` (dark) and `:root[data-theme="light"] { … }` (light), with `.dk` listed after the light rule so it wins. Add tokens for the remaining fixed colours the page needs (footer background `#030611`, hero accent `#9CC7FF`).
  - `app/globals.css`: lines 3 to 25 of the design's `<helmet>`, rewritten to use the font variables, with the `section{counter-increment:sec}` numbering, the helper classes, every `@keyframes`, the focus ring, and one reduced-motion rule that stops all animation classes. Add `html:not([data-js]) [data-needs-js]{display:none}` and `html{scroll-behavior:smooth}` (off under reduced motion).
  - `lib/theme.ts`: `themeInitScript` is an IIFE string: read `localStorage[THEME_KEY]` inside try/catch; use it only if it is exactly `"dark"` or `"light"`; otherwise `matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"`; set `documentElement.dataset.theme` and `dataset.js = "1"`; any error leaves `"dark"`.
  - `components/theme-toggle.tsx` (`"use client"`): a `<button data-needs-js>` with the sun and moon icons from the design (header, line 47 on), `aria-label` "Switch to light mode" / "Switch to dark mode"; reads the current mode from `documentElement` after mount; on click sets the attribute and tries `localStorage.setItem`.
  - `app/layout.tsx`: `Space_Grotesk` (500, 700) as `--font-display`, `Plus_Jakarta_Sans` (400, 600, 700) as `--font-body`, `JetBrains_Mono` (400, 500) as `--font-mono`, all from `next/font/google`, `display: "swap"`, `subsets: ["latin"]`; `<html lang="en" data-theme="dark">`; the init script inline in `<head>`; `metadata.icons = "/landing-assets/favicon.ico"`.
  - `app/page.tsx`: for now only `<main><ThemeToggle /></main>`. `app/not-found.tsx`: logo, "Page not found", a link to `/`.
  - `scripts/check-out.mjs`: `checkOut(entries)` allows only `index.html`, `index.txt`, `404.html`, `404`, `_next`, `landing-assets`, `_not-found`; requires `index.html`; names each offender. Run as a script it reads `out/` and exits 1 with the problems. If Next really writes another harmless root entry, add it to the allow-list with a comment; never allow `technical`, `user`, `robots.txt`, `favicon.ico` or `cdn-cgi`.
  - `.gitlab-ci.yml`: copy the dashboard's `workflow`, `default` (image `node:20-alpine`, npm cache, `npm ci` in `before_script`) and `variables`; stages `lint`, `test`, `build`; jobs `lint` (`npm run lint`, `npm run typecheck`), `test` (`npm test`), `build` (`npm run build`; artifacts `out/`, `expire_in: 30 days`). No deploy job.
  - `CLAUDE.md`: what the repo is; hard rules (ticket first in Kaneo project DHS; branches from `develop`, merge requests, push only when Nara says; the Global Constraints on copy, colours, fonts, motion and static files; "every claim true on the day it goes live": new claims need Nara's word); commands; the planning rules copied from the dashboard's `CLAUDE.md`; the file layout above.

- [ ] **Step 6: Run everything.** `npm run lint && npm run typecheck && npm test && npm run build`. Expected: all pass; `out/index.html` exists; `ls out` shows nothing outside the allow-list.

- [ ] **Step 7: Commit.** `git add -A && git commit -m "feat: static export scaffold, theme switch and pipeline (DHS-77)"`

---

### Task 2: Content file and dashboard links

**Files:**
- Create: `content/types.ts`, `content/en.ts`, `lib/site.ts`
- Test: `tests/content.test.ts`, `tests/site.test.ts`

**Interfaces:**
- Produces (`content/types.ts`):

```ts
export type Status = "live" | "soon"
export type Cta = { label: string; href: string }
export type Fact = { value: string; label: string }
export type Step = { title: string; body: string; note: string }
export type Product = { id: string; name: string; blurb: string; status: Status; featured: boolean; points: string[] }
export type Plan = { code: "free" | "starter" | "pro" | "agency"; name: string; priceUsd: number; forWho: string; lines: string[]; startable: boolean }
export type Spec = { label: string; value: string }
export type Latency = { city: string; ms: number; bearingDeg: number }
export type DataCenter = { intro: string; specs: Spec[]; latencies: Latency[] }
export type Pledge = { title: string; body: string; soon: boolean }
export type Industry = { name: string; note: string }
export type Tool = { name: string; role: string }
export type Faq = { q: string; a: string }
export type Content = {
  hero: { headline: [string, string]; body: string; secondary: Cta; facts: Fact[] }
  how: { heading: [string, string]; intro: string; steps: Step[]; stages: string[]; sampleUrl: string; result: string }
  products: { heading: [string, string]; intro: string; items: Product[] }
  pricing: { heading: [string, string]; intro: string; plans: Plan[] }
  dataCenter: DataCenter | null
  cambodia: { heading: [string, string]; promises: Pledge[]; industriesHeading: string; industries: Industry[] }
  technology: { heading: [string, string]; intro: string; tools: Tool[] }
  faq: { heading: [string, string]; items: Faq[] }
  contact: { heading: [string, string]; intro: string; phone: string; email: string; address: string[]; button: Cta }
  closing: { heading: string; body: string }
  footer: { tags: string[]; resources: Cta[]; company: Cta[]; legalName: string }
}
```

- Produces (`lib/site.ts`):

```ts
export type SiteLinks = {
  open: boolean
  primary: Cta          // open: { "Get started", `${url}/login` }   closed: { "Launching soon", "#sales" }
  signIn: Cta | null    // open: { "Sign in", `${url}/login` }       closed: null
  statusLine: string    // open: "Web Hosting is open"               closed: "Web Hosting opens soon"
  legal: Cta[]          // open: Terms `/legal/terms`, Privacy `/legal/privacy`, Acceptable use `/legal/acceptable-use`, Report abuse `/report-abuse` (all under url)   closed: []
}
export function siteLinks(raw: string | undefined): SiteLinks
export const links: SiteLinks   // siteLinks(process.env.NEXT_PUBLIC_DASHBOARD_URL)
export const content: Content   // re-export of content/en.ts, so components import one place
```

- [ ] **Step 1: Write the failing tests**

```ts
// tests/site.test.ts
test("unset or blank means closed", () => {
  for (const raw of [undefined, "", "   "]) {
    const l = siteLinks(raw)
    expect(l.open).toBe(false)
    expect(l.primary).toEqual({ label: "Launching soon", href: "#sales" })
    expect(l.signIn).toBeNull()
    expect(l.legal).toEqual([])
    expect(l.statusLine).toBe("Web Hosting opens soon")
  }
})
test("an https address opens the buttons, trailing slash and spaces forgiven", () => {
  for (const raw of ["https://hosting.igdisco.com", " https://hosting.igdisco.com/ "]) {
    const l = siteLinks(raw)
    expect(l.primary).toEqual({ label: "Get started", href: "https://hosting.igdisco.com/login" })
    expect(l.signIn).toEqual({ label: "Sign in", href: "https://hosting.igdisco.com/login" })
    expect(l.legal.map((c) => c.href)).toEqual([
      "https://hosting.igdisco.com/legal/terms", "https://hosting.igdisco.com/legal/privacy",
      "https://hosting.igdisco.com/legal/acceptable-use", "https://hosting.igdisco.com/report-abuse"])
    expect(l.statusLine).toBe("Web Hosting is open")
  }
})
test.each(["hosting.igdisco.com", "http://hosting.igdisco.com", "https://hosting.igdisco.com/app", "https://", "javascript:alert(1)"])(
  "%s is refused", (raw) => expect(() => siteLinks(raw)).toThrow(/NEXT_PUBLIC_DASHBOARD_URL/))
```

```ts
// tests/content.test.ts
const all = JSON.stringify(content)
test("exactly one product is live and it is Web Hosting", () =>
  expect(content.products.items.filter((p) => p.status === "live").map((p) => p.id)).toEqual(["web-hosting"]))
test("the two featured products are Web Hosting then Cloud Servers", () =>
  expect(content.products.items.filter((p) => p.featured).map((p) => p.id)).toEqual(["web-hosting", "cloud-servers"]))
test("a product that is not live makes no promises", () => {
  for (const p of content.products.items.filter((p) => p.status === "soon")) {
    expect(p.points).toEqual([]); expect(p.blurb).not.toMatch(/\$|\d+ ?(GB|TB|ms|vCPU|%|Gbps|minute|hour)/i)
  }
})
test("plans are the product's real ones", () =>
  expect(content.pricing.plans.map((p) => [p.code, p.priceUsd, p.startable])).toEqual(
    [["free", 0, true], ["starter", 3, false], ["pro", 9, false], ["agency", 25, false]]))
test("no banned words or sample claims", () =>
  expect(all).not.toMatch(/thailand|bangkok|99\.9|\bSLA\b|certif|award|never leave|data stays/i))
test("24/7 appears only in the headline", () =>
  expect(all.match(/24\/7/g)).toHaveLength(1))
test("every link has a real target", () => {
  const hrefs = [...all.matchAll(/"href":"([^"]*)"/g)].map((m) => m[1])
  expect(hrefs.length).toBeGreaterThan(0)
  for (const h of hrefs) expect(h).toMatch(/^(https:\/\/|mailto:|tel:|\/[a-z]|#[a-z])/)
})
test("the data center section is off until real values arrive", () => expect(content.dataCenter).toBeNull())
test("five questions", () => expect(content.faq.items).toHaveLength(5))
```

- [ ] **Step 2: Run them.** `npm test`. Expected: FAIL, modules not found.

- [ ] **Step 3: Implement `siteLinks`.** Trim; empty means closed; strip one trailing `/`; accept only `/^https:\/\/[a-z0-9.-]+$/i`; otherwise throw `Error("NEXT_PUBLIC_DASHBOARD_URL must be an https address such as https://hosting.igdisco.com")`, so a bad value fails the build.

- [ ] **Step 4: Write `content/en.ts`** with exactly these values.

  **hero.** headline `["Cambodia’s cloud.", "Up 24/7."]`; body "Host your website on servers in Phnom Penh. Start free, with no card. Apps, databases and KHQR payment are coming."; secondary `{ "Talk to an engineer", "#sales" }`; facts: `Phnom Penh` / "Where your site’s files are stored"; `$0` / "Free plan, no card needed"; `SSL` / "A padlock on every site, automatic"; `Scanned` / "Every upload checked for phishing".

  **how.** heading `["From upload to", "live in Phnom Penh."]`; intro "Upload your site and we put it online: an address, an SSL padlock and a phishing check, with nothing to install."; steps: "Upload a zip of your site" / "Drag in a zip of your HTML, CSS, JavaScript and images. Git push is coming." / note `khmer-shop.zip`; "We check it first" / "Every upload is scanned for phishing before it goes live." / note `Scanned, 0 findings`; "We put it online" / "Automatic SSL padlock, served from Phnom Penh." / note `pnh-1 · Phnom Penh, Cambodia`. (Order corrected during the build: the scan runs before a site goes live.) stages `["Upload", "Scan", "Go live"]`; sampleUrl `https://khmer-shop-k7p2x9.igdisco.com`; result "Live in seconds".

  **products.** heading `["Start with Web Hosting.", "More is on the way."]`; intro "Built on open standards, so you are never locked in."

  | id | name | status | featured | blurb | points |
  |---|---|---|---|---|---|
  | `web-hosting` | Web Hosting | live | yes | Static sites and front-ends with a free address and an SSL padlock. | Free plan · Upload a zip · Live in seconds |
  | `cloud-servers` | Cloud Servers | soon | yes | Linux and Windows virtual machines on NVMe storage, with snapshots, private networks and floating IPs. | none |
  | `security-operations` | Security Operations | soon | no | Web application firewall, anti-DDoS and a security team that watches your workloads with you. | none |
  | `kubernetes` | Kubernetes | soon | no | Managed clusters with autoscaling node pools. Bring your Helm charts as they are. | none |
  | `databases` | Databases | soon | no | PostgreSQL, MySQL and MariaDB with automatic failover, backups and point-in-time restore. | none |
  | `object-storage` | Object Storage | soon | no | Buckets for media, backups and logs, with an S3-compatible API. | none |
  | `load-balancers` | Load Balancers | soon | no | Spread traffic across servers with health checks and TLS termination. | none |
  | `backups` | Backups and DR | soon | no | Automatic daily backups with one-click restore. | none |
  | `private-vpn` | Private VPN | soon | no | Connect offices and staff to your private cloud network over an encrypted tunnel. | none |
  | `monitoring` | Monitoring and Logs | soon | no | Metrics, logs and alerts for every resource, sent to Telegram, email or your on-call tool. | none |

  **pricing.** heading `["Start free.", "Paid plans are coming."]`; intro "Paid plans will be paid by KHQR from any Bakong-connected bank app. Nothing is charged automatically."

  | code | name | priceUsd | forWho | lines | startable |
  |---|---|---|---|---|---|
  | free | Free | 0 | For trying it and a personal page | 1 site · 500 MB storage · 10 GB traffic a month · 1 team member · Help from our guides | true |
  | starter | Starter | 3 | For one small business site | 3 sites · 2 GB storage · 30 GB traffic a month · 2 team members · Email support, reply within 2 working days | false |
  | pro | Pro | 9 | For developers and busy sites | 10 sites · 10 GB storage · 100 GB traffic a month · 5 team members · Git builds and previews · Email support, reply within 2 working days | false |
  | agency | Agency | 25 | For agencies running many client sites | 30 sites · 30 GB storage · 300 GB traffic a month · 15 team members · Git builds and previews · Email support, reply within 1 working day | false |

  **dataCenter.** `null`.

  **cambodia.** heading `["A global-grade cloud that works", "the way Cambodian businesses do."]`; promises: "Pay with KHQR" / "Pay each invoice by scanning a KHQR code from any Bakong-connected bank app. No card needed." / soon; "One invoice a month" / "A clear monthly invoice in US dollars. Nothing is charged automatically: you pay when you scan." / soon; "Support in Khmer and English" / "Write to us in the language you work in." / not soon; "Stored in Phnom Penh" / "Your site’s files are kept on servers in Phnom Penh." / not soon. industriesHeading "Built for the work that cannot go down"; industries: Banks and fintech / "Sites and portals hosted in the country"; Government and education / "Khmer-language portals and public pages"; Retail and e-commerce / "Shop fronts that load fast for Cambodian shoppers"; Startups / "Start free and grow when you need to".

  **technology.** heading `["Built on open technology", "the world trusts."]`; intro "No secret software underneath. DISCO Cloud runs on open-source tools used around the world."; tools: OpenStack / "Servers, networks and storage"; Ubuntu / "Linux on every server"; PostgreSQL / "Accounts and site records"; Caddy / "Serves your site".

  **faq.** heading `["Questions we hear", "every week."]`; items:
  1. "Where is my site stored?" / "On servers in Phnom Penh, Cambodia. Visitors reach it through Cloudflare’s network, which keeps short-lived copies close to them."
  2. "What can I host today?" / "Static websites: HTML, CSS, JavaScript and images, uploaded as a zip. Apps, databases and Git builds are coming."
  3. "What does the Free plan include?" / "1 site, 500 MB of storage and 10 GB of traffic a month, on an address like your-name-k7p2x9.igdisco.com with an SSL padlock. No card needed."
  4. "How will I pay for a paid plan?" / "Paid plans are not open yet. When they open, you will pay each invoice by KHQR from a Bakong-connected bank app. Nothing is charged automatically."
  5. "How do I report a site that breaks the rules?" / "Write to info@igdisco.com with the site’s address. We look at every report."

  **contact.** heading `["Talk to an engineer,", "not a sales script."]`; intro "Tell us what you’re building."; phone `+855 77 275 458`; email `info@igdisco.com`; address `["28th Floor, Time Square 3, St. 317 & St. 355", "Village 7, Sangkat Boeung Kak, Khan Toul Kork", "Phnom Penh, Cambodia"]`; button `{ "Write to us", "mailto:info@igdisco.com" }`.

  **closing.** heading "Start hosting in Phnom Penh."; body "Free plan. No card needed."

  **footer.** tags `["DevOps", "Infrastructure", "Security", "Cloud", "Operations"]`; resources `[{ "User guide", "/user/doc/" }, { "Technical docs", "/technical/doc/" }]`; company `[{ "About IGDISCO", "https://igdisco.com" }]`; legalName "IGDISCO Co., Ltd."

- [ ] **Step 5: Run the tests.** `npm test`. Expected: PASS.

- [ ] **Step 6: Commit.** `git commit -m "feat: content file and dashboard links (DHS-77)"`

---

### Task 3: Header and hero

**Files:**
- Create: `components/section-heading.tsx`, `components/site-header.tsx`, `components/hero.tsx`, `components/art/globe.tsx`, `components/art/deploy-card.tsx`, `components/art/invoice-card.tsx`, their `.module.css` files
- Modify: `app/page.tsx`
- Test: `tests/hero.test.tsx`

**Interfaces:**
- Consumes: `content`, `links` (Task 2); `<ThemeToggle />`, helper classes (Task 1).
- Produces: `<SectionHeading label="Pricing" heading={["Start free.", "Paid plans are coming."]} />` (mono numbered label, `h2` whose second phrase is `var(--dim)`); `<SiteHeader links={links} hasDataCenter={boolean} />`; `<Hero content={content.hero} links={links} />`; `<DeployCard />`; `<InvoiceCard />` (used again in Task 5). Components take `links` as a prop so tests can pass either mode.

- [ ] **Step 1: Write the failing tests**

```tsx
// tests/hero.test.tsx
const closed = siteLinks(""), open = siteLinks("https://hosting.igdisco.com")
test("one h1 with the headline", () => {
  render(<Hero content={content.hero} links={closed} />)
  expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1)
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Cambodia’s cloud. Up 24/7.")
})
test("closed: Launching soon to the contact section, no Sign in", () => {
  render(<><SiteHeader links={closed} hasDataCenter={false} /><Hero content={content.hero} links={closed} /></>)
  for (const a of screen.getAllByRole("link", { name: "Launching soon" })) expect(a).toHaveAttribute("href", "#sales")
  expect(screen.queryByRole("link", { name: "Sign in" })).toBeNull()
  expect(screen.getByText("Web Hosting opens soon")).toBeInTheDocument()
})
test("open: Get started and Sign in go to the dashboard", () => {
  render(<><SiteHeader links={open} hasDataCenter={false} /><Hero content={content.hero} links={open} /></>)
  expect(screen.getAllByRole("link", { name: "Get started" })[0]).toHaveAttribute("href", "https://hosting.igdisco.com/login")
  expect(screen.getByRole("link", { name: "Sign in" })).toHaveAttribute("href", "https://hosting.igdisco.com/login")
  expect(screen.getByText("Web Hosting is open")).toBeInTheDocument()
})
test("header links: no Data center link while that section is off, no language switch", () => {
  render(<SiteHeader links={closed} hasDataCenter={false} />)
  const nav = screen.getByRole("navigation", { name: "Main" })
  expect(within(nav).getAllByRole("link").map((a) => a.textContent)).toEqual(["Products", "Pricing", "Solutions", "Docs"])
  expect(within(nav).getByRole("link", { name: "Docs" })).toHaveAttribute("href", "/user/doc/")
  expect(screen.queryByText("ខ្មែរ")).toBeNull()
})
test("the phone menu is a details element, so it opens without JavaScript", () => {
  const { container } = render(<SiteHeader links={closed} hasDataCenter={false} />)
  expect(container.querySelector("details summary")).toHaveAccessibleName("Menu")
})
test("the cards say what they are", () => {
  render(<><DeployCard /><InvoiceCard /></>)
  expect(screen.getByText("Example")).toBeInTheDocument()
  expect(screen.getByText("Coming with paid plans")).toBeInTheDocument()
})
test("the four facts are shown", () => {
  render(<Hero content={content.hero} links={closed} />)
  for (const f of content.hero.facts) expect(screen.getByText(f.label)).toBeInTheDocument()
})
```

- [ ] **Step 2: Run them.** Expected: FAIL.

- [ ] **Step 3: Implement** from the design file, lines 40 to 150 (`<section id="top" class="dk">`). Carry over the globe SVG, its city lines and animations into `components/art/globe.tsx` as is, `aria-hidden`. The header keeps logo, links, theme switch and buttons in the design's order; the language group is not rendered; under 900 px the links move into `<details><summary aria-label="Menu">`. The deploy card keeps its sample steps (Build 9 s, Scan 3 s, Go live 2 s, "Live in 14 s") under a small mono "Example" tag. The invoice card keeps "KHQR / Scan with your bank app / No card needed" under a "Coming with paid plans" tag and uses `logo-colour.png`. Header and footer use `logo-white.png`. `app/page.tsx` renders `<SiteHeader>` inside the hero section and `<Hero>`.

- [ ] **Step 4: Run tests, then look.** `npm test` passes. Build, serve, and compare the hero with the canvas artboard (`#artboard-LandingDark`) at 1440 px in dark and light: same layout, type and motion; the hero stays dark in light mode.

- [ ] **Step 5: Commit.** `git commit -m "feat: header and hero (DHS-77)"`

---

### Task 4: How it works, products and pricing

**Files:**
- Create: `components/how-it-works.tsx`, `components/products.tsx`, `components/pricing.tsx`, their `.module.css` files
- Modify: `app/page.tsx`
- Test: `tests/sections-a.test.tsx`

**Interfaces:**
- Consumes: `content.how`, `content.products`, `content.pricing`, `links`, `<SectionHeading>`.
- Produces: `<HowItWorks content={content.how} />`, `<Products content={content.products} links={links} />`, `<Pricing content={content.pricing} links={links} />`.

- [ ] **Step 1: Write the failing tests**

```tsx
test("how it works: three steps, no timings, no git push in the heading", () => {
  render(<HowItWorks content={content.how} />)
  expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("From upload to live in Phnom Penh.")
  expect(screen.getAllByRole("listitem").length).toBeGreaterThanOrEqual(3)
  expect(screen.getByText("Live in seconds")).toBeInTheDocument()
  expect(screen.queryByText(/\d+ s\b/)).toBeNull()
})
test("products: Web Hosting leads with the primary button; the rest are marked and inert", () => {
  const { container } = render(<Products content={content.products} links={siteLinks("")} />)
  const panels = container.querySelectorAll("[data-featured]")
  expect(panels).toHaveLength(2)
  expect(within(panels[0] as HTMLElement).getByRole("heading")).toHaveTextContent("Web Hosting")
  expect(within(panels[0] as HTMLElement).getByRole("link", { name: "Launching soon" })).toBeInTheDocument()
  expect(within(panels[1] as HTMLElement).queryByRole("link")).toBeNull()
  expect(screen.getAllByText("Coming soon")).toHaveLength(9)
  expect(container.textContent).not.toMatch(/\$/)
})
test("pricing: four plans, only Free can be started", () => {
  render(<Pricing content={content.pricing} links={siteLinks("https://hosting.igdisco.com")} />)
  expect(screen.getAllByRole("link")).toHaveLength(1)
  expect(screen.getByRole("link", { name: "Start with Free" })).toHaveAttribute("href", "https://hosting.igdisco.com/login")
  expect(screen.getAllByText("Coming soon")).toHaveLength(3)
  for (const price of ["$0", "$3", "$9", "$25"]) expect(screen.getByText(price)).toBeInTheDocument()
})
test("pricing while closed: Free reads Launching soon", () => {
  render(<Pricing content={content.pricing} links={siteLinks("")} />)
  expect(screen.getByRole("link", { name: "Launching soon" })).toHaveAttribute("href", "#sales")
})
test("pricing has no tabs and no calculator", () => {
  render(<Pricing content={content.pricing} links={siteLinks("")} />)
  expect(screen.queryByRole("tab")).toBeNull(); expect(screen.queryByRole("slider")).toBeNull()
})
```

- [ ] **Step 2: Run them.** Expected: FAIL.

- [ ] **Step 3: Implement** from the design: `#how` (lines 151 to 167: header left, intro right, three steps under one hairline with square nodes and the sweeping light, footer row), `#products` (168 to 207: two dark `dk` feature panels with `data-featured`, then the ruled catalogue), `#pricing` (208 to 350: keep only the ruled plan table, now four columns, one per plan; drop the tabs, the server and database plans, the calculator and the "Need more?" block). The footer row of "How it works" lists `stages` with ticks and no seconds. The Free plan's button label is "Start with Free" when open and the primary label when closed.

- [ ] **Step 4: Run tests, then look** at the three sections at 1440 px, dark and light.

- [ ] **Step 5: Commit.** `git commit -m "feat: how it works, products and pricing (DHS-77)"`

---

### Task 5: Data center, Built for Cambodia, open technology

**Files:**
- Create: `components/data-center.tsx`, `components/art/latency-rings.tsx`, `components/built-for-cambodia.tsx`, `components/open-technology.tsx`, their `.module.css` files
- Modify: `app/page.tsx`
- Test: `tests/sections-b.test.tsx`

**Interfaces:**
- Consumes: `content.dataCenter`, `content.cambodia`, `content.technology`, `<InvoiceCard />`, `<SectionHeading>`.
- Produces: `<DataCenter content={DataCenter | null} />` (renders nothing for `null`); `<LatencyRings latencies={Latency[]} />`; `<BuiltForCambodia content={content.cambodia} />`; `<OpenTechnology content={content.technology} />`; `hasDataCenter = content.dataCenter !== null` passed to `<SiteHeader>`.

- [ ] **Step 1: Write the failing tests**

```tsx
const dc = { intro: "Test intro.", specs: [{ label: "Power", value: "Test value" }],
             latencies: [{ city: "Siem Reap", ms: 6, bearingDeg: 330 }] }
test("no values, no section", () => {
  const { container } = render(<DataCenter content={null} />)
  expect(container).toBeEmptyDOMElement()
})
test("with values it shows the specs and the chart", () => {
  render(<DataCenter content={dc} />)
  expect(screen.getByRole("region", { name: "Data center" })).toBeInTheDocument()
  expect(screen.getByText("Test value")).toBeInTheDocument()
  expect(screen.getByRole("img", { name: /latency/i })).toBeInTheDocument()
  expect(screen.getByText(/Siem Reap/)).toBeInTheDocument()
})
test("specs without latencies: no chart", () => {
  render(<DataCenter content={{ ...dc, latencies: [] }} />)
  expect(screen.queryByRole("img", { name: /latency/i })).toBeNull()
  expect(screen.getByText("Test value")).toBeInTheDocument()
})
test("latencies without specs: no empty list", () => {
  const { container } = render(<DataCenter content={{ ...dc, specs: [] }} />)
  expect(container.querySelector("dl")).toBeNull()
  expect(screen.getByRole("img", { name: /latency/i })).toBeInTheDocument()
})
test("nothing at all is the same as null", () => {
  const { container } = render(<DataCenter content={{ intro: "x", specs: [], latencies: [] }} />)
  expect(container).toBeEmptyDOMElement()
})
test("ring radius follows latency", () => {
  expect(ringRadius(30)).toBeCloseTo(240); expect(ringRadius(7.5)).toBeCloseTo(120); expect(ringRadius(0)).toBe(0)
})
test("Built for Cambodia: two promises are marked as coming, heading does not say Trusted", () => {
  render(<BuiltForCambodia content={content.cambodia} />)
  expect(screen.getAllByText("Coming with paid plans").length).toBeGreaterThanOrEqual(2)
  expect(screen.getByText("Built for the work that cannot go down")).toBeInTheDocument()
  expect(screen.queryByText(/Trusted/)).toBeNull()
})
test("open technology lists the four real tools", () => {
  render(<OpenTechnology content={content.technology} />)
  for (const t of ["OpenStack", "Ubuntu", "PostgreSQL", "Caddy"]) expect(screen.getByText(t)).toBeInTheDocument()
})
```

- [ ] **Step 2: Run them.** Expected: FAIL.

- [ ] **Step 3: Implement** from the design: `#datacenter` (351 to 374: spec sheet as a `<dl>` on the left, rings on the right), `#solutions` (375 to 426: ruled 2 × 2 of promises with a small "Coming with paid plans" tag on the `soon` ones, the tilted invoice card, then the industries row), `#technology` (427 to 445). `LatencyRings`: `viewBox="0 0 620 512"`, centre (270, 262), `export function ringRadius(ms: number) { return 240 * Math.sqrt(ms / 30) }`, rings at 5, 10, 20 and 30 ms, each city at its `bearingDeg` (0 = north, clockwise) and `ringRadius(ms)`, `role="img"` with an `aria-label` naming the cities and their latencies; no "sample values" caption. In `app/page.tsx`, `<DataCenter>` sits between pricing and Built for Cambodia; with `null` the section numbers close up by themselves (CSS counter).

- [ ] **Step 4: Run tests, then look** at both sections, and temporarily pass the `dc` test values to see the data center section render (do not commit that).

- [ ] **Step 5: Commit.** `git commit -m "feat: data center (off until real values), Built for Cambodia, open technology (DHS-77)"`

---

### Task 6: FAQ, contact, closing, footer

**Files:**
- Create: `components/faq.tsx`, `components/contact.tsx`, `components/closing.tsx`, `components/site-footer.tsx`, their `.module.css` files
- Modify: `app/page.tsx`, `app/not-found.tsx`
- Test: `tests/sections-c.test.tsx`, `tests/page.test.tsx`

**Interfaces:**
- Consumes: `content.faq`, `content.contact`, `content.closing`, `content.footer`, `content.products`, `links`.
- Produces: `<Faq>`, `<Contact>`, `<Closing content links />`, `<SiteFooter content={content.footer} products={content.products.items} links year={number} />`.

- [ ] **Step 1: Write the failing tests**

```tsx
test("FAQ is five details elements, readable without JavaScript", () => {
  const { container } = render(<Faq content={content.faq} />)
  expect(container.querySelectorAll("details")).toHaveLength(5)
  expect(container.textContent).toContain("Cloudflare")
})
test("contact has no form, only details and one email button", () => {
  const { container } = render(<Contact content={content.contact} />)
  expect(container.querySelector("form")).toBeNull()
  expect(screen.getByRole("link", { name: "Write to us" })).toHaveAttribute("href", "mailto:info@igdisco.com")
  expect(screen.getByRole("link", { name: "+855 77 275 458" })).toHaveAttribute("href", "tel:+85577275458")
  expect(container.textContent).not.toMatch(/working day/)
})
test("footer while closed: no legal links, no status claim", () => {
  render(<SiteFooter content={content.footer} products={content.products.items} links={siteLinks("")} year={2027} />)
  expect(screen.queryByRole("navigation", { name: "Legal" })).toBeNull()
  expect(screen.queryByText(/operational/i)).toBeNull()
  expect(screen.getByText("© 2027 IGDISCO Co., Ltd.")).toBeInTheDocument()
  expect(screen.getByRole("link", { name: "Technical docs" })).toHaveAttribute("href", "/technical/doc/")
})
test("footer while open: the four legal links", () => {
  render(<SiteFooter content={content.footer} products={content.products.items} links={siteLinks("https://hosting.igdisco.com")} year={2027} />)
  expect(within(screen.getByRole("navigation", { name: "Legal" })).getAllByRole("link").map((a) => a.textContent))
    .toEqual(["Terms", "Privacy", "Acceptable use", "Report abuse"])
})
// tests/page.test.tsx: the whole page
test("sections in order, one h1, no dead links", () => {
  const { container } = render(<Page />)
  expect([...container.querySelectorAll("section[id]")].map((s) => s.id))
    .toEqual(["top", "how", "products", "pricing", "solutions", "technology", "faq", "sales"])
  expect(container.querySelectorAll("h1")).toHaveLength(1)
  for (const a of container.querySelectorAll("a")) {
    const href = a.getAttribute("href") ?? ""
    expect(href).not.toBe(""); expect(href).not.toBe("#")
    if (href.startsWith("#")) expect(container.querySelector(href)).not.toBeNull()
  }
  expect(container.textContent).not.toMatch(/thailand|bangkok|lorem|sample/i)
})
```

- [ ] **Step 2: Run them.** Expected: FAIL.

- [ ] **Step 3: Implement** from the design: `#faq` (446 to 463, `<details>` rows with the `+` mark turning on open), `#sales` (464 to 495: the left column of contact details stays; the form column becomes the "Write to us" button), the closing planet section (496 to 512, `dk`, primary button plus "Talk to an engineer"), the footer (513 on, `dk`): Products column links every product name to `#products`; Resources and Company from the content; Legal only when `links.legal` has entries; address, phone and email; `© {year} IGDISCO Co., Ltd.`. `app/page.tsx` passes `new Date().getFullYear()`. `app/not-found.tsx` reuses the header logo and footer.

- [ ] **Step 4: Run tests, then look** at the whole page top to bottom at 1440 px, dark and light, with the build setting empty and then set to `https://hosting.igdisco.com`.

- [ ] **Step 5: Commit.** `git commit -m "feat: FAQ, contact, closing and footer (DHS-77)"`

---

### Task 7: Phone layout, page details and final check

**Files:**
- Modify: every `components/*.module.css` (breakpoints), `app/layout.tsx` (metadata), `README.md`
- Create: `lib/metadata.ts`, `public/landing-assets/share.png`
- Test: `tests/metadata.test.ts`

**Interfaces:**
- Consumes: everything above.
- Produces: `siteMetadata` in `lib/metadata.ts`, spread into `metadata` in `app/layout.tsx`: title "DISCO Cloud: web hosting in Phnom Penh", description "Host your website on servers in Phnom Penh. Start free, with no card.", `metadataBase` `https://cloud.igdisco.com`, Open Graph and Twitter image `/landing-assets/share.png`, `robots: { index: true, follow: true }`.

- [ ] **Step 1: Write the failing test.** `tests/metadata.test.ts` imports a plain `siteMetadata` object from `lib/metadata.ts` (the layout spreads it, so the test never imports `next/font`): asserts the title, description, `metadataBase`, the share image path, the favicon path and `robots.index === true`.

- [ ] **Step 2: Run it.** Expected: FAIL.

- [ ] **Step 3: Implement the metadata**, then make `share.png`: a 1200 × 630 screenshot of the hero in dark mode taken through chrome-devtools-mcp from the served build.

- [ ] **Step 4: Phone and tablet layout.** Below 900 px: one column, header links in the menu, feature panels stacked, the price table as one stacked block per plan, the promises 2 × 2 as one column, the globe scaled to the width, the hero cards below the text. Tap targets at least 44 px. Check in Chrome at 1440, 900, 390 and 320 px, dark and light: `document.documentElement.scrollWidth <= innerWidth` at every width, and nothing clipped at 200% zoom on 1440.

- [ ] **Step 5: Reading and motion checks** in Chrome: keyboard only from top to bottom (visible focus, menu and FAQ open with Enter); emulate reduced motion and confirm nothing moves; disable JavaScript and confirm the page is dark, complete, the theme button is absent and the menu and FAQ open; run the Lighthouse accessibility audit in both modes and fix anything below AA contrast.

- [ ] **Step 6: Shared-root check.** In a scratch folder outside the repo, copy `out/` to a folder that also holds `technical/doc/index.html` and `user/doc/index.html` (one line each), serve it, and confirm `/`, `/technical/doc/`, `/user/doc/` and an unknown path all behave and the header's Docs link lands on the stub.

- [ ] **Step 7: Side by side with the design.** Open the canvas artboards and the build at 1440 px, dark then light, section by section. List every difference that is not in the spec's table; fix or note each one for the merge request.

- [ ] **Step 8: Finish.** Update `README.md` (commands, the build setting, what `out/` is, that deployment is a separate change ticket). `npm run lint && npm run typecheck && npm test && npm run build` all pass. Commit: `git commit -m "feat: phone layout, metadata and final checks (DHS-77)"`. Do not push. Report to Nara: what was built, the differences list, the points still needing Nara (GitLab project, where the Docs site is hosted, real values for the left-out claims, "Up 24/7.").
