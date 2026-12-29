"use client";

import type { CSSProperties } from "react";
import { useSlider } from "../useSlider";
import { cx, s } from "./styles";

/**
 * Drag to compare MEC's old homepage (web.archive.org, October 2023) with today's.
 * Dragging works from anywhere on the picture with a finger, pen or mouse; swiping up or down
 * still scrolls the page (touch-action: pan-y). The range input is there for the keyboard and
 * screen readers only, because phones don't drag a native range from its track.
 */
export default function BeforeAfter() {
  const { box, pos, setPos, drag } = useSlider();

  return (
    <div
      ref={box}
      className={s.ba}
      style={{ "--p": `${pos}%` } as CSSProperties}
      {...drag}
    >
      <img
        src="/images/local-lp/mec-desktop-after.webp"
        srcSet="/images/local-lp/mec-desktop-after-840.webp 840w, /images/local-lp/mec-desktop-after.webp 1680w"
        sizes="(min-width: 900px) 700px, 100vw"
        alt="The Melbourne Entertainment Company homepage today: a saxophonist playing to wedding guests on the dance floor."
        loading="lazy"
        decoding="async"
        draggable={false}
      />
      <div className={s.was}>
        <img
          src="/images/local-lp/mec-desktop-before.webp"
          srcSet="/images/local-lp/mec-desktop-before-840.webp 840w, /images/local-lp/mec-desktop-before.webp 1680w"
          sizes="(min-width: 900px) 700px, 100vw"
          alt="The old Melbourne Entertainment Company homepage, archived in October 2023."
          loading="lazy"
          decoding="async"
          draggable={false}
        />
      </div>
      <span className={cx("tg l")}>Before</span>
      <span className={cx("tg r")}>After</span>
      <i className={s.ln} aria-hidden="true">
        <svg viewBox="0 0 16 16">
          <path d="M5.5 4L1.5 8l4 4M10.5 4l4 4-4 4" />
        </svg>
      </i>
      <input
        type="range"
        min={0}
        max={100}
        value={Math.round(pos)}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Slide to compare before and after"
      />
    </div>
  );
}
