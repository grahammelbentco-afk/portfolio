"use client";

import { useEffect, useRef, useState } from "react";
import { PlayPause } from "./icons";
import { PROBLEMS } from "./problemList";
import { cx, s } from "./styles";

/**
 * Four problems, each with its fix, beside one large picture (Jasper, 2026-12-29: calmer, shorter).
 * The picture fades from the problem to its fix, then moves to the next problem. It stays on one
 * problem, still looping, while the pointer or keyboard focus is on the list or picture.
 */
export default function Problems() {
  const [pick, setPick] = useState({ i: 0, run: 0 }); // run: picking the same one again replays it
  const [seen, setSeen] = useState(false);
  const [stopped, setStopped] = useState(false);
  const stage = useRef<HTMLDivElement>(null);

  // It only runs while the picture is in sight, and starts from the problem each time.
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setSeen(entry.isIntersecting),
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // The fade's own end is the clock, so pausing the animation pauses the cycle too.
  const next = () => {
    const stay = stage.current?.parentElement?.matches(":hover, :focus-within");
    setPick(({ i, run }) => ({ i: stay ? i : (i + 1) % PROBLEMS.length, run: run + 1 }));
  };

  const shown = PROBLEMS[pick.i];
  return (
    <section className={cx("sec tint")} id="problems">
      <div className={s.in}>
        <div className={s.ctr}>
          <h2>Is your website <span className={s.otl}>costing you customers?</span></h2>
        </div>
        <div className={s.pzl}>
          <ul>
            {PROBLEMS.map((p, i) => (
              <li key={p.title} data-on={i === pick.i || undefined}>
                <svg viewBox="0 0 40 40" aria-hidden="true">
                  {p.icon}
                </svg>
                <h3>
                  <button
                    type="button"
                    aria-pressed={i === pick.i}
                    onClick={() => {
                      setStopped(false);
                      setPick({ i, run: pick.run + 1 });
                    }}
                  >
                    {p.title}
                  </button>
                </h3>
                <p>{p.fix}</p>
              </li>
            ))}
          </ul>
          <div ref={stage} className={cx("stage probs")} data-reveal-box data-play={seen || undefined} data-stopped={stopped || undefined}>
            <div key={pick.run} className={s.flip} onAnimationEnd={(e) => e.animationName.includes("probfix") && next()}>
              {shown.after}
              {shown.before}
              <span className={s.state} aria-hidden="true">Before</span>
              <span className={cx("state now")} aria-hidden="true">After</span>
            </div>
            <button type="button" className={s.cliptoggle} data-playing={!stopped || undefined} onClick={() => setStopped(!stopped)}>
              <PlayPause playing={!stopped} />
              <span className="sr-only">{stopped ? "Play" : "Pause"} the examples</span>
            </button>
          </div>
        </div>
        <p className={cx("body pzend")}>We fix these four problems most often for local businesses. If any sound familiar, your site is likely turning customers away. See your new website before you pay a cent.</p>
        <p className={s.go}><a className={s.btn} href="#preview">Get my free preview</a></p>
      </div>
    </section>
  );
}
