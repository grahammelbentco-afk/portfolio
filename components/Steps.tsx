"use client";

import Eyebrow from "./Eyebrow";
import { steps } from "@/content/homepage";
import RequestForm from "./RequestForm";
import { useSlider } from "./useSlider";
import styles from "./Steps.module.css";

/**
 * Steps (Revision 56): the free preview offer, built to convert. One Seafoam panel:
 *   [ heading                             intro               ]
 *   [ before/after compare              | three-step request  ]
 *   [ 1 Free preview → 2 Plan the pages → 3 Build and launch  ]
 * The request asks one thing at a time: website, goal, then where to send it. It's the
 * shared RequestForm (also used by Contact).
 * The compare shows a real client, Melbourne Entertainment Company: the same before and after
 * as the Victoria landing page (Graham, 2026-12-29).
 */

export default function Steps() {
  const { box, pos, setPos, drag } = useSlider();
  const c = steps.compare;
  const f = steps.form;

  return (
    <section id="steps" className={styles.section} data-ground="light" data-steps aria-labelledby="steps-title">
      <div className="container">
        <div className={styles.panel}>
          <div className={styles.head}>
            <Eyebrow>{steps.eyebrow}</Eyebrow>
            <h2 id="steps-title" className={styles.title}>
              {steps.title.solid} <span className="outline-type">{steps.title.outline}</span>
            </h2>
            <p className={styles.intro}>{steps.intro}</p>
          </div>

          <div className={styles.body}>
            <figure className={styles.compare} style={{ "--split": `${pos}%` } as React.CSSProperties}>
              <div className={styles.chrome} aria-hidden="true">
                <span className={styles.dots}>
                  <i />
                  <i />
                  <i />
                </span>
                <span className={styles.url}>
                  {c.client}
                </span>
              </div>

              <div ref={box} className={styles.stage} {...drag}>
                <img
                  className={styles.shot}
                  src={`${c.after.base}.webp`}
                  srcSet={`${c.after.base}-840.webp 840w, ${c.after.base}.webp 1680w`}
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  width={1680}
                  height={1050}
                  alt={c.after.alt}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                />
                <img
                  className={`${styles.shot} ${styles.before}`}
                  src={`${c.before.base}.webp`}
                  srcSet={`${c.before.base}-840.webp 840w, ${c.before.base}.webp 1680w`}
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  width={1680}
                  height={1050}
                  alt={c.before.alt}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                />
                <span className={styles.handle} aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M9 7l-5 5 5 5M15 7l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>

              <input
                className={styles.range}
                type="range"
                min={0}
                max={100}
                value={Math.round(pos)}
                onChange={(e) => setPos(Number(e.target.value))}
                aria-label={c.label}
                aria-valuetext={`${Math.round(pos)}% before, ${100 - Math.round(pos)}% after`}
                data-steps-range
              />
              <figcaption className={styles.caption}>
                <span className={styles.tagBefore} aria-hidden="true">
                  {c.before.label}
                </span>
                <span className={styles.hint}>{c.hint}</span>
                <span className={styles.tagAfter} aria-hidden="true">
                  {c.after.label}
                </span>
              </figcaption>
            </figure>

            <RequestForm copy={f} hook="steps" />
          </div>

          <ol className={styles.steps} data-steps-list>
            {steps.items.map((s, i) => (
              <li key={s.title} className={styles.step}>
                <span className={styles.num} aria-hidden="true">
                  {i + 1}
                </span>
                {i < steps.items.length - 1 && (
                  <svg className={styles.next} viewBox="0 0 32 16" aria-hidden="true">
                    <path d="M1 8h28M23 2l6 6-6 6" />
                  </svg>
                )}
                <div className={styles.stepCopy}>
                  <h3 className={styles.stepTitle}>{s.title}</h3>
                  <p className={styles.stepText}>{s.text}</p>
                  <p className={styles.pay} data-paid={i === steps.items.length - 1 || undefined}>
                    <span className="sr-only">You pay: </span>
                    {s.pay}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
