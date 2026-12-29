"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";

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
