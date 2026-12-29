import { booking } from "@/content/homepage";
import AboutVideo from "./AboutVideo";
import { Phone, Spark } from "./icons";
import { cx, s } from "./styles";

export default function About() {
  return (
    <section className={cx("sec tint")} id="about">
      <div className={cx("in who")}>
        <AboutVideo />
        <div>
          <p className={s.eyebrow}><Spark />About Webleta</p>
          <h2>Webleta aims to <span className={s.ol}>help local businesses grow</span></h2>
          <p className={s.body}>We have worked with different agencies, and our team brings together specialists with years of experience in design, development and digital marketing. We get to know your business first, then build a site that helps customers find you, trust you and get in touch.</p>
          <div className={s.one}>
            <p className={s.ask}>Let&rsquo;s start with a quick chat.</p>
            <span className={s.portrait}>
              <img src="/images/local-lp/graham-cutout.webp" alt="" width={352} height={352} loading="lazy" decoding="async" />
            </span>
            <dl>
              <dt>Graham Orprecio</dt>
              <dd>Your contact person</dd>
            </dl>
            <a className={cx("btn call")} href={booking} target="_blank" rel="noopener noreferrer"><Phone />Book a call</a>
          </div>
        </div>
      </div>
    </section>
  );
}
