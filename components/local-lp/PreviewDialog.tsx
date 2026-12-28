"use client";

import { useEffect, useRef, useState } from "react";
import { PlayPause } from "./icons";
import PreviewForm from "./PreviewForm";
import { s } from "./styles";

/**
 * Every "Get my free preview" link (href="#preview") opens the form in a popup.
 * The links stay real links, so without JavaScript they still go to the hero form.
 */
export default function PreviewDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const toggle = () => (video.current?.paused ? video.current.play() : video.current?.pause());
  useEffect(() => {
    const open = (e: MouseEvent) => {
      if (e.button || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (!(e.target as Element).closest('a[href="#preview"]')) return;
      e.preventDefault();
      e.stopPropagation(); // or the smooth scroller still glides to the hero behind the popup
      ref.current?.showModal();
      ref.current?.querySelector("input")?.focus();
      // Phones hide the video, and reduced motion keeps it on the poster until Play is pressed.
      const clip = video.current;
      if (clip?.offsetParent && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) clip.play().catch(() => {});
    };
    document.addEventListener("click", open);
    return () => document.removeEventListener("click", open);
  }, []);
  return (
    // A click on the dialog element itself is a click on the backdrop: the content fills the box.
    <dialog
      ref={ref}
      data-lenis-prevent
      className={s.pop}
      aria-labelledby="preview-pop-title"
      onClose={() => video.current?.pause()}
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
    >
      <div className={s.popin}>
        {/* Already on the site (the homepage's marketing clip): a phone in front of the MEC website. */}
        <div className={s.popv}>
          <video
            ref={video}
            src="/videos/hero-market-real.mp4"
            poster="/images/hero-market-real-poster.webp"
            muted
            loop
            playsInline
            preload="none"
            aria-label="A hand holding a phone in front of the Melbourne Entertainment Co website on a laptop."
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
          />
          <button type="button" className={s.cliptoggle} data-playing={playing || undefined} onClick={toggle}>
            <PlayPause playing={playing} />
            <span className="sr-only">{playing ? "Pause" : "Play"} video</span>
          </button>
        </div>
        <PreviewForm id="preview-pop" />
        <button type="button" className={s.popx} aria-label="Close" onClick={() => ref.current?.close()}>
          ×
        </button>
      </div>
    </dialog>
  );
}
