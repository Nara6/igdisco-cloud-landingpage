import styles from "./section-heading.module.css"

type Props = { label: string; heading: [string, string] }

export function SectionHeading({ label, heading }: Props) {
  return (
    <div className={styles.wrap}>
      <p className="eb">{label}</p>
      <h2 className={styles.heading}>
        {heading[0]} <span className={styles.second}>{heading[1]}</span>
      </h2>
    </div>
  )
}
