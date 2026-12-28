"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { cx, s } from "./styles";

/** Drag, tap or pen on the picture moves the divider; up and down swipes still scroll. */
export function useSlider() {
  const [pos, set] = useState(50);
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef(0);
  const touched = useRef(false);
  const start = useRef<{ x: number; moved: boolean } | null>(null);

  // Any touch or key from the visitor ends the sweep for good.
  const stop = () => {
    touched.current = true;
    cancelAnimationFrame(frame.current);
  };
  const setPos = (v: number) => {
    stop();
    set(v);
  };

  // The first time it scrolls into view, the divider sweeps to "before", across to "after" and settles.
  useEffect(() => {
    const el = box.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const path = [50, 88, 12, 50];
    const leg = 800;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        if (touched.current) return;
        let began = 0;
        const step = (now: number) => {
          began ||= now;
          const t = Math.min((now - began) / leg, path.length - 1);
          const i = Math.min(Math.floor(t), path.length - 2);
          const k = t - i;
          const eased = k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2;
          set(path[i] + (path[i + 1] - path[i]) * eased);
          if (t < path.length - 1) frame.current = requestAnimationFrame(step);
        };
        frame.current = requestAnimationFrame(step);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, []);

  const follow = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    setPos(Math.min(100, Math.max(0, ((e.clientX - box.left) / box.width) * 100)));
  };

  const drag = {
    onPointerDown: (e: PointerEvent<HTMLDivElement>) => {
      if (e.button !== 0 || !e.isPrimary || !e.currentTarget.offsetWidth) return; // no box: slider is off (desktop cards)
      stop();
      start.current = { x: e.clientX, moved: false };
      e.currentTarget.setPointerCapture(e.pointerId);
      if (e.pointerType === "mouse") follow(e);
    },
    onPointerMove: (e: PointerEvent<HTMLDivElement>) => {
      if (!start.current || !e.isPrimary) return;
      // A few pixels of slack, so starting a scroll doesn't nudge the divider.
      if (Math.abs(e.clientX - start.current.x) > 4) start.current.moved = true;
      if (start.current.moved) follow(e);
    },
    onPointerUp: (e: PointerEvent<HTMLDivElement>) => {
      if (start.current && !start.current.moved) follow(e); // a plain tap still jumps there
      start.current = null;
    },
    onPointerCancel: () => {
      start.current = null;
    },
  };
  return { box, pos, setPos, drag };
}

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
