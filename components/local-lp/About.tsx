import AboutVideo from "./AboutVideo";
import { Spark } from "./icons";
import { lp } from "@/content/victoria-localbusiness-lp";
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
            <img src="/images/team-graham-256.webp" alt="" width={56} height={56} loading="lazy" decoding="async" />
            <dl>
              <dt>Graham Orprecio</dt>
              <dd>Your contact person<br /><a href={`mailto:${lp.email}`}>{lp.email}</a></dd>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
