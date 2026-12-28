"use client";

import { useEffect, useRef, useState } from "react";
import { PlayPause } from "./icons";
import { cx, s } from "./styles";

/** The homepage's design clip. Plays muted while on screen; stays on the poster with reduced motion. */
export default function AboutVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [stopped, setStopped] = useState<boolean | null>(null); // null: follow the motion setting

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const off = stopped ?? window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !off) video.play().catch(() => {});
      else video.pause();
    });
    io.observe(video);
    return () => io.disconnect();
  }, [stopped]);

  return (
    <div className={s.clip}>
      <video
        ref={ref}
        className={cx("photo")}
        src="/videos/hero-design-vid.mp4"
        poster="/images/hero-design-cine-poster.webp"
        muted
        loop
        playsInline
        preload="none"
        aria-label="A Webleta developer at a widescreen monitor working on a client website."
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button type="button" className={s.cliptoggle} data-playing={playing || undefined} onClick={() => setStopped(playing)}>
        <PlayPause playing={playing} />
        <span className="sr-only">{playing ? "Pause" : "Play"} video</span>
      </button>
    </div>
  );
}
