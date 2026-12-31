"use client";

import type { ReactNode } from "react";
import type { PhotoStory } from "@/content/graham";
import StoryViewer from "./StoryViewer";
import styles from "./CaseStudies.module.css";

/** A highlight of full-card photos: Working and Life. With no photos yet, it is only the circle. */
export default function Photos({ title, stories, buttonClass, children }: { title: string; stories: PhotoStory[]; buttonClass: string; children: ReactNode }) {
  if (!stories.length) return children;

  return (
    <StoryViewer title={title} item="photo" stories={stories} seconds={5} photo buttonClass={buttonClass} button={children}>
      {(p) => (
        <div className={styles.client}>
          <h3>{p.name}</h3>
        </div>
      )}
    </StoryViewer>
  );
}
