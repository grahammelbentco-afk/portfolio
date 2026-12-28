import s from "./LocalLanding.module.css";

export { s };

/** Several class names from the page's stylesheet at once: cx("sec dark"). */
export const cx = (names: string) => names.split(" ").map((n) => s[n]).filter(Boolean).join(" ");
