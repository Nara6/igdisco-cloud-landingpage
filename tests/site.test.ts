import { siteLinks } from "@/lib/site"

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
test.each(["hosting.igdisco.com", "http://hosting.igdisco.com", "https://hosting.igdisco.com/app", "https://", "javascript:alert(1)",
  "https://hosting", "https://.", "https://-", "https://hosting .igdisco.com", "https://hosting.igdisco.com//"])(
  "%s is refused", (raw) => expect(() => siteLinks(raw)).toThrow(/NEXT_PUBLIC_DASHBOARD_URL/))
