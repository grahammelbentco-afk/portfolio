import HeaderLogo from "../HeaderLogo";
import header from "../Header.module.css";
import { Phone } from "./icons";
import { booking } from "@/content/homepage";
import { s } from "./styles";

export default function TopBar() {
  return (
    <header className={s.bar}>
      {/* Same logo and hover as the main site header. */}
      <a className={`${s.home} ${header.logo}`} href="#main" aria-label="Webleta">
        <HeaderLogo className={header.logoSvg} bigClass={header.logoBig} sparkClass={header.logoSpark} />
      </a>
      <nav aria-label="Main"><a className={s.quiet} href={booking}><Phone />Book a call</a><a className={s.btn} href="#preview">Get my free preview</a></nav>
    </header>
  );
}
