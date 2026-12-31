"use client";

import { useLayoutEffect, useRef } from "react";

/** Text that shrinks until it fits on `lines` lines. The size in the stylesheet is the largest it gets. */
export default function FitLines({ as: Tag, lines = 2, min = 11, className, children }: { as: "h3" | "p"; lines?: number; min?: number; className?: string; children: string }) {
  const ref = useRef<HTMLParagraphElement & HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    let width = -1;
    const fit = () => {
      el.style.fontSize = "";
      let size = parseFloat(getComputedStyle(el).fontSize);
      // Line height follows the font size, so compare against it afresh at every step.
      while (size > min && el.offsetHeight > parseFloat(getComputedStyle(el).lineHeight) * (lines + 0.5)) {
        size -= 0.5;
        el.style.fontSize = `${size}px`;
      }
    };
    const watch = new ResizeObserver(() => {
      if (el.offsetWidth === width) return;
      width = el.offsetWidth;
      fit();
    });
    watch.observe(el);
    void document.fonts.ready.then(fit);
    return () => watch.disconnect();
  }, [lines, min, children]);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
