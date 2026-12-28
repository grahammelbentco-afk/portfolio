"use client";

import { useState } from "react";
import { lp } from "@/content/victoria-localbusiness-lp";
import { s } from "./styles";

export default function FaqList() {
  const [open, setOpen] = useState(0);
  return (
    <div className={s.faqs}>
      {lp.faqs.map((f, i) => (
        <div key={f.q} className={s.faq}>
          <h3>
            <button type="button" id={`faq-q-${i}`} onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} aria-controls={`faq-a-${i}`}>
              {f.q}
              <span aria-hidden="true">{open === i ? "−" : "+"}</span>
            </button>
          </h3>
          <p id={`faq-a-${i}`} hidden={open !== i}>
            {f.a}
          </p>
        </div>
      ))}
    </div>
  );
}
