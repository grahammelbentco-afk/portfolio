import styles from "./ServiceArt.module.css";

/**
 * Coded scenes for the Services tiles (Graham's "Service cards, plain colour" artboard,
 * 2026-12-29). Decorative (aria-hidden): the tile's title and text carry the meaning.
 * Every size is a multiple of --u, one artboard pixel, so a scene scales with its tile.
 */

const SPARK = "M22 0C24 14 30 20 44 22C30 24 24 30 22 44C20 30 14 24 0 22C14 20 20 14 22 0Z";

/** A design-tool cursor with a name tag. */
function Cursor({ name, className }: { name: string; className: string }) {
  return (
    <span className={`${styles.cursor} ${className}`}>
      <svg viewBox="0 0 18 21">
        <path d="M2 2L16 12L9 13L5.5 19Z" />
      </svg>
      <span>{name}</span>
    </span>
  );
}

function Tick() {
  return (
    <svg className={styles.tick} viewBox="0 0 36 36">
      <circle cx="18" cy="18" r="18" />
      <path d="M11 18.5l5 5L25.5 13.5" />
    </svg>
  );
}

function Seo() {
  return (
    <>
      <div className={styles.map}>
        <img src="/images/services/seo-map-680.webp" width={680} height={580} alt="" loading="lazy" decoding="async" />
      </div>
      <div className={styles.search}>
        <svg viewBox="0 0 24 24">
          <circle cx="10.5" cy="10.5" r="6.5" />
          <path d="M20 20l-4.5-4.5" />
        </svg>
        plumber near me
      </div>
    </>
  );
}

function Email({ portfolio }: { portfolio?: boolean }) {
  return (
    <>
      <svg className={styles.trail} viewBox="0 0 120 70">
        <path d="M4 62C18 24 44 18 52 36C58 52 36 56 38 38C42 14 74 10 98 26" />
      </svg>
      <svg className={styles.plane} viewBox="0 0 130 110">
        <path d="M126 6L4 50L46 66Z" fill="#fff" />
        <path d="M126 6L46 66L52 104L70 76Z" fill="#bfe9df" />
        <path d="M126 6L70 76L104 92Z" fill="#fff" />
      </svg>
      <div className={styles.envelope}>
        <svg className={styles.flap} viewBox="0 0 144 50">
          <path d="M2 46L66 4Q72 0 78 4L142 46Z" fill="#5ccdb6" />
        </svg>
        <div className={styles.letter}>
          <b>{portfolio ? "New email" : "We miss you!"}</b>
          <i />
          <i />
        </div>
        <svg className={styles.pocket} viewBox="0 0 144 82">
          <path d="M2 6V72Q2 80 10 80H134Q142 80 142 72V6L72 48Z" fill="#a8f5e2" />
          <path d="M6 78L56 39M138 78L88 39" fill="none" stroke="#07223b" strokeOpacity="0.25" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </div>
      <span className={styles.badge}>1</span>
      <div className={styles.again}>
        <Tick />
        {portfolio ? "Inbox ready" : "Booked again!"}
      </div>
    </>
  );
}

function Apps() {
  const days = [["Mon", 12], ["Tue", 13], ["Wed", 14], ["Thu", 15], ["Fri", 16]] as const;
  return (
    <>
      <div className={styles.picker}>
        <b className={styles.pickerTitle}>Pick a time</b>
        <div className={styles.days}>
          {days.map(([d, n]) => (
            <span key={d} data-on={n === 14 ? "true" : undefined}>
              <small>{d}</small>
              {n}
            </span>
          ))}
        </div>
        <div className={styles.times}>
          {["9:00 am", "10:00 am", "11:30 am", "1:00 pm"].map((t) => (
            <span key={t} data-on={t === "10:00 am" ? "true" : undefined}>
              {t}
            </span>
          ))}
        </div>
      </div>
      <div className={styles.booked}>
        <Tick />
        <span>
          Booked!
          <small>Wed 14, 10:00 am</small>
        </span>
      </div>
      <Cursor name="Client" className={styles.client} />
    </>
  );
}

function Social() {
  return (
    <>
      <div className={styles.post}>
        <div className={styles.postHead}>
          <span className={styles.avatar}>
            <svg viewBox="0 0 44 44">
              <path d={SPARK} />
            </svg>
          </span>
          <span>
            Your business
            <small>Just now</small>
          </span>
        </div>
        <div className={styles.postArt}>
          <b>
            Fresh this
            <br />
            week
          </b>
        </div>
        <div className={styles.postActions}>
          <svg viewBox="0 0 48 48" data-heart>
            <path d="M24 43C6 30 3 21 5 14C8 4 20 4 24 14C28 4 40 4 43 14C45 21 42 30 24 43Z" />
          </svg>
          <svg viewBox="0 0 24 24">
            <path d="M20.5 12a8.5 8 0 0 1-12.3 7.2L3.5 20.5l1.3-4.3A8.3 8 0 1 1 20.5 12z" />
          </svg>
          <svg viewBox="0 0 24 24">
            <path d="M21 3L10.5 13.5M21 3l-6.5 18-4-7.5L3 9.5z" />
          </svg>
        </div>
        <span className={styles.visit}>Visit website</span>
      </div>
      <div className={styles.comment}>
        <svg viewBox="0 0 34 34">
          <circle cx="17" cy="17" r="17" fill="#ff5a47" />
          <circle cx="12" cy="14.5" r="2" fill="#07223b" />
          <circle cx="22" cy="14.5" r="2" fill="#07223b" />
          <path d="M10.5 20Q17 27 23.5 20" fill="none" stroke="#07223b" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
        <span>
          Saw your post,
          <br />
          booking now!
        </span>
      </div>
      <Cursor name="Follower" className={styles.follower} />
    </>
  );
}

function Content() {
  return (
    <>
      <div className={styles.article}>
        <b>
          How much
          <br />
          does it cost?
        </b>
        <i />
        <i />
        <i />
      </div>
      <Cursor name="Graham" className={styles.writer} />
    </>
  );
}

function Mobile() {
  return (
    <div className={styles.phone}>
      <div className={styles.phoneScreen}>
        <b>Your app</b>
        <span className={styles.phoneHero}>
          <svg viewBox="0 0 44 44">
            <path d={SPARK} />
          </svg>
        </span>
        <i />
        <i />
        <span className={styles.phoneButton}>Book again</span>
        <span className={styles.phoneBlock} />
      </div>
    </div>
  );
}

/** /graham "Design implementation": one design, built for desktop and phone. */
function Design() {
  return (
    <>
      <div className={styles.page}>
        <span className={styles.pageBar}>
          <i />
          <i />
          <i />
        </span>
        <div className={styles.pageHero}>
          <b>
            Your client&rsquo;s
            <br />
            homepage
          </b>
          <span>Get a quote</span>
        </div>
        <div className={styles.pageCols}>
          <i />
          <i />
          <i />
        </div>
      </div>
      <div className={styles.pagePhone}>
        <span />
        <i />
        <i />
        <span />
      </div>
      <div className={styles.matches}>
        <Tick />
        Matches the design
      </div>
    </>
  );
}

/** /graham "Website production": the week's upkeep, ticked off. */
function Care() {
  return (
    <div className={styles.care}>
      <b>This week</b>
      {["Plugins updated", "Backup saved", "Content edited"].map((x) => (
        <span key={x}>
          <Tick />
          {x}
        </span>
      ))}
    </div>
  );
}

const SCENES = { seo: Seo, email: Email, apps: Apps, social: Social, content: Content, mobile: Mobile, design: Design, care: Care };

export type ServiceScene = keyof typeof SCENES;

/** `portfolio` is the /graham page: longer copy, so small scenes keep to the top of the tile. */
export default function ServiceArt({ scene, portfolio }: { scene: ServiceScene; portfolio?: boolean }) {
  const Scene: (p: { portfolio?: boolean }) => React.ReactNode = SCENES[scene];
  return (
    <div className={styles.scene} data-scene={scene} data-portfolio={portfolio || undefined} aria-hidden="true">
      <Scene portfolio={portfolio} />
    </div>
  );
}
