import { s } from "./styles";

/** Icons used on the landing page. Spark is the brand's; the rest are simple line icons. */

export const Spark = ({ className = s.spark }: { className?: string }) => (
  <svg className={className} viewBox="134 34 102 164" aria-hidden="true">
    <path d="M194.14 64.05L124.73 219.94A92 92 0 0 0 194.14 64.05Z" transform="translate(12 -26)" />
  </svg>
);

const line = { viewBox: "0 0 24 24", "aria-hidden": true, fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const Tick = () => (
  <svg {...line} strokeWidth="1.7">
    <circle cx="12" cy="12" r="9.5" />
    <path d="M7.5 12.3l3 3 6-6.3" />
  </svg>
);

export const Clock = () => (
  <svg {...line} strokeWidth="1.7">
    <circle cx="12" cy="12" r="9.5" />
    <path d="M12 7v5l3.5 2" />
  </svg>
);

export const Shield = () => (
  <svg {...line} strokeWidth="1.6" style={{ flex: "none", width: 18, height: 18, color: "#07223B" }}>
    <path d="M12 3l7.5 3v5.5c0 4.6-3.2 8-7.5 9.5-4.3-1.5-7.5-4.9-7.5-9.5V6z" />
    <path d="M8.5 12l2.5 2.5 4.5-5" />
  </svg>
);

export const Down = () => (
  <svg viewBox="0 0 24 24">
    <path d="M12 5v14M6 13l6 6 6-6" />
  </svg>
);

export const Phone = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">
    <path d="M5.2 2.5l1.6 3-1.3 1.2a8 8 0 003.8 3.8l1.2-1.3 3 1.6-.6 2.3a1.4 1.4 0 01-1.5 1A11.5 11.5 0 012 4.6a1.4 1.4 0 011-1.5z" />
  </svg>
);

/** Hero outcomes: a click for conversions, a rising line for sales, a globe for digital presence. */
export const Click = () => (
  <svg className={s.oic} {...line} strokeWidth="2">
    <path d="M9 9l11 4.2-4.8 1.9-1.9 4.8L9 9zM9 2.5v3M2.5 9h3M4.4 4.4l2.1 2.1M13.6 4.4l-2.1 2.1M4.4 13.6l2.1-2.1" />
  </svg>
);
export const Rise = () => (
  <svg className={s.oic} {...line} strokeWidth="2">
    <path d="M3 17l6-6 4 4 8-8M15 7h6v6" />
  </svg>
);
export const Globe = () => (
  <svg className={s.oic} {...line} strokeWidth="2">
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />
  </svg>
);

/** Play or pause, for the small toggle on the looping clips. */
export const PlayPause = ({ playing }: { playing: boolean }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
    <path d={playing ? "M7 5h3.4v14H7zM13.6 5H17v14h-3.4z" : "M8.5 5.6v12.8c0 .8.9 1.3 1.6.8l9.3-6.4a1 1 0 0 0 0-1.6L10.1 4.8c-.7-.5-1.6 0-1.6.8z"} />
  </svg>
);
