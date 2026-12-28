"use client";

import type { CSSProperties, ReactNode } from "react";
import { useSlider } from "./BeforeAfter";
import { cx, s } from "./styles";

/**
 * A problem card's two pictures. On phone and tablet they sit on top of each other and drag to
 * compare; on desktop the wrapper disappears (display: contents) and they stay one above the other.
 */
export default function Compare({ label, children }: { label: string; children: ReactNode }) {
  const { box, pos, setPos, drag } = useSlider();

  return (
    <div ref={box} className={s.cmp} style={{ "--p": `${pos}%` } as CSSProperties} {...drag}>
      {children}
      <span className={cx("tg l")} aria-hidden="true">Before</span>
      <span className={cx("tg r")} aria-hidden="true">After</span>
      <i className={s.cmpl} aria-hidden="true">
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
        aria-label={`Slide to compare before and after: ${label}`}
      />
    </div>
  );
}
