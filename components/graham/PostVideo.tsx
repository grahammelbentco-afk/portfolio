"use client";

import { useRef } from "react";
import { getLenis } from "@/lib/smooth";
import styles from "./Portfolio.module.css";

/**
 * A video post in the Instagram grid. The tile is small, so pressing it opens the clip in a
 * larger player. The file only downloads then. Captions are part of the picture.
 */
export default function PostVideo({ src, label, length, children }: { src: string; label: string; length: string; children: React.ReactNode }) {
  const box = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  const open = () => {
    box.current?.showModal();
    getLenis()?.stop();
    video.current?.play().catch(() => {});
  };
  const closed = () => {
    video.current?.pause();
    getLenis()?.start();
  };

  return (
    <>
      <button type="button" className={styles.play} onClick={open} aria-label={`Play the video, ${length}: ${label}`}>
        {children}
        <span aria-hidden="true">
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
          if (e.target === e.currentTarget) box.current?.close();
        }}
        data-lenis-prevent
      >
        <video ref={video} src={src} preload="none" controls controlsList="nodownload" playsInline aria-label={`${label}, with captions`} />
        <button type="button" onClick={() => box.current?.close()} aria-label="Close video">
          ×
        </button>
      </dialog>
    </>
  );
}
