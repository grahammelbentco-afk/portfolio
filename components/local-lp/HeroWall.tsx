import { s } from "./styles";

/** Tilted wall of real site screenshots behind the hero. Decorative, so hidden from screen readers. */
// Look-alike pairs (legal, wazzas, travel) are kept apart in this order.
const SHOTS = ["fort", "legal", "bonsai", "parking", "traveller", "wazzas", "mec", "sports-app", "legal-about", "belly", "travel", "groundcontrol", "wazzas-gallery", "rackyroad", "ptp"];

// Each row starts 6 shots further along, so a repeat lands far from its twin.
const ROWS = [-242, -146, -48, 48, 146, 242].map((x, r) => {
  const row = Array.from({ length: 12 }, (_, i) => SHOTS[(i + r * 6) % SHOTS.length]);
  return { x, left: row.slice(0, 6), right: row.slice(6) };
});

// Intrinsic sizes, so the wall holds its place while images load.
const SIZE: Record<string, number[]> = { "belly": [1016, 412], "bonsai": [681, 440], "fort": [980, 440], "groundcontrol": [845, 440], "legal": [776, 440], "legal-about": [627, 440], "mec": [701, 440], "parking": [1025, 440], "ptp": [939, 440], "rackyroad": [904, 424], "sports-app": [1016, 440], "travel": [900, 420], "traveller": [831, 440], "wazzas": [693, 440], "wazzas-gallery": [620, 440] };

const src = (name: string) => `/images/local-lp/wall-${name}.webp`;

export default function HeroWall() {
  return (
    <div className={s.wall} aria-hidden="true">
      {ROWS.map((row) => (
        <div key={row.x} className={s.wrow} style={{ left: row.x }}>
          {/* Left half is written back to front (row-reverse), so images still arriving never push earlier ones. */}
          {[[...row.left].reverse(), row.right].map((side, i) => (
            <span key={i}>
              {side.map((name, j) => (
                <img key={j} src={src(name)} width={SIZE[name][0]} height={SIZE[name][1]} alt="" decoding="async" />
              ))}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
