"use client";

import { useRef } from "react";
import { getLenis } from "@/lib/smooth";
import styles from "./WorkVideo.module.css";

export type ProjectVideo = { src: string; label: string; length: string };

/** Phones, held either way. Keep in step with the media query in WorkVideo.module.css. */
const PHONE = "(max-width: 639px), (max-height: 500px) and (pointer: coarse)";

/**
 * A project preview that plays a clip, in the Work grid of the homepage and /graham. Pressing it
 * opens the clip in a popup; the file only downloads then. Phones use the system's full-screen
 * player, and leaving that closes the popup too. Where a phone refuses full screen, the popup
 * itself fills the screen.
 */
export default function WorkVideo({ src, label, length, children }: ProjectVideo & { children: React.ReactNode }) {
  const box = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const listeners = useRef<AbortController>(null);

  const open = () => {
    const v = video.current;
    if (!v) return;
    const phone = window.matchMedia(PHONE).matches;
    box.current?.showModal();
    getLenis()?.stop();
    // iPhones have no requestFullscreen; they go full screen by themselves when not told to play inline.
    v.playsInline = !phone;
    if (phone) {
      const { signal } = (listeners.current = new AbortController());
      v.addEventListener("webkitendfullscreen", close, { signal });
      v.addEventListener("fullscreenchange", () => !document.fullscreenElement && close(), { signal });
      v.requestFullscreen?.().catch(() => {});
    }
    v.play().catch(() => {});
  };
  const close = () => box.current?.close();
  const closed = () => {
    listeners.current?.abort();
    video.current?.pause();
    getLenis()?.start();
  };

  return (
    <>
      <button type="button" className={styles.play} onClick={open} aria-haspopup="dialog" aria-label={`Play the video, ${length}: ${label}`}>
        {children}
        <span className={styles.icon} aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path d="M8.5 5.6v12.8c0 .8.9 1.3 1.6.8l9.3-6.4a1 1 0 0 0 0-1.6L10.1 4.8c-.7-.5-1.6 0-1.6.8z" />
          </svg>
        </span>
      </button>
      <dialog
        ref={box}
        className={styles.player}
        aria-label={label}
        onClose={closed}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        data-lenis-prevent
      >
        <video
          ref={video}
          src={src}
          preload="none"
          controls
          controlsList="nodownload"
          playsInline
          aria-label={label}
        />
        <button type="button" className={styles.close} onClick={close} aria-label="Close video">
          ×
        </button>
      </dialog>
    </>
  );
}
