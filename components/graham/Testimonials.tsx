"use client";

import type { ReactNode } from "react";
import { testimonials } from "@/content/graham";
import StoryViewer from "./StoryViewer";
import styles from "./CaseStudies.module.css";

/** The Testimonials highlight: one client video per card. */
export default function Testimonials({ buttonClass, children }: { buttonClass: string; children: ReactNode }) {
  return (
    <StoryViewer title="Testimonials" item="testimonial" stories={testimonials} buttonClass={buttonClass} button={children}>
      {(t) => (
        <div className={styles.client}>
          <h3>{t.name}</h3>
          <p>{`${t.role}, ${t.type}`}</p>
        </div>
      )}
    </StoryViewer>
  );
}
