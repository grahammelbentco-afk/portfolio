"use client";

import { useState, type FormEvent } from "react";
import { lp } from "@/content/victoria-localbusiness-lp";
import { Shield } from "./icons";
import { s } from "./styles";

/**
 * Free-preview request. No form service is connected yet, so (like RequestForm on the homepage)
 * sending opens the visitor's email app with the request filled in. Nothing is sent until they
 * press send there, and the message below the form says so.
 */
export default function PreviewForm({ id = "preview" }: { id?: string }) {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const site = String(data.get("site") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const subject = `Free website preview: ${site}`;
    const body = [`Website or business: ${site}`, `Email: ${email}`, `Page: ${lp.path}`].join("\n");
    window.location.href = `mailto:${lp.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <form id={id} onSubmit={onSubmit} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>Get your free preview</h2>
      <p className={s.fsub}>Takes 30 seconds. A real person replies within one working day.</p>
      <div className={s.fields}>
        <label>
          Your website or business name
          <input type="text" name="site" required placeholder="yourbusiness.com.au" autoComplete="organization" />
        </label>
        <label>
          Your email
          <input type="email" name="email" required placeholder="you@business.com.au" autoComplete="email" />
        </label>
        <button type="submit" className={s.btn}>
          Get my free preview
        </button>
      </div>
      <div role="status">
        {sent && (
          <p className={s.done}>
            <strong>One more step:</strong> press send in the email we just opened. Nothing opened? Email{" "}
            <a href={`mailto:${lp.email}`}>{lp.email}</a>.
          </p>
        )}
      </div>
      <p className={s.fine}>
        <Shield />
        Free. No card, no contract. <a href="/privacy/" target="_blank" rel="noopener">Privacy Policy</a>
      </p>
    </form>
  );
}
