import type { Content, Cta, Docs, Office } from "./types"

// Shown in the contact section and the footer.
const office: Office = {
  phone: "+855 77 275 458",
  email: "info@igdisco.com",
  address: [
    "28th Floor, Time Square 3, St. 317 & St. 355",
    "Village 7, Sangkat Boeung Kak, Khan Toul Kork",
    "Phnom Penh, Cambodia",
  ],
}

// Where the Docs site lives. The header and the footer both read these.
const docs: Docs = { userGuide: "/user/doc/", technical: "/technical/doc/" }

// The second button of the hero and of the closing section.
const talk: Cta = { label: "Talk to an engineer", href: "#sales" }

// The page's wording. A new claim, number or price needs Nara's word.
export const content: Content = {
  docs,
  hero: {
    headline: ["Cambodia’s cloud.", "Up 24/7."],
    body: "Host your website on servers in Phnom Penh. Start free, with no card. Apps, databases and KHQR payment are coming.",
    secondary: talk,
    facts: [
      { value: "Phnom Penh", label: "Where your site’s files are stored" },
      { value: "$0", label: "Free plan, no card needed" },
      { value: "SSL", label: "A padlock on every site, automatic" },
      { value: "Scanned", label: "Every upload checked for phishing" },
    ],
  },
  how: {
    heading: ["From upload to", "live in Phnom Penh."],
    intro: "Upload your site and we put it online: an address, an SSL padlock and a phishing check, with nothing to install.",
    steps: [
      {
        title: "Upload a zip of your site",
        body: "Drag in a zip of your HTML, CSS, JavaScript and images. Git push is coming.",
        note: "khmer-shop.zip",
      },
      {
        title: "We check it first",
        body: "Every upload is scanned for phishing before it goes live.",
        note: "Scanned, 0 findings",
      },
      {
        title: "We put it online",
        body: "Automatic SSL padlock, served from Phnom Penh.",
        note: "pnh-1 · Phnom Penh, Cambodia",
      },
    ],
    stages: ["Upload", "Scan", "Go live"],
    sampleUrl: "https://khmer-shop-k7p2x9.igdisco.com",
    result: "Live in seconds",
  },
  products: {
    heading: ["Start with Web Hosting.", "More is on the way."],
    intro: "Built on open standards, so you are never locked in.",
    items: [
      {
        id: "web-hosting",
        name: "Web Hosting",
        blurb: "Static sites and front-ends with a free address and an SSL padlock.",
        status: "live",
        featured: true,
        points: ["Free plan", "Upload a zip", "Live in seconds"],
      },
      {
        id: "cloud-servers",
        name: "Cloud Servers",
        blurb: "Linux and Windows virtual machines on NVMe storage, with snapshots, private networks and floating IPs.",
        status: "soon",
        featured: true,
        points: [],
      },
      {
        id: "security-operations",
        name: "Security Operations",
        blurb: "Web application firewall, anti-DDoS and a security team that watches your workloads with you.",
        status: "soon",
        featured: false,
        points: [],
      },
      {
        id: "kubernetes",
        name: "Kubernetes",
        blurb: "Managed clusters with autoscaling node pools. Bring your Helm charts as they are.",
        status: "soon",
        featured: false,
        points: [],
      },
      {
        id: "databases",
        name: "Databases",
        blurb: "PostgreSQL, MySQL and MariaDB with automatic failover, backups and point-in-time restore.",
        status: "soon",
        featured: false,
        points: [],
      },
      {
        id: "object-storage",
        name: "Object Storage",
        blurb: "Buckets for media, backups and logs, with an S3-compatible API.",
        status: "soon",
        featured: false,
        points: [],
      },
      {
        id: "load-balancers",
        name: "Load Balancers",
        blurb: "Spread traffic across servers with health checks and TLS termination.",
        status: "soon",
        featured: false,
        points: [],
      },
      {
        id: "backups",
        name: "Backups and DR",
        blurb: "Automatic daily backups with one-click restore.",
        status: "soon",
        featured: false,
        points: [],
      },
      {
        id: "private-vpn",
        name: "Private VPN",
        blurb: "Connect offices and staff to your private cloud network over an encrypted tunnel.",
        status: "soon",
        featured: false,
        points: [],
      },
      {
        id: "monitoring",
        name: "Monitoring and Logs",
        blurb: "Metrics, logs and alerts for every resource, sent to Telegram, email or your on-call tool.",
        status: "soon",
        featured: false,
        points: [],
      },
    ],
  },
  pricing: {
    heading: ["Start free.", "Paid plans are coming."],
    intro: "Paid plans will be paid by KHQR from any Bakong-connected bank app. Nothing is charged automatically.",
    plans: [
      {
        code: "free",
        name: "Free",
        priceUsd: 0,
        forWho: "For trying it and a personal page",
        lines: ["1 site", "500 MB storage", "10 GB traffic a month", "1 team member", "Help from our guides"],
        startable: true,
      },
      {
        code: "starter",
        name: "Starter",
        priceUsd: 3,
        forWho: "For one small business site",
        lines: ["3 sites", "2 GB storage", "30 GB traffic a month", "2 team members", "Email support, reply within 2 working days"],
        startable: false,
      },
      {
        code: "pro",
        name: "Pro",
        priceUsd: 9,
        forWho: "For developers and busy sites",
        lines: [
          "10 sites",
          "10 GB storage",
          "100 GB traffic a month",
          "5 team members",
          "Git builds and previews",
          "Email support, reply within 2 working days",
        ],
        startable: false,
      },
      {
        code: "agency",
        name: "Agency",
        priceUsd: 25,
        forWho: "For agencies running many client sites",
        lines: [
          "30 sites",
          "30 GB storage",
          "300 GB traffic a month",
          "15 team members",
          "Git builds and previews",
          "Email support, reply within 1 working day",
        ],
        startable: false,
      },
    ],
  },
  // Off until real values arrive.
  dataCenter: null,
  cambodia: {
    heading: ["A global-grade cloud that works", "the way Cambodian businesses do."],
    promises: [
      {
        title: "Pay with KHQR",
        body: "Pay each invoice by scanning a KHQR code from any Bakong-connected bank app. No card needed.",
        soon: true,
      },
      {
        title: "One invoice a month",
        body: "A clear monthly invoice in US dollars. Nothing is charged automatically: you pay when you scan.",
        soon: true,
      },
      { title: "Support in Khmer and English", body: "Write to us in the language you work in.", soon: false },
      { title: "Stored in Phnom Penh", body: "Your site’s files are kept on servers in Phnom Penh.", soon: false },
    ],
    industriesHeading: "Built for the work that cannot go down",
    industries: [
      { name: "Banks and fintech", note: "Sites and portals hosted in the country" },
      { name: "Government and education", note: "Khmer-language portals and public pages" },
      { name: "Retail and e-commerce", note: "Shop fronts that load fast for Cambodian shoppers" },
      { name: "Startups", note: "Start free and grow when you need to" },
    ],
  },
  technology: {
    heading: ["Built on open technology", "the world trusts."],
    intro: "No secret software underneath. DISCO Cloud runs on open-source tools used around the world.",
    tools: [
      { name: "OpenStack", role: "Servers, networks and storage" },
      { name: "Ubuntu", role: "Linux on every server" },
      { name: "PostgreSQL", role: "Accounts and site records" },
      { name: "Caddy", role: "Serves your site" },
    ],
  },
  faq: {
    heading: ["Questions we hear", "every week."],
    more: { text: "Can’t find yours?", link: { label: "Ask an engineer", href: "#sales" } },
    items: [
      {
        q: "Where is my site stored?",
        a: "On servers in Phnom Penh, Cambodia. Visitors reach it through Cloudflare’s network, which keeps short-lived copies close to them.",
      },
      {
        q: "What can I host today?",
        a: "Static websites: HTML, CSS, JavaScript and images, uploaded as a zip. Apps, databases and Git builds are coming.",
      },
      {
        q: "What does the Free plan include?",
        a: "1 site, 500 MB of storage and 10 GB of traffic a month, on an address like your-name-k7p2x9.igdisco.com with an SSL padlock. No card needed.",
      },
      {
        q: "How will I pay for a paid plan?",
        a: "Paid plans are not open yet. When they open, you will pay each invoice by KHQR from a Bakong-connected bank app. Nothing is charged automatically.",
      },
      {
        q: "How do I report a site that breaks the rules?",
        a: "Write to info@igdisco.com with the site’s address. We look at every report.",
      },
    ],
  },
  contact: {
    heading: ["Talk to an engineer,", "not a sales script."],
    intro: "Tell us what you’re building.",
    ...office,
    button: { label: "Write to us", href: "mailto:info@igdisco.com" },
  },
  closing: { heading: "Start hosting in Phnom Penh.", body: "Free plan. No card needed.", secondary: talk },
  footer: {
    tags: ["DevOps", "Infrastructure", "Security", "Cloud", "Operations"],
    resources: [
      { label: "User guide", href: docs.userGuide },
      { label: "Technical docs", href: docs.technical },
    ],
    company: [{ label: "About IGDISCO", href: "https://igdisco.com" }],
    legalName: "IGDISCO Co., Ltd.",
    ...office,
  },
  notFound: { heading: "Page not found", back: "Back to the home page" },
}
