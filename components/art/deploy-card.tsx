import styles from "./cards.module.css"

// A picture of the product: the steps and times are samples, hence the tag.
const STEPS = [
  { name: "Build", time: "9 s" },
  { name: "Scan · 0 findings", time: "3 s" },
  { name: "Go live", time: "2 s" },
]

export function DeployCard() {
  return (
    <div className={styles.card}>
      <p className={styles.example}>Example</p>
      <div className={styles.site}>
        <span className={styles.live} aria-hidden="true" />
        <span className={styles.siteName}>khmer-shop</span>
        <span className={styles.region}>pnh-1</span>
      </div>
      <ul className={styles.steps}>
        {STEPS.map((step) => (
          <li key={step.name}>
            <span className={styles.check} aria-hidden="true">
              ✓
            </span>
            <span className={styles.stepName}>{step.name}</span>
            <span className={`n ${styles.time}`}>{step.time}</span>
          </li>
        ))}
      </ul>
      <div className={styles.bar} />
      <p className={styles.total}>
        <span className={styles.totalLabel}>Live in</span> <span className={`n gb ${styles.big}`}>14 s</span>
      </p>
    </div>
  )
}
