import FaqList from "./FaqList";
import { Spark } from "./icons";
import { s } from "./styles";

export default function Faq() {
  return (
    <section className={s.sec} id="faq">
      <div className={s.in}>
        <div className={s.ctr}>
          <p className={s.eyebrow}><Spark />Frequently Asked Questions (FAQ)</p>
          <h2>Your questions, <span className={s.ol}>answered</span></h2>
        </div>
        <FaqList />
      </div>
    </section>
  );
}
