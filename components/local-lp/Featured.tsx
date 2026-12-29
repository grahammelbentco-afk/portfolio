import TestimonialVideo from "./TestimonialVideo";
import BeforeAfter from "./BeforeAfter";
import { Spark } from "./icons";
import { cx, s } from "./styles";

/** The desktop before/after leads; the owner's video and words support it. */
export default function Featured() {
  return (
    <section id="featured" className={cx("sec proof")}>
      <div className={s.in}>
        <div className={s.chead}>
          <div>
            <p className={s.eyebrow}><Spark />Featured client</p>
            <h2>We lead the website for <span className={s.hm}>Melbourne Entertainment Company</span></h2>
          </div>
          <p className={s.body}>We redesigned the site and its landing pages. Then we managed it and kept improving it for three years. It is now <strong>one of the top</strong> entertainment agency websites in Melbourne.</p>
        </div>
        <div className={s.crow}>
          <BeforeAfter />
          <TestimonialVideo />
          <blockquote className={cx("csay dark")}>
            <div>
              <p className={s.eyebrow}><Spark />Words from the owner</p>
              <p className={s.cq}>&ldquo;I would recommend Webleta to anybody who wants to <span className={s.ol}>level up their website game</span> and be a little bit more hands-off.&rdquo;</p>
            </div>
            <cite>
              <img src="/images/local-lp/logo-mec-480.webp" alt="Melbourne Entertainment Company" width={480} height={61} loading="lazy" decoding="async" />
              <b>Nathan Coul</b>Owner and Director
            </cite>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
