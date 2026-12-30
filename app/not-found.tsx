import Image from "next/image"
import Link from "next/link"

export default function NotFound() {
  return (
    <main
      className="dk"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 20,
        padding: 20,
        textAlign: "center",
        background: "var(--bg)",
      }}
    >
      <Image src="/landing-assets/logo-white.png" alt="IGDISCO" width={60} height={53} />
      <h1>Page not found</h1>
      <Link href="/">Back to the home page</Link>
    </main>
  )
}
