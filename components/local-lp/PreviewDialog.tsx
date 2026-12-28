"use client";

import { useEffect, useRef } from "react";
import HeroWall from "./HeroWall";
import PreviewForm from "./PreviewForm";
import { getLenis } from "@/lib/smooth";
import { s } from "./styles";

/**
 * Every "Get my free preview" link (href="#preview") opens the form in a popup.
 * The links stay real links, so without JavaScript they still go to the hero form.
 */
export default function PreviewDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const open = (e: MouseEvent) => {
      if (e.button || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (!(e.target as Element).closest('a[href="#preview"]')) return;
      e.preventDefault();
      e.stopPropagation(); // or the smooth scroller still glides to the hero behind the popup
      ref.current?.showModal();
      getLenis()?.stop(); // the page stays exactly where the button was pressed
      // Touch screens: focus Close, so the keyboard doesn't jump up and shift the page.
      const first = window.matchMedia("(pointer: fine)").matches ? "input" : '[aria-label="Close"]';
      ref.current?.querySelector<HTMLElement>(first)?.focus({ preventScroll: true });
    };
    document.addEventListener("click", open);
    return () => document.removeEventListener("click", open);
  }, []);
  return (
    // Closes only with the × button (or Esc), so a stray tap outside never loses what was typed.
    <dialog
      ref={ref}
      data-lenis-prevent
      className={s.pop}
      aria-labelledby="preview-pop-title"
      onClose={() => getLenis()?.start()}
    >
      <div className={s.popin}>
        {/* The hero's tilted wall of site screenshots, framed by the left half. */}
        <div className={s.popv}>
          <HeroWall />
        </div>
        <PreviewForm id="preview-pop" />
        <button type="button" className={s.popx} aria-label="Close" onClick={() => ref.current?.close()}>
          ×
        </button>
      </div>
    </dialog>
  );
}
