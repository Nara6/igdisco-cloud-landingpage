Ticket: DHS-77

# Landing page for cloud.igdisco.com

## Why
Nara wants DISCO Cloud in production with open sign-up, and on 30 Dec 2026 said the landing page comes first: "we need
to host the cloud.igdisco.com first". Today `cloud.igdisco.com` shows the Disco Cloud Docs site's small home page, and
no landing page code exists. The design was chosen on 28 Dec 2026 (`docs/design/landing/`). Nara also decided on 30 Dec
that the landing page has its own project, separate from the dashboard.

The page goes live **before** the production dashboard. So it must be true on day one with nothing to sign in to, and
switch to the real buttons the day the dashboard opens.

## Goals
- The chosen design, built as static files that need no server.
- Nothing on the page claims something that is not true on the day it goes live.
- One change of a build setting turns "Launching soon" into working "Get started" and "Sign in" links.
- Changing a price, a product's status or a sentence is an edit to one content file.

## Not in this ticket
- **Pointing `cloud.igdisco.com` at the page.** Nara deploys the repo with Vercel, as `www.igdisco.com` is (see
  "Changes after approval"). Connecting the repo to Vercel and moving the domain are Nara's steps, after this ticket.
  What happens to the Docs site at `/technical/doc/` and `/user/doc/` once the domain moves is still open.
- The Khmer version. The language switch is hidden until it exists.
- A contact form that sends anything. See "Contact" below.
- Any change to the `frontend` repo (the dashboard).

## Anti-goals
- A page that looks finished but advertises servers, databases, uptime figures or payment methods we don't have.
- A landing page that goes down when the dashboard or the API does.
- A second copy of the page for each language or each small change.

## Constraints
- The same working rules as the other Cloud repos: ticket first (tickets stay in the Kaneo project DHS), branches
  `master` (released) and `develop`, work on `feat/DHS-77-landing-page` from `develop`, pull request (the repo is on GitHub), no push without
  Nara's word.
- The same versions as the dashboard for everything the two share (Next 15.5.29, React 19, TypeScript,
  vitest, Testing Library, eslint-config-next). No other npm package without a ticket.
- No Thailand or Bangkok in any copy, route or latency example. No certifications, awards, customer stories, customer
  logos or news: IGDISCO has none yet.
- Free plan only at launch. No payments until the Bakong work with NBC is unblocked.
- The page must still read correctly with JavaScript off and with reduced motion on.

## Approaches considered

**How it is hosted**
1. **Static files beside the Docs site (picked, my call):** replaces only the Docs site's home page; docs keep
   `/technical/doc/` and `/user/doc/`. Needs no server and nothing that isn't running today.
2. On DISCO Cloud itself with `cloud.igdisco.com` as a custom domain: needs the production platform and custom domains
   first, the opposite of "first".
3. Inside the dashboard app: the landing page would go down with the dashboard, and the docs would have to move.

**Where the code lives**
1. **Its own project (picked by Nara, 30 Dec 2026):** a repo of its own beside `api`, `frontend`, `edge` and `infra`.
   Its own pipeline and its own releases, so a landing page change never waits on the dashboard and never breaks it.
2. A folder inside the `frontend` repo: no new repo, but two apps in one repo, the dashboard's checks and Docker build
   must be taught to skip it, and it needs an exception to that repo's "Astryx + Disco theme only" rule.

**How it is built**
1. **Next.js static export (picked by Nara, 30 Dec 2026):** same stack as the dashboard, sections are reusable parts,
   the Khmer version later is a second content file. Ships the React runtime.
2. Hand-written HTML: lightest, but a 10,000 px page with a theme switch would be copied whole for Khmer and edited
   twice forever.
3. Astro: almost no JavaScript shipped, but a tool nothing else here uses.

## What gets built

### Where the code lives
- A new repo, `landing`, on GitHub (Nara's decision, 30 Dec 2026; the other four stay on GitLab), cloned beside them.
  Nara creates the empty GitHub repo; nothing is pushed before that and before Nara says so. Changes go through pull
  requests instead of merge requests.
- The repo root is the Next.js app: `package.json`, lockfile, `next.config.mjs` with `output: "export"`,
  `trailingSlash: true` and unoptimised images, `.nvmrc` (Node 22; first planned as Node 20, which Vercel does not offer). `npm run build` writes `out/`.
- It gets a short `README.md` and its own `CLAUDE.md` carrying the working rules above plus this page's own rules:
  the landing design's colours and fonts only, every claim true on the day it goes live, no Thailand or Bangkok, no
  certifications, awards, customer stories, logos or news.
- One page, `/`. A `404.html` in the same look. No other routes.
- The output shares a web root with the Docs site, so it must not overwrite anything there. Our own files (images,
  favicon, share image) sit under `/landing-assets/`; Next's sit under `/_next/`. The few extra files Next writes at
  the root by itself (`index.html`, `404.html`, `index.txt`, a `404/` folder) are fine. The build must never write
  `technical/`, `user/` or `robots.txt`; a test checks the `out/` listing against an allow-list.
- Checked on 30 Dec 2026: the Docs site answers 404 at `/_next/`, `/404.html`, `/favicon.ico` and `/landing-assets/`,
  and serves its own `/robots.txt`. So nothing collides today.

### Look
- Match `docs/design/landing/LandingDark.dc.html` and `LandingLight.dc.html` at 1440 px: same sections in the same
  order, same type, spacing, rules and motion.
- **Colours and fonts are the design's own, not Astryx and the Disco theme.** "Astryx + Disco theme only" is the
  rule for Disco product screens such as the dashboard. This is a marketing page with its own chosen design, and
  re-skinning it to the dashboard theme would change what Nara approved. Astryx is not installed here. (My call.
  Nara's approval of this doc covers it.)
- The design's two colour sets become CSS variables in one file. Components use the variables, never hex values.
- Fonts: Space Grotesk, Plus Jakarta Sans and JetBrains Mono, from files committed in `app/fonts/` and served from
  our own files (see "Changes after approval"; first planned through `next/font/google`). Kantumruy Pro is not
  loaded until the Khmer version exists.
- The hero, the two product panels, the closing section and the footer stay dark in light mode, as designed.
- **Logo:** the design's two images are both the IGDISCO mark (canvas-only files). The page uses the dashboard's
  `logo-dark.png` (white mark: header and footer) and `logo-light.png` (on the white invoice card), at a sensible
  size. Favicon: the dashboard's `favicon.ico`. Copies of all three are in `docs/design/landing/assets/`. Share image: a 1200 × 630
  still of the hero, made by the builder. No KHQR or Bakong logo is used; the invoice card spells "KHQR" in type, as
  designed. (My calls.)

### Theme switch
- First visit follows the device's light or dark setting. A click on the sun/moon button switches and is remembered in
  `localStorage`. A small inline script sets the theme before first paint so there is no flash.
- With JavaScript off the page is dark and the button is hidden.

### Buttons before and after the dashboard opens
A build setting, `NEXT_PUBLIC_DASHBOARD_URL`:
- **Empty (first release):** "Get started" reads "Launching soon" and scrolls to the contact section. "Sign in" is not
  shown. The status line in the hero reads "Web Hosting opens soon".
- **Set to `https://hosting.igdisco.com`:** "Get started" and "Sign in" both go to `<dashboard>/login`. The dashboard
  has no separate sign-up address: its sign-in page carries the "Create account" button, shown when the dashboard is
  built with sign-up on. One extra click is accepted so that this ticket needs no dashboard change. (My call.) The
  status line reads "Web Hosting is open", and the footer's Terms, Privacy and Acceptable use links point at the
  dashboard's `/legal/terms`, `/legal/privacy` and `/legal/acceptable-use`.

### Copy: what is true on day one
All copy lives in one typed content file (`content/en.ts`). Each product carries a status, `live` or `soon`.
The table says what replaces each claim in the design. "Needs Nara" means the default goes live unless Nara gives a
real value before the pull request.

| In the design | Goes live as (default) | Needs Nara |
|---|---|---|
| "Phnom Penh Zone 2 is live" | The status line above | |
| Hero headline: "Cambodia's cloud. Up 24/7." | Kept as designed | Say if "Up 24/7." should go too |
| Hero: "Deploy websites, apps and databases… you pay by KHQR, and engineers answer in Khmer at any hour" | "Host your website on servers in Phnom Penh. Start free, with no card. Apps, databases and KHQR payment are coming." | |
| Hero figures: 99.95% uptime, under 2 ms, 24/7 support, 100% data in Cambodia | Four true ones: files stored in Phnom Penh; Free plan, no card needed; automatic SSL padlock; every upload checked for phishing | Real uptime promise, latency, support hours |
| Hero deploy card (9 s, 3 s, 2 s, "Live in 14 s") | Kept as a picture of the product, labelled "Example" | A measured time, if wanted |
| Hero KHQR invoice card | Kept, labelled "Coming with paid plans" | |
| How it works, step 1: connect GitHub or GitLab | "Upload a zip of your site." Git is listed as coming soon | |
| Step 2: automatic SSL, scaling and daily backups | "Automatic SSL padlock, served from Phnom Penh." | |
| Step 3: "We watch it 24/7… and call you" | "Every upload is scanned for phishing before it goes live." | Whether a 24/7 watch can be promised |
| "Live in 14 s" | "Live in seconds" | |
| The two large product panels: Cloud Servers and Security Operations | **Web Hosting** (`live`, with the Free plan button) and **Cloud Servers** (`soon`). Security Operations moves into the catalogue below. Otherwise the section would lead with two things that don't exist | Confirm the swap |
| Catalogue (Kubernetes, Databases, Object Storage, Load Balancers, Backups and DR, Private VPN, Monitoring and Logs, and now Security Operations) | Every product is `soon`: description kept, a "Coming soon" label, no price, no button | Any product IGDISCO already sells through sales today (it would read "Talk to sales") |
| Pricing tabs: Web Hosting, Cloud Servers, Databases | Web Hosting only. The other two tabs and the "Build your own server" calculator are left out: their prices are samples | |
| Hosting plans Starter $5, Business $15, Agency $45 | The product's real plans: Free $0, Starter $3, Pro $9, Agency $25, with the limits from the `api` repo's plan seed (`migrations/versions/0002_accounts.py`, `0017_four_plans.py`). Free has the button. The paid three show their price and "Coming soon" | Confirm the paid prices may be shown |
| "Simple monthly prices. Paid by KHQR." | "Start free. Paid plans, paid by KHQR, are coming." | |
| Data center: power, cooling, access, network, operations, two zones, latency rings | **The whole section is left out** unless real values arrive. It is built so that filling its values in the content file brings it back | Real specifications and latencies, or agreement to launch without the section |
| Built for Cambodia: Pay with KHQR, One invoice a month | Kept, each marked "Coming with paid plans" | |
| "Support in Khmer… 24/7" | "Support in Khmer and English" with no hours | Support hours and channels |
| "Data stays here: your data, backups and logs never leave Cambodia" | "Stored in Phnom Penh": the site's files are kept on servers in Phnom Penh. Not "never leaves Cambodia": pages reach visitors through Cloudflare's network, and account email goes through Amazon SES | |
| How it works heading: "From git push to live in Phnom Penh." | "From upload to live in Phnom Penh." | |
| "Trusted for the work that cannot go down" | "Built for the work that cannot go down" | |
| Open technology: OpenStack, Kubernetes, Wazuh, PostgreSQL, MariaDB, Ubuntu | What Web Hosting really runs on: OpenStack, Ubuntu, PostgreSQL, Caddy | |
| FAQ: second zone backups, KHQR, migration team, SLA credits, 24/7 Khmer support | Five true questions: where data is stored, what can be hosted today, what the Free plan includes, how payment will work, how to report abuse | |
| Closing: "Start building in Phnom Penh today… Pay with KHQR. Support in Khmer, 24/7." | "Start hosting in Phnom Penh." / "Free plan. No card needed." | |
| Footer links: API reference, Status, Changelog, Blog, Careers, Partners, SLA | Only links with a real target: Docs (`/technical/doc/`, `/user/doc/`), About IGDISCO (`https://igdisco.com`), and the legal links once the dashboard is up | |
| Footer: "All systems operational" | Left out until the status page exists (DHS-70) | |
| Language switch (ខ្មែរ / EN) | Hidden | |

A test fails the build if any product lacks a status, if a `soon` product has a price or a button, or if a link's
target is empty or `#`.

### Contact
- The design has a form. A static page has nowhere to send it, so the first release shows the contact details and one
  "Write to us" button that opens an email to the sales address. The form comes back when there is an endpoint for it
  (its own ticket).
- Phone, email and address are taken from the design (`+855 77 275 458`, `info@igdisco.com`, the Time Square 3
  address). Nara confirms them in the pull request. The promise "We reply within one working day" is left out unless
  confirmed.

### Page details
- Title, description, share image and favicon. The page is allowed in search engines.
- Semantic headings, one `h1`, labelled landmarks, visible focus, keyboard reachable menu and FAQ, colour contrast at
  AA in both modes.
- FAQ uses `<details>`, so it works without JavaScript.
- Reduced motion: the globe, the sweeps and the pulses stand still.

### Pipeline
- A GitHub Actions workflow, `.github/workflows/ci.yml`, on pull requests and on pushes to `develop` and `master`:
  lint, typecheck, tests and the build, on Node 22. No `.gitlab-ci.yml`. Every `npm run build` runs the tests first (`prebuild`), so a failing check
  also stops a Vercel deploy.
- No deploy job of our own. Vercel builds and serves the page from the repo: `master` is the production branch, pull
  requests and `develop` get preview addresses (my call). `NEXT_PUBLIC_DASHBOARD_URL` is set in the Vercel project's
  settings, for production only, on the day sign-up opens.

## Left to the builder
- The phone and tablet layout. The design exists at 1440 px only. Expect one column below about 900 px, the header
  links behind a menu button, tables turned into stacked rows, and the globe scaled down. Check at 390 px.
- How the design's inline styles become components and classes, and how the content file is shaped.
- How the globe and the other drawings are carried over (the design's SVG and CSS animation are a fine start).
- Which parts must be client components. Aim for the theme switch and the phone menu only.
- The exact wording of the five FAQ answers and of the rewritten sentences, in plain English, within the table above.

## Checks before the pull request
- `lint`, `typecheck`, `test` and `build` pass, locally and in the pipeline.
- Side-by-side look in Nara's Chrome against the design: dark and light, 1440 px and 390 px, reduced motion on, and
  JavaScript off.
- The built `out/` folder opens correctly from a plain static file server, under a web root that also holds a
  `/technical/doc/` folder.

## Changes after approval
- 30 Dec 2026, after the whole-branch review: Node 22 instead of 20 (Vercel offers 22, 24 and 26 only, and reads
  `engines` in `package.json`, not `.nvmrc`); the build runs the tests first; the docs addresses live in one content
  value; the share image shows only what is true before and after sign-up opens; the page has a canonical link.
- 30 Dec 2026, during the build: the three fonts are committed in `app/fonts/` (with their open font licences) and
  loaded with `next/font/local`, not downloaded from Google Fonts at build time. A clean build failed about 3 times
  in 10 inside the Google font loader, which would have meant failed Vercel and CI runs. Same fonts, same look.
- 30 Dec 2026, during the build: "How it works" shows the check before going online (Upload, We check it first, We
  put it online), because the scan runs before a site is live. The data center section's heading comes from the
  content file like its values, so nothing unapproved appears when the section is switched on.
- 30 Dec 2026, during the build, Nara: "I will deploy it using vercel once again like the www.igdisco.com and one
  more thing this will repo on github instead." So the repo goes on GitHub and Vercel hosts the page. The page stays
  a Next.js static export (Vercel serves `out/` as is). The rule that the build writes nothing at `technical/`,
  `user/` or `robots.txt` stays, so the docs paths can later be passed through to wherever the Docs site lives
  without touching this repo's output. "Static files beside the Docs site" under Approaches is replaced by this.
- 30 Dec 2026, while writing the plan: the claim that data never leaves Cambodia is not true as built (Cloudflare
  carries the pages, Amazon SES the email), so the hero line, the fourth hero figure and "Data stays here" were
  reworded to say where files are *stored*. The "How it works" heading no longer mentions git push. The hero headline
  "Up 24/7." is listed as kept, for Nara to confirm.

## Points for Nara
Approving this doc approves the defaults below. Say which to change.
1. The GitHub repo: named `landing`, created empty by Nara (changed from GitLab on 30 Dec 2026). And the page
   keeps the chosen design's own colours and fonts instead of Astryx and the Disco theme.
2. The data center section: real values, or launch without it (default).
3. Uptime, latency and support-hours claims: real values, or launch without them (default).
4. Web Hosting takes the first large product panel; Security Operations moves to the catalogue.
5. The paid plans' prices ($3, $9, $25) are shown, marked "Coming soon".
6. The logo files, the contact details and no reply promise.
7. The Docs site: once `cloud.igdisco.com` points at Vercel, `/technical/doc/` and `/user/doc/` stop answering
   unless they are passed through to the Docs site's server, moved to their own address, or dropped. Nara decides.
