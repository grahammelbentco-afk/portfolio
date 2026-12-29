import { hooks } from "@/content/homepage";
import styles from "./StatsRail.module.css";

// The spark from Logo Kit V2, used alone as a list marker (V1.6 p.16, "spark marker").
const SPARK = "M194.14 64.05L124.73 219.94A92 92 0 0 0 194.14 64.05Z";

/** The band at the foot of the hero: three hooks. */
export default function StatsRail() {
  return (
    <div className={styles.rail}>
      <div className={`container ${styles.inner}`}>
        <ul className={styles.stats} aria-label="Why Webleta">
          {hooks.map((hook) => (
            <li key={hook.title} className={styles.stat} data-intro="fade">
              <p className={styles.hookHead}>
                <svg
                  className={styles.spark}
                  data-lead={hook.lead ? "true" : undefined}
                  viewBox="124 63 97 158"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path d={SPARK} />
                </svg>
                <span className={`${styles.value} text-gradient`} data-stat-value>
                  {hook.title}
                </span>
              </p>
              <span className={styles.label}>{hook.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
