import type { Content } from "@/content/types"
import styles from "./open-technology.module.css"
import { SectionHeading } from "./section-heading"

type Props = { content: Content["technology"] }

export function OpenTechnology({ content }: Props) {
  return (
    <section id="technology" aria-label="Open technology" className="sec">
      <div className={`sec-in ${styles.body}`}>
        <div className={styles.head}>
          <SectionHeading label="Open technology" heading={content.heading} />
          <p>{content.intro}</p>
        </div>
        <ul className={styles.tools}>
          {content.tools.map(({ name, role }) => (
            <li key={name}>
              <h3>{name}</h3>
              <p>{role}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
