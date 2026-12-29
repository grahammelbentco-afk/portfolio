import { Clock, Spark, Tick } from "./icons";
import { lp } from "@/content/victoria-localbusiness-lp";
import { cx, s } from "./styles";

export default function Pricing() {
  return (
    <section className={cx("sec pricing")} id="pricing">
      <div className={s.in}>
        <div className={s.ctr}>
          <p className={s.eyebrow}><Spark />Pricing</p>
          <h2>Simple, <span className={s.ol}>upfront pricing</span></h2>
          <p className={s.body}>The quote you agree to is the price you pay. All prices are in Australian dollars.</p>
        </div>
        <div className={s.pr}>
          <article className={cx("pc hot")}>
            <div className={s.top}>
              <p className={s.tab}>Recommended</p>
              <h3>Website project</h3>
              <p className={s.for}>A new site you can update yourself.</p>
              <p className={s.amt}><small>From</small>{" "}<b>$2,460</b><span /></p>
              <p className={s.min}>AUD, one-off</p>
              <a className={s.btn} href="#preview">Get my free preview</a>
            </div>
            <div className={s.pbd}>
              <h4>If you’ll update it yourself</h4>
              <ul>
                <li><Tick />Up to six pages</li>
                <li><Tick />Mobile-friendly, fast, SEO basics</li>
                <li><Tick />Training to update it yourself</li>
                <li><Tick />30 days of fixes after launch</li>
              </ul>
            </div>
          </article>
          <article className={s.pc}>
            <div className={s.top}>
              <h3>Website subscription</h3>
              <p className={s.for}>No upfront build cost. We build it and look after it each month.</p>
              <p className={s.amt}><small>From</small>{" "}<b>$460</b><span>/month</span></p>
              <p className={s.min}>AUD. Minimum from $5,520 over 12 months</p>
              <a className={cx("btn line")} href="#preview">Get my free preview</a>
            </div>
            <div className={s.pbd}>
              <h4>If you’d rather we look after it</h4>
              <ul>
                <li><Tick />A custom website</li>
                <li><Tick />Up to 4 hours of work a month: updates, news or blog posts</li>
                <li><Tick />Hosting, domain, maintenance and backups</li>
                <li className={s.term}><Clock />12-month minimum term</li>
              </ul>
            </div>
          </article>
        </div>
        <p className={s.help}>Not sure which plan suits you? <a href={`mailto:${lp.email}`}>Email us and we&apos;ll help you choose</a>.</p>
      </div>
    </section>
  );
}
