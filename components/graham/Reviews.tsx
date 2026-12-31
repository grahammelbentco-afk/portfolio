"use client";

import type { CSSProperties, ReactNode } from "react";
import { reviews } from "@/content/graham";
import StoryViewer from "./StoryViewer";
import styles from "./Reviews.module.css";

/** The Reviews highlight: one client review per card, in words only. */
export default function Reviews({ buttonClass, children }: { buttonClass: string; children: ReactNode }) {
  return (
    <StoryViewer title="Reviews" item="review" stories={reviews} seconds={12} buttonClass={buttonClass} button={children}>
      {(r) => {
        const [before, after] = r.quote.split(r.mark);
        return (
          <figure className={styles.review}>
            <svg className={styles.quoteMark} viewBox="0 0 38 30" aria-hidden="true">
              <path d="M15 1C6 4 1 11 1 20c0 6 3 9 8 9 4 0 7-3 7-7s-3-7-7-7c1-4 3-7 7-9z" fill="currentColor" />
              <path d="M35 1c-9 3-14 10-14 19 0 6 3 9 8 9 4 0 7-3 7-7s-3-7-7-7c1-4 3-7 7-9z" fill={r.dark ? "#A8F5E2" : "rgb(7 34 59 / 0.4)"} />
            </svg>
            <h3 className={styles.big} style={{ "--size": r.size } as CSSProperties}>
              {r.mark}
            </h3>
            <blockquote className={styles.quote}>
              {before}
              <strong>{r.mark}</strong>
              {after}
            </blockquote>
            <figcaption className={styles.person}>
              <span style={{ background: r.logo.bg }}>
                <img src={r.logo.src} alt={r.type} style={{ width: `${r.logo.fit}%`, height: `${r.logo.fit}%` }} />
              </span>
              <div>
                <b>{r.name}</b>
                <p>
                  {r.type === "Upwork" ? r.role : `${r.role}, ${r.type}`}
                </p>
              </div>
            </figcaption>
          </figure>
        );
      }}
    </StoryViewer>
  );
}
