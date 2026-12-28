import { s } from "./styles";

export default function Clients() {
  return (
    <section className={s.strip} aria-label="Businesses we've worked with">
      <div className={s.in}>
        <h3>Businesses we&apos;ve worked with</h3>
        <ul>
          <li>
            <img className={s.lm} src="/images/local-lp/logo-mec-480.webp" alt="Melbourne Entertainment Company" loading="lazy" decoding="async" />
          </li>
          <li>
            <img className={s.lw} src="/images/local-lp/logo-wazzas.webp" alt="Wazza's Pools" loading="lazy" decoding="async" />
          </li>
          <li>
            <img className={s.lg} src="/images/local-lp/logo-groundcontrol-240.webp" alt="Ground Control Systems" loading="lazy" decoding="async" />
          </li>
          <li>
            <img className={s.lf} src="/images/local-lp/logo-fort.svg" alt="The Fort" loading="lazy" decoding="async" />
          </li>
        </ul>
      </div>
    </section>
  );
}
