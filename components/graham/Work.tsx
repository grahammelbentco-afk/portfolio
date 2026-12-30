import { linkProps, work, type Project } from "@/content/graham/homepage";
import Eyebrow from "./Eyebrow";
import HeroGradient from "./HeroGradient";
import WorkVideo from "../WorkVideo";
import styles from "./Work.module.css";

/**
 * Portfolio: the homepage's "Our work" grid (Graham, 2026-12-29; it replaced the pinned
 * fly-through) with this page's words and projects. Twelve projects fill the rows, so the call to
 * action is a wide panel under them.
 */
export default function Work() {
  return (
    <section id="projects" className={styles.section} data-ground="dark" data-reveal-ok="" aria-labelledby="work-title">
      <div className={styles.bg}>
        <HeroGradient />
      </div>

      <div className={`container ${styles.head}`}>
        {work.eyebrow && <Eyebrow>{work.eyebrow}</Eyebrow>}
        <h2 id="work-title" className="sec-title">
          {work.title.solid.map((l) => (
            <span key={l} className={styles.line}>
              {l}{" "}
            </span>
          ))}
          <span className={`${styles.line} outline-type`}>{work.title.outline}</span>
        </h2>
      </div>

      <ul className={`container ${styles.grid}`}>
        {work.items.map((p: Project) => {
          const picture = (
              <img
                src={`${p.image.base}-1000.webp`}
                srcSet={`${p.image.base}-640.webp 640w, ${p.image.base}-1000.webp 1000w`}
                sizes="(min-width: 1248px) 384px, (min-width: 900px) 33vw, (min-width: 640px) 50vw, 100vw"
                width={p.image.w}
                height={p.image.h}
                alt={p.image.alt}
                loading="lazy"
                decoding="async"
              />
          );
          return (
            <li key={p.id} data-project={p.id}>
              <div className={styles.shot}>{p.video ? <WorkVideo {...p.video}>{picture}</WorkVideo> : picture}</div>
              <h3 className={styles.name}>{p.name}</h3>
              <p className={styles.sector}>{p.sector}</p>
            </li>
          );
        })}
        <li className={styles.next}>
          <p className={styles.nextLead}>{work.cta.lead}</p>
          <a href={work.cta.href} {...linkProps(work.cta.href)} className={`btn btn-lg ${styles.cta}`}>
            {work.cta.label}
          </a>
        </li>
      </ul>
    </section>
  );
}
