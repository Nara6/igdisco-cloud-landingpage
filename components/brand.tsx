import Image from "next/image"
import styles from "./brand.module.css"

type Props = { href: string; label: string; className?: string }

// The white logo and the name, for the dark header and footer.
export function Brand({ href, label, className = "" }: Props) {
  return (
    <a href={href} aria-label={label} className={`${styles.brand} ${className}`}>
      <Image src="/landing-assets/logo-white.png" alt="" width={44} height={39} priority />
      <span className={styles.wordmark}>
        IGDISCO <span className={styles.cloud}>Cloud</span>
      </span>
    </a>
  )
}
