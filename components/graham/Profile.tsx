import type { CSSProperties } from "react";
import Link from "next/link";
import ServiceIcon from "@/components/ServiceIcon";
import Spark from "@/components/Spark";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { clients, highlightImages, intro, life, links, profile, socials, tools, working } from "@/content/graham";
import CaseStudies from "./CaseStudies";
import Grip from "./Grip";
import IntroAvatar from "./Intro";
import Photos from "./Photos";
import Reviews from "./Reviews";
import Testimonials from "./Testimonials";
import styles from "./Profile.module.css";

/** Each marquee holds four copies and slides by one. Only the first is read out. */
const COPIES = [0, 1, 2, 3];

export default function Profile() {
  return (
    <main id="main" tabIndex={-1} className={styles.page}>
      <section aria-label="Profile" className={styles.hero}>
        <img
          className={styles.photo}
          src={profile.hero.src}
          srcSet={profile.hero.srcSet}
          sizes="(max-width: 767px) 677px, 1448px"
          width={2000}
          height={1478}
          alt={profile.hero.alt}
          fetchPriority="high"
        />
        <div aria-hidden="true" className={styles.shade} />

        <header className={styles.header}>
          <Link href="/" aria-label="Webleta home">
            <img className={styles.logo} src="/images/graham/webleta-logo.webp" alt="Webleta" />
          </Link>
          <nav aria-label="Find me on" className={styles.socials}>
            {socials.map((s) => (
              <a key={s.label} href={s.href} aria-label={`Graham on ${s.label}`} data-wide={s.wide}>
                <span>
                  <img src={s.icon} alt="" />
                  <b>{s.label}</b>
                </span>
              </a>
            ))}
          </nav>
        </header>

        <div className={styles.details}>
          <div className={styles.identity}>
            <IntroAvatar src={profile.avatar.src} alt={profile.avatar.alt} />
            <div>
              <p className={styles.handle}>{profile.handle}</p>
              <div className={styles.stats}>
                {profile.stats.map((s) => (
                  <p key={s.label}>
                    <strong>{s.value}</strong> {s.label}
                  </p>
                ))}
              </div>
            </div>
          </div>

          <h1 className={styles.name}>
            {profile.name.solid} <span>{profile.name.outline}</span>
          </h1>

          <div className={styles.bio}>
            <p>{profile.promise}</p>
            <p>
              {profile.role} <span>Founder of <Link href="/">@webleta</Link></span>
            </p>
          </div>

          <div className={styles.services}>
            <h2>
                <Spark />
                What I do
              </h2>
            <ul>
              {profile.services.map((s) => (
                <li key={s.name}>
                  <ServiceIcon kind={s.icon} />
                  {s.name}
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.actions}>
            <a className={styles.book} href={links.booking}>
              Book a call
            </a>
            <a className={styles.whatsapp} href={links.whatsapp}>
              <WhatsAppIcon size={20} />
              WhatsApp
            </a>
          </div>

          <ul aria-label="Highlights" className={styles.highlights}>
            <li>
              <Testimonials buttonClass={styles.highlightButton}>
                <span className={styles.ring}>
                  <img src={highlightImages.testimonials} alt="" />
                </span>
                Testimonials
              </Testimonials>
            </li>
            <li>
              <CaseStudies buttonClass={styles.highlightButton}>
                <span className={styles.ring}>
                  <img src={highlightImages.caseStudies} alt="" />
                </span>
                Case studies
              </CaseStudies>
            </li>
            <li>
              <Reviews buttonClass={styles.highlightButton}>
                <span className={styles.ring}>
                  <img src={highlightImages.reviews} alt="" />
                </span>
                Reviews
              </Reviews>
            </li>
            <li>
              <Photos title="Working" stories={working} buttonClass={styles.highlightButton}>
                <span className={styles.ring}>
                  <img src={highlightImages.working} alt="" />
                </span>
                Working
              </Photos>
            </li>
            <li>
              <Photos title="Life" stories={life} buttonClass={styles.highlightButton}>
                <span className={styles.ring}>
                  <img src={highlightImages.life} alt="" />
                </span>
                Life
              </Photos>
            </li>
          </ul>
        </div>
      </section>

      <section id="about" aria-label="About Graham" className={styles.sheet}>
        <Grip />
        <div className={styles.inner}>
          <p className={styles.intro}>
            {intro.text}
            <mark>{intro.marked}</mark>
          </p>

          <div className={styles.clients}>
            <div className={styles.clientsHead}>
              <h2 className={styles.title}>
                Businesses <span>I’ve worked with</span>
              </h2>
              <p>
                Yours could be next? <a href={links.booking}>Start your project</a>
              </p>
            </div>
            <div className={styles.rows}>
              <div className={styles.run}>
                {COPIES.map((copy) => (
                  <ul key={copy} aria-hidden={copy > 0} className={styles.logos}>
                    {clients.map((c) => (
                      <li key={c.id}>
                        <span
                          role="img"
                          aria-label={c.name}
                          style={{ "--logo": `url(/brands/clients/${c.id}.png)`, "--ar": c.ar, "--s": c.scale ?? 1 } as CSSProperties}
                        />
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          </div>

          <div className={styles.dark}>
            <div className={styles.darkInner}>
              <div className={styles.tools}>
                <h2>Tools I use</h2>
                <div className={styles.rows}>
                  {tools.map((row, r) => (
                    <div key={r} className={styles.run} data-back={r === 1}>
                      {COPIES.map((copy) => (
                        <ul key={copy} aria-hidden={copy > 0} className={styles.chips}>
                          {row.map((t) => (
                            <li key={t.name}>
                              <span>
                                <i style={{ "--logo": `url(${t.src})`, "--c": t.color } as CSSProperties} />
                                {t.name}
                              </span>
                            </li>
                          ))}
                        </ul>
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              <footer className={styles.footer}>
                <p>© 2026 Webleta. Graham Orprecio</p>
                <div>
                  <a href={links.instagram}>Instagram</a>
                  <a href={links.facebook}>Facebook</a>
                  <a href={links.upwork}>Upwork</a>
                  <a href={links.whatsapp}>WhatsApp</a>
                  <a href={links.booking}>Book a call</a>
                </div>
              </footer>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
