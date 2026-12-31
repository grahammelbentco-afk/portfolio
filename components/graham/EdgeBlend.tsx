"use client";

import { useEffect, useRef } from "react";

/**
 * Carries the top edge of the video beside it up to the top of a tall phone screen,
 * so the picture doesn't look cut off. It has no height, and draws nothing, on 9:16 cards.
 */
export default function EdgeBlend({ className, poster }: { className: string; poster: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = canvas.current;
    const media = c?.parentElement?.querySelector("video");
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;

    // Shown until the video's first frame is ready.
    const still = new Image();
    still.src = poster;

    let frame = 0;
    const draw = () => {
      const video = media && media.readyState > 1 ? media : null;
      const source = video ?? still;
      const width = video ? video.videoWidth : still.naturalWidth;
      const height = video ? video.videoHeight : still.naturalHeight;
      // The top 2% of the picture, squashed to one soft row that CSS stretches upwards.
      if (c.clientHeight && width) ctx.drawImage(source, 0, 0, width, height * 0.02, 0, 0, c.width, 1);
      frame = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(frame);
  }, [poster]);

  return <canvas ref={canvas} className={className} width={24} height={1} aria-hidden="true" />;
}
