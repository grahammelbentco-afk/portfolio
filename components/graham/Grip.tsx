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

/** The tab of the white section. Pressing it slides the section up, and pressing again goes back. */
export default function Grip() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const check = () => setOpen(window.scrollY > window.innerHeight / 2);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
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
        if (!open) return;
        e.preventDefault();
        window.scrollTo({ top: 0 });
      }}
    >
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" fill="currentColor" aria-hidden="true">
        <path d="M0 100C10 100 9 0 20 0H80C91 0 90 100 100 100Z" />
      </svg>
    </a>
  );
}
