import { socials } from "@/content/graham/homepage";
import Eyebrow from "./Eyebrow";
import PostVideo from "./PostVideo";
import styles from "./Portfolio.module.css";

/** Old webleta.com socials band: six Instagram posts and a link to the profile. */
export default function Socials() {
  return (
    <section id="socials" className={`${styles.section} ${styles.mist}`} data-ground="light" aria-labelledby="socials-title">
      <div className={`container ${styles.socials}`}>
        <ul className={styles.posts}>
          {socials.images.map((img) => {
            const picture = (
              <img
                src={`${img.base}-480.webp`}
                srcSet={`${img.base}-480.webp 480w, ${img.base}-840.webp 840w`}
                sizes="(min-width: 960px) 18vw, 33vw"
                width={480}
                height={640}
                alt={img.alt}
                loading="lazy"
                decoding="async"
              />
            );
            return <li key={img.base}>{img.video ? <PostVideo {...img.video}>{picture}</PostVideo> : picture}</li>;
          })}
        </ul>
        <div className={styles.socialsCopy}>
          <div className={styles.profile}>
            <img src={socials.avatar.src} alt={socials.avatar.alt} width={240} height={240} loading="lazy" decoding="async" />
            <Eyebrow>
              {socials.eyebrow} <span className={styles.dot}>·</span> <b>{socials.handle}</b>
            </Eyebrow>
          </div>
          <h2 id="socials-title" className="sec-title">{socials.title}</h2>
          <p className="sec-intro">{socials.text}</p>
          <a className="btn btn-primary" href={socials.action.href} target="_blank" rel="noopener">
            {socials.action.label}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
