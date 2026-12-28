import { Phone, Spark } from "./icons";
import { booking } from "@/content/homepage";
import { s } from "./styles";

export default function FinalCta() {
  return (
    <section className={s.final}>
      <img className={s.desk} src="/images/cta-studio-hq-2000.webp" alt="" loading="lazy" decoding="async" />
      <div className={s.fin}>
        <p className={s.eyebrow}><Spark />Free preview</p>
        <h2>See your new website <span className={s.ol}>before you decide</span></h2>
        <p>No cost, no contract. If you don&apos;t love the preview, that&apos;s the end of it.</p>
        <div className={s.acts}><a className={s.btn} href="#preview">Get my free preview</a><a className={s.quiet} href={booking} target="_blank" rel="noopener noreferrer"><Phone />Book a call</a></div>
      </div>
    </section>
  );
}
