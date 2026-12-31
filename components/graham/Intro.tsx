"use client";

import { introVideo } from "@/content/graham";
import StoryViewer from "./StoryViewer";
import styles from "./Profile.module.css";

const stories = [introVideo.story];

/** The profile photo. It opens Graham's intro video, with a moving ring like an unseen story. */
export default function IntroAvatar({ src, alt }: { src: string; alt: string }) {
  return (
    <StoryViewer
      title="Intro"
      item="video"
      stories={stories}
      buttonClass={styles.avatar}
      button={
        <>
          <img src={src} alt={`${alt}. ${introVideo.button}`} />
          <span className={styles.avatarPlay}>
            <svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
              <path d="M8 5l11 7-11 7z" />
            </svg>
          </span>
        </>
      }
    >
      {() => null}
    </StoryViewer>
  );
}
