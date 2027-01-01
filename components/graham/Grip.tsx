"use client";

import { useEffect, useState } from "react";
import styles from "./Profile.module.css";

/**
 * How much of the window sits behind the Windows taskbar. A window that is stretched instead of
 * maximized can run past the usable screen, which would hide the tab. Zero in full screen
 * (F11), where the taskbar is gone. Maximized windows overhang by a few pixels, so those don't count.
 */
function coveredByTaskbar() {
  if (!/Windows/.test(navigator.userAgent)) return 0;
  const fullScreen = window.outerHeight - window.innerHeight < 40;
  const top = (window.screen as Screen & { availTop?: number }).availTop ?? 0;
  const over = window.screenY + window.outerHeight - (top + window.screen.availHeight);
  return fullScreen || over <= 16 ? 0 : Math.min(Math.round(over), 160);
}

/** How far the page scrolls: exactly the height of the white section. */
const range = () => document.documentElement.scrollHeight - window.innerHeight;

function slide(open: boolean) {
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: open ? range() : 0, behavior: still ? "instant" : "smooth" });
}

/** Leave scrolling alone when a story is open, the page is zoomed in, or the section is taller than the screen. */
const native = () => !!document.querySelector("dialog[open]") || (window.visualViewport?.scale ?? 1) > 1.01 || range() > window.innerHeight;

/**
 * The tab of the white section. One scroll, swipe or key press shows the whole section and one
 * hides it, so it never rests halfway. Pressing the tab does the same.
 */
export default function Grip() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let touch: { x: number; y: number } | null = null;
    let timer = 0;

    const settle = () => {
      if (touch || native()) return;
      const y = window.scrollY;
      if (y > 1 && y < range() - 1) slide(y > range() / 2);
    };
    const check = () => {
      setOpen(window.scrollY > range() / 2);
      // Dragging the scrollbar can stop anywhere, so finish the move.
      window.clearTimeout(timer);
      timer = window.setTimeout(settle, 160);
    };
    const wheel = (e: WheelEvent) => {
      if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY) || native()) return;
      e.preventDefault();
      if (Math.abs(e.deltaY) >= 4) slide(e.deltaY > 0);
    };
    const touchStart = (e: TouchEvent) => {
      touch = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
    };
    const touchMove = (e: TouchEvent) => {
      if (!touch || e.touches.length > 1 || native()) return;
      const up = touch.y - e.touches[0].clientY;
      if (Math.abs(up) < Math.abs(touch.x - e.touches[0].clientX)) return;
      // Pulling down at the top still refreshes the page.
      if (up < 0 && window.scrollY <= 0) return;
      if (e.cancelable) e.preventDefault();
      if (Math.abs(up) > 14) slide(up > 0);
    };
    const touchEnd = () => {
      touch = null;
      check();
    };
    const key = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || native()) return;
      const space = e.key === " " && !(e.target as Element).closest("a, button");
      const down = ["ArrowDown", "PageDown", "End"].includes(e.key) || (space && !e.shiftKey);
      const up = ["ArrowUp", "PageUp", "Home"].includes(e.key) || (space && e.shiftKey);
      if (!down && !up) return;
      e.preventDefault();
      slide(down);
    };
    // Tabbing to a link brings its half of the page into view.
    const focus = (e: FocusEvent) => {
      const el = e.target as Element;
      if (native() || !el.matches(":focus-visible") || el.matches('[href="#about"], main')) return;
      if (el.closest("main")) slide(!!el.closest("#about"));
    };

    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    window.addEventListener("wheel", wheel, { passive: false });
    window.addEventListener("touchstart", touchStart, { passive: true });
    window.addEventListener("touchmove", touchMove, { passive: false });
    window.addEventListener("touchend", touchEnd);
    window.addEventListener("touchcancel", touchEnd);
    window.addEventListener("keydown", key);
    document.addEventListener("focusin", focus);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
      window.removeEventListener("wheel", wheel);
      window.removeEventListener("touchstart", touchStart);
      window.removeEventListener("touchmove", touchMove);
      window.removeEventListener("touchend", touchEnd);
      window.removeEventListener("touchcancel", touchEnd);
      window.removeEventListener("keydown", key);
      document.removeEventListener("focusin", focus);
    };
  }, []);

  useEffect(() => {
    const fit = () => document.getElementById("main")?.style.setProperty("--covered", `${coveredByTaskbar()}px`);
    fit();
    // Moving a window sends no event, so measure again when people come back to the page.
    window.addEventListener("resize", fit);
    window.addEventListener("focus", fit);
    document.addEventListener("pointerenter", fit);
    return () => {
      window.removeEventListener("resize", fit);
      window.removeEventListener("focus", fit);
      document.removeEventListener("pointerenter", fit);
    };
  }, []);

  return (
    <a
      className={styles.grip}
      href="#about"
      data-open={open}
      aria-label={open ? "Back to the top" : "Show more about Graham"}
      onClick={(e) => {
        e.preventDefault();
        slide(!open);
      }}
    >
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" fill="currentColor" aria-hidden="true">
        <path d="M0 100C10 100 9 0 20 0H80C91 0 90 100 100 100Z" />
      </svg>
    </a>
  );
}
