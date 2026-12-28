import HeroGradient from "../HeroGradient";
import { Spark } from "./icons";
import { cx, s } from "./styles";

export default function Work() {
  return (
    <section className={cx("sec dark")} id="work" data-reveal-ok="">
      <div className={s.workbg}>
        <HeroGradient />
      </div>
      <div className={s.in}>
        <div className={s.ctr}>
          <p className={s.eyebrow}><Spark />Our recent work for local businesses</p>
          <h2>How we help you <span className={s.ol}>grow</span></h2>
        </div>
        <div className={s.jobs}>
          <article className={s.job}>
            <div className={s.shot}>
              <img src="/images/work/wazzas-1000.webp" alt="Wazzas Pool: two homepage layouts with photos of finished concrete pools" loading="lazy" decoding="async" />
            </div>
            <h3>Wazzas Pool</h3>
            <p className={s.sector}>Pool builder, Gold Coast, QLD</p>
            <p className={s.out}>Design for more quote requests</p>
          </article>
          <article className={s.job}>
            <div className={s.shot}>
              <img src="/images/work/groundcontrol-1000.webp" alt="Ground Control Systems: night photos of bike racks with orange highlights" loading="lazy" decoding="async" />
            </div>
            <h3>Ground Control Systems</h3>
            <p className={s.sector}>Bike parking, online store</p>
            <p className={s.out}>Online store for more sales</p>
          </article>
          <article className={s.job}>
            <div className={s.shot}>
              <img src="/images/work/fort-1000.webp" alt="The Fort: air conditioning repair, cleaning and installation pages in light blue" loading="lazy" decoding="async" />
            </div>
            <h3>The Fort</h3>
            <p className={s.sector}>Air conditioning services</p>
            <p className={s.out}>Layout that invites more calls</p>
          </article>
          <article className={s.job}>
            <div className={s.shot}>
              <img src="/images/work/belly-1000.webp" alt="Belly: burgers, fries and a product grid with red order buttons" loading="lazy" decoding="async" />
            </div>
            <h3>Belly</h3>
            <p className={s.sector}>Restaurant and online ordering</p>
            <p className={s.out}>Ordering flow for more sales</p>
          </article>
          <article className={s.job}>
            <div className={s.shot}>
              <img src="/images/work/legal-1000.webp" alt="411 Legal Services: navy and white pages with lawyer portraits and practice areas" loading="lazy" decoding="async" />
            </div>
            <h3>411 Legal Services</h3>
            <p className={s.sector}>Law firm</p>
            <p className={s.out}>A look that gets taken seriously</p>
          </article>
          <article className={s.job}>
            <div className={s.shot}>
              <img src="/images/work/bonsai-1000.webp" alt="Bonsai: two clean white store pages of potted bonsai trees" loading="lazy" decoding="async" />
            </div>
            <h3>Bonsai</h3>
            <p className={s.sector}>Plant store, online</p>
            <p className={s.out}>Shop design for more orders</p>
          </article>
        </div>
        <figure className={s.greg}>
          <img src="/brands/clients/colour/groundcontrol.webp" alt="Ground Control Systems logo" loading="lazy" decoding="async" />
          <div>
            <blockquote>&quot;Graham was an <b className={s.qhl}>exceptional partner</b> on our WordPress project. He quickly identified and resolved performance issues, and his communication skills were outstanding.&quot;</blockquote>
            <figcaption><strong>Greg Bauer</strong>, CEO, Ground Control Systems</figcaption>
          </div>
        </figure>
        <p className={s.go}><a className={s.btn} href="#preview">Get my free preview</a></p>
      </div>
    </section>
  );
}
