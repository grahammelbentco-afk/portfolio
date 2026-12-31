"use client";

import type { ReactNode } from "react";
import { caseStudies, introVideo, type CaseStudy } from "@/content/graham";
import FitLines from "./FitLines";
import StoryViewer, { Close, type Story } from "./StoryViewer";
import styles from "./CaseStudies.module.css";

/** The intro video comes first: it is about the work that can't be shown here. */
const stories: (Story | CaseStudy)[] = [introVideo.story, ...caseStudies];

/** The Case studies highlight. */
export default function CaseStudies({ buttonClass, children }: { buttonClass: string; children: ReactNode }) {
  return (
    <StoryViewer
      title="Case studies"
      item="project"
      stories={stories}
      seconds={6}
      photo
      buttonClass={buttonClass}
      button={children}
      front={(c, close) =>
        "video" in c &&
        c.video && (
          <div className={styles.player}>
            <video src={c.video.src} autoPlay controls controlsList="nodownload" playsInline aria-label={`${c.name} website, with captions`} onEnded={close} />
            <button type="button" onClick={close} aria-label="Close video">
              <Close />
            </button>
          </div>
        )
      }
    >
      {(c, { on, hold }) => "shots" in c && (
        <>
          <p className={styles.type}>{c.type}</p>
          <FitLines as="h3" className={styles.name}>
            {c.name}
          </FitLines>
          <FitLines as="p" className={styles.line}>
            {c.line}
          </FitLines>
          {c.stats && (
            <dl className={styles.stats}>
              {c.stats.map((s) => (
                <div key={s.label}>
                  <dt>{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
          )}

          <div className={styles.shots}>
            {c.shots.map((shot) => (
              <figure key={shot.alt} className={shot.phone ? styles.phone : styles.window}>
                {!shot.phone && (
                  <figcaption>
                    <i />
                    <i />
                    <i />
                    <span>{shot.title}</span>
                  </figcaption>
                )}
                <div>
                  <img src={shot.src} alt={shot.alt} style={{ transform: `translateY(-${shot.from ?? 0}%)` }} />
                </div>
              </figure>
            ))}
            {on && c.video && (
              <button type="button" className={styles.watch} onClick={hold} aria-label={`Play the ${c.name} video, ${c.video.time}`}>
                <span>
                  <svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
                    <path d="M8 5l11 7-11 7z" />
                  </svg>
                </span>
                <b>Watch video {c.video.time}</b>
              </button>
            )}
          </div>
        </>
      )}
    </StoryViewer>
  );
}
