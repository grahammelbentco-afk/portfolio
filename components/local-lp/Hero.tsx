import HeroWall from "./HeroWall";
import PreviewForm from "./PreviewForm";
import { Click, Globe, Rise, Spark } from "./icons";
import { lp } from "@/content/victoria-localbusiness-lp";
import { cx, s } from "./styles";

export default function Hero() {
  return (
    <section className={s.hero} data-reveal-skip aria-label="Free website preview">
      <HeroWall />
      <div className={s.veil} aria-hidden="true" />
      <div className={s.hgrid}>
        <div className={s.hcopy}>
          <p className={s.eyebrow}>
            <Spark />
            <span>Are you a local business in {lp.area}, Victoria?</span>
          </p>
          <h1><span className={s.ln}>See your new </span><span className={s.ln}>website for free, </span><span className={cx("ln hl")}>before you pay a cent.</span></h1>
        </div>
        <PreviewForm />
        <div className={s.hmore}>
          <p className={s.lead}>We design a real preview of your new homepage, in your brand. Love it? We build the rest. Don&apos;t? You owe us nothing.</p>
          <ul className={s.trust}>
            <li><Click />Increase conversions</li>
            <li><Rise />Increase sales</li>
            <li><Globe />Increase digital presence</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
