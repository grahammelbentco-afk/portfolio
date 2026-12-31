"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { profile } from "@/content/graham";
import EdgeBlend from "./EdgeBlend";
import styles from "./CaseStudies.module.css";

/** What every card needs, whatever is drawn inside it. */
export type Story = { name: string; type: string; /** Card colour, and whether it needs white text. */ bg: string; dark: boolean; /** A 9:16 video or photo that fills the card. A video plays with sound and moves on when it ends. */ clip?: Clip };

type Clip = {
  /** The video. Without one, the card is the photo in `poster`. */
  src?: string;
  poster: string;
  /** What the video or photo shows. */
  label: string;
  /** The picture runs to its bottom edge, so the buttons go at the top and nothing is written over it. */
  full?: boolean;
};

type Props<T extends Story> = {
  /** The highlight's name, also the heading of the viewer. */
  title: string;
  /** One card, for the arrow buttons: "Next project". */
  item: string;
  stories: T[];
  /** How long each card stays before the next one slides in. Cards with a clip follow the video instead. */
  seconds?: number;
  /** Shows the profile photo beside the handle. */
  photo?: boolean;
  /** The card's content. `hold` stops the timer and shows `front`. */
  children: (story: T, card: { on: boolean; hold: () => void }) => ReactNode;
  /** Something laid over the front card, such as a video. */
  front?: (story: T, close: () => void) => ReactNode;
};

export const Close = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
    <path d="M5 5l14 14M19 5L5 19" />
  </svg>
);

/** A highlight that opens a story viewer over the page. */
export default function StoryViewer<T extends Story>({ buttonClass, button, ...props }: Props<T> & { buttonClass: string; button: ReactNode }) {
  const box = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className={buttonClass}
        aria-haspopup="dialog"
        onClick={() => {
          setOpen(true);
          box.current?.showModal();
        }}
      >
        {button}
      </button>
      <dialog ref={box} className={styles.viewer} aria-label={props.title} onClose={() => setOpen(false)}>
        {open && <Stories {...props} close={() => box.current?.close()} />}
      </dialog>
    </>
  );
}

function Stories<T extends Story>({ title, item, stories, seconds = 10, photo, children, front, close }: Props<T> & { close: () => void }) {
  const count = stories.length;
  // Cards either side of the front one. At most two show each side; the rest wait out of sight.
  const reach = Math.floor((count - 1) / 2);
  /** Where card `k` sits when card `at` is in front: 0 is the middle. */
  const offset = (k: number, front: number) => ((k - front + count + reach) % count) - reach;

  const [{ at, from }, setPlace] = useState({ at: 0, from: 0 });
  const [paused, setPaused] = useState(false);
  const [holding, setHolding] = useState(false);
  const [muted, setMuted] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  const progress = useRef<HTMLSpanElement>(null);

  const go = (n: number) => {
    setPlace({ at: (n + count) % count, from: at });
    setPaused(false);
    setHolding(false);
  };

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (paused) return v.pause();
    v.play().catch((e: DOMException) => {
      // Some browsers only start a video by itself without sound.
      if (e.name !== "NotAllowedError" || v.muted) return;
      v.muted = true;
      setMuted(true);
      v.play().catch(() => setPaused(true));
    });
  }, [at, paused]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (holding) return;
      if (e.key === "ArrowRight") go(at + 1);
      if (e.key === "ArrowLeft") go(at - 1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  });

  const pause = (
    <button type="button" className={styles.pause} onClick={() => setPaused(!paused)} aria-label={paused ? "Play" : "Pause"}>
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d={paused ? "M7 4l13 8-13 8z" : "M6 4h4v16H6zM14 4h4v16h-4z"} />
      </svg>
    </button>
  );

  const sound = (
    <button type="button" onClick={() => setMuted(!muted)} aria-label={muted ? "Turn sound on" : "Turn sound off"}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor" />
        <path d={muted ? "M16 9.5l5 5M21 9.5l-5 5" : "M15.5 9a4.2 4.2 0 010 6M18 6.5a7.8 7.8 0 010 11"} />
      </svg>
    </button>
  );

  return (
    <div className={styles.stage} data-single={count === 1 || undefined}>
      <div className={styles.top}>
        <img src="/images/graham/webleta-logo.webp" alt="Webleta" />
        <h2>{title}</h2>
        <button type="button" onClick={close} aria-label={`Close ${title.toLowerCase()}`}>
          <Close />
        </button>
      </div>

      {stories.map((c, k) => {
        const d = offset(k, at);
        const on = d === 0;
        // A card wrapping round from one end to the other would fly across the screen.
        const jump = Math.abs(d - offset(k, from)) > 2;
        const place = {
          "--d": d,
          "--x": `${[0, 97, 162][Math.min(Math.abs(d), 2)] * Math.sign(d)}%`,
          "--s": on ? 1 : 0.58,
          "--bg": c.bg,
          "--ink": c.dark ? "#fff" : "#07223b",
          "--track": c.dark ? "rgb(255 255 255 / 0.34)" : "rgb(7 34 59 / 0.26)",
          zIndex: 3 - Math.abs(d),
          visibility: Math.abs(d) > Math.max(1, Math.min(reach, 2)) ? "hidden" : undefined,
          transition: jump ? "none" : undefined,
        } as CSSProperties;

        return (
          <article key={k} className={styles.card} data-clip={c.clip && (!c.clip.src ? "photo" : c.clip.full ? "full" : "captioned")} style={place} aria-hidden={!on}>
            {c.clip && (
              <div className={styles.clip}>
                {on && c.clip.src ? (
                  <video
                    ref={video}
                    src={c.clip.src}
                    poster={c.clip.poster}
                    muted={muted}
                    playsInline
                    aria-label={c.clip.label}
                    onClick={() => setPaused(!paused)}
                    onTimeUpdate={(e) => {
                      const { currentTime, duration } = e.currentTarget;
                      if (progress.current && duration) progress.current.style.width = `${(currentTime / duration) * 100}%`;
                    }}
                    onEnded={() => (k === count - 1 ? close() : go(k + 1))}
                  />
                ) : (
                  <img src={c.clip.poster} alt={c.clip.src ? "" : c.clip.label} />
                )}
                <EdgeBlend key={on ? "video" : "poster"} className={styles.blend} poster={c.clip.poster} />
              </div>
            )}
            <div className={styles.body}>
              <div aria-hidden="true" className={styles.bars}>
                {stories.map((_, n) => (
                  <span key={n}>
                    <span
                      ref={c.clip?.src && on && n === k ? progress : undefined}
                      data-state={n < k ? "done" : !c.clip?.src && on && n === k ? "now" : undefined}
                      style={{ animationDuration: `${seconds}s`, animationPlayState: paused || holding ? "paused" : "running" }}
                      onAnimationEnd={() => go(at + 1)}
                    />
                  </span>
                ))}
              </div>

              <div className={styles.bar}>
                {photo && !c.clip?.src && <img src={profile.avatar.src} alt="" />}
                <p>
                  {!c.clip?.src && profile.handle} <span>{`${k + 1} of ${count}`}</span>
                </p>
                {on && (
                  <>
                    {c.clip?.src && c.clip.full && sound}
                    {(!c.clip?.src || c.clip.full) && pause}
                    <button type="button" className={styles.cardClose} onClick={close} aria-label={`Close ${title.toLowerCase()}`}>
                      <Close />
                    </button>
                  </>
                )}
              </div>

              {children(c, { on, hold: () => setHolding(true) })}

              {c.clip?.src && !c.clip.full && on && (
                <div className={styles.clipButtons}>
                  {sound}
                  {pause}
                </div>
              )}
            </div>

            {on ? (
              <>
                <button type="button" className={styles.tapBack} onClick={() => go(at - 1)} aria-label={`Previous ${item}`} />
                <button type="button" className={styles.tapNext} onClick={() => go(at + 1)} aria-label={`Next ${item}`} />
                {holding && front?.(c, () => setHolding(false))}
              </>
            ) : (
              <button type="button" tabIndex={-1} className={styles.side} onClick={() => go(k)}>
                <b>{c.name}</b>
                <span>{c.type}</span>
              </button>
            )}
          </article>
        );
      })}

      <button type="button" className={styles.prev} onClick={() => go(at - 1)} aria-label={`Previous ${item}`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M15 5l-7 7 7 7" />
        </svg>
      </button>
      <button type="button" className={styles.next} onClick={() => go(at + 1)} aria-label={`Next ${item}`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
}
