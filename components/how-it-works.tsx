import type { Content } from "@/content/types"
import styles from "./how-it-works.module.css"
import { SectionHeading } from "./section-heading"

type Props = { content: Content["how"] }

// The sign in front of each step's note, in step order: sent up, passed, placed.
const MARKS = ["↑", "✓", "→"]

export function HowItWorks({ content }: Props) {
  return (
    <section id="how" aria-label="How it works" className="sec">
      <div className={`sec-in ${styles.body}`}>
        <div className={styles.head}>
          <div className={styles.heading}>
            <SectionHeading label="How it works" heading={content.heading} />
          </div>
          <p className={styles.intro}>{content.intro}</p>
        </div>
        <div className={styles.track}>
          <div className={styles.line} aria-hidden="true" />
          <div className={styles.light} aria-hidden="true">
            <div className="sweep" />
          </div>
          <ol className={styles.steps}>
            {content.steps.map((step, i) => (
              <li key={step.title} className={styles.step}>
                <span className={styles.node} aria-hidden="true" />
                <span className={`n ${styles.number}`} aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
                <span className={styles.note}>
                  <span className={MARKS[i] === "✓" ? styles.tick : styles.mark} aria-hidden="true">
                    {MARKS[i]}
                  </span>{" "}
                  {step.note}
                </span>
              </li>
            ))}
          </ol>
        </div>
        <div className={styles.foot}>
          <div className={styles.run}>
            <ul className={styles.stages}>
              {content.stages.map((stage) => (
                <li key={stage}>
                  <span className={styles.tick} aria-hidden="true">
                    ✓
                  </span>{" "}
                  {stage}
                </li>
              ))}
            </ul>
            <span className={styles.url}>{content.sampleUrl}</span>
          </div>
          <p className={styles.result}>{content.result}</p>
        </div>
      </div>
    </section>
  )
}
