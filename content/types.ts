export type Status = "live" | "soon"
export type Cta = { label: string; href: string }
export type Fact = { value: string; label: string }
export type Step = { title: string; body: string; note: string }
export type Product = { id: string; name: string; blurb: string; status: Status; featured: boolean; points: string[] }
export type Plan = { code: "free" | "starter" | "pro" | "agency"; name: string; priceUsd: number; forWho: string; lines: string[]; startable: boolean }
export type Spec = { label: string; value: string }
export type Latency = { city: string; ms: number; bearingDeg: number }
export type DataCenter = { heading: [string, string]; intro: string; specs: Spec[]; latencies: Latency[] }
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
