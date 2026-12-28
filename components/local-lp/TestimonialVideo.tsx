"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { cx, s } from "./styles";

const LENGTH = 158; // seconds, 2:38

/**
 * Nathan's testimonial. One button plays and pauses, and a slim line at the bottom skips.
 * The browser's own controls stay off so no second icon appears on hover (Jasper, 2026-12-27).
 * Captions are part of the picture. The file only downloads when someone presses play.
 */
export default function TestimonialVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(-1); // -1 until it has started

  // One nudge the first time the play button is in sight. The delay (in the CSS) lets the
  // before/after sweep beside it finish first.
  const button = useRef<HTMLButtonElement>(null);
  const [nudge, setNudge] = useState(false);
  useEffect(() => {
    const icon = button.current?.firstElementChild;
    if (!icon) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNudge(true);
        io.disconnect();
      },
      { threshold: 1 },
    );
    io.observe(icon);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => setPlaying(false));
    else v.pause();
  };

  return (
    <div className={s.mecw}>
      <video
        ref={video}
        className={s.mecp}
        aria-label="Video, 2 minutes 38 seconds, with captions: Nathan Coul talks about working with Webleta"
        src="/videos/nathan-coul-testimonial.mp4"
        poster="/images/local-lp/nathan-poster.webp"
        preload="none"
        playsInline
        disablePictureInPicture
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onTimeUpdate={(e) => setTime(Math.floor(e.currentTarget.currentTime))}
      />
      <button
        ref={button}
        type="button"
        className={cx(playing ? "pbtn on" : "pbtn")}
        data-nudge={nudge || undefined}
        onClick={toggle}
        aria-label={playing ? "Pause the video" : "Play Nathan's video, 2 minutes 38 seconds"}
      >
        <span aria-hidden="true">
          <svg className={s.ic1} viewBox="0 0 24 24">
            <path d="M8.5 5.6v12.8c0 .8.9 1.3 1.6.8l9.3-6.4a1 1 0 0 0 0-1.6L10.1 4.8c-.7-.5-1.6 0-1.6.8z" fill="#fff" />
          </svg>
          <svg className={s.ic2} viewBox="0 0 24 24">
            <path d="M7 5h3.4v14H7zM13.6 5H17v14h-3.4z" fill="#fff" />
          </svg>
        </span>
      </button>
      {time >= 0 && (
        <input
          type="range"
          className={s.pseek}
          min={0}
          max={LENGTH}
          step={1}
          value={time}
          onChange={(e) => {
            const t = Number(e.target.value);
            if (video.current) video.current.currentTime = t;
            setTime(t);
          }}
          style={{ "--t": `${(time / LENGTH) * 100}%` } as CSSProperties}
          aria-label="Move through the video"
        />
      )}
    </div>
  );
}
