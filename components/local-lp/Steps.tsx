"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Spark } from "./icons";
import { cx, s } from "./styles";

gsap.registerPlugin(ScrollTrigger);

export default function Steps() {
  const steps = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = steps.current;
    if (!list) return;

    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const items = Array.from(list.children);
      const highlight = ({ progress, isActive }: ScrollTrigger) => {
        const index = Math.floor(progress * items.length);
        items.forEach((item, i) => item.toggleAttribute("data-active", isActive && i === index));
      };
      ScrollTrigger.create({
        trigger: list,
        start: "top 90%",
        end: "bottom 30%",
        onUpdate: highlight,
        onToggle: highlight,
      });
      return () => items.forEach(item => item.removeAttribute("data-active"));
    });
    return () => motion.revert();
  }, []);

  return (
    <section className={cx("sec tint")}>
      <div className={s.in}>
        <div className={s.ctr}>
          <p className={s.eyebrow}><Spark />How it works</p>
          <h2>Free preview <span className={s.ol}>before you pay</span></h2>
        </div>
        <ol ref={steps} className={s.steps}>
          <li>
            <span className={s.n} aria-hidden="true"><b>1</b><img src="/images/card-design-720.webp" alt="" loading="lazy" decoding="async" /></span>
            <div>
              <h3>Free preview</h3>
              <p>We redesign your homepage as a working preview, in your brand.</p>
              <p className={s.pay}>You pay nothing</p>
            </div>
          </li>
          <li>
            <span className={s.n} aria-hidden="true"><b>2</b><img src="/images/cta-studio-hq-1200.webp" alt="" loading="lazy" decoding="async" /></span>
            <div>
              <h3>Plan the pages</h3>
              <p>Like it? We agree the pages, scope and price, in writing.</p>
              <p className={s.pay}>You pay nothing</p>
            </div>
          </li>
          <li>
            <span className={s.n} aria-hidden="true"><b>3</b><img src="/images/hero-design-real-poster.webp" alt="" loading="lazy" decoding="async" /></span>
            <div>
              <h3>Build and launch</h3>
              <p>We build it, move your content across and put it live.</p>
              <p className={s.pay}>You pay the agreed price</p>
            </div>
          </li>
        </ol>
        <p className={s.go}><a className={s.btn} href="#preview">Get my free preview</a></p>
      </div>
    </section>
  );
}
