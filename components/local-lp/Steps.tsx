import { Spark } from "./icons";
import { cx, s } from "./styles";

export default function Steps() {
  return (
    <section className={cx("sec tint")}>
      <div className={s.in}>
        <div className={s.ctr}>
          <p className={s.eyebrow}><Spark />How it works</p>
          <h2>Free preview <span className={s.ol}>before you pay</span></h2>
        </div>
        <ol className={s.steps}>
          <li>
            <span className={s.n} aria-hidden="true">1</span>
            <div>
              <h3>Free preview</h3>
              <p>We redesign your homepage as a working preview, in your brand.</p>
              <p className={s.pay}>You pay nothing</p>
            </div>
          </li>
          <li>
            <span className={s.n} aria-hidden="true">2</span>
            <div>
              <h3>Plan the pages</h3>
              <p>Like it? We agree the pages, scope and price, in writing.</p>
              <p className={s.pay}>You pay nothing</p>
            </div>
          </li>
          <li>
            <span className={s.n} aria-hidden="true">3</span>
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
