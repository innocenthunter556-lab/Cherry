"use client";

import { useState } from "react";
import { dict } from "@/lib/i18n";
import { useT } from "./providers";

export function ContactForm() {
  const t = useT();
  const [state, setState] = useState({ name: "", phone: "", email: "", message: "", website: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(state),
      });
      if (!res.ok) throw new Error();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="border border-gold/30 bg-ivory p-10 text-center">
        <p className="display text-3xl text-forest">{t(dict.contact.success)}</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-5 border border-gold/25 bg-ivory p-8">
      <div>
        <label htmlFor="ct-name" className="text-sm font-semibold text-forest">
          {t(dict.contact.formName)} *
        </label>
        <input
          id="ct-name"
          required
          minLength={2}
          className="field mt-2"
          value={state.name}
          onChange={(e) => setState((s) => ({ ...s, name: e.target.value }))}
        />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="ct-phone" className="text-sm font-semibold text-forest">
            {t(dict.contact.formPhone)} *
          </label>
          <input
            id="ct-phone"
            required
            type="tel"
            className="field mt-2"
            value={state.phone}
            onChange={(e) => setState((s) => ({ ...s, phone: e.target.value }))}
          />
        </div>
        <div>
          <label htmlFor="ct-email" className="text-sm font-semibold text-forest">
            {t(dict.contact.formEmail)}
          </label>
          <input
            id="ct-email"
            type="email"
            className="field mt-2"
            value={state.email}
            onChange={(e) => setState((s) => ({ ...s, email: e.target.value }))}
          />
        </div>
      </div>
      <div>
        <label htmlFor="ct-message" className="text-sm font-semibold text-forest">
          {t(dict.contact.formMessage)} *
        </label>
        <textarea
          id="ct-message"
          required
          minLength={10}
          rows={5}
          className="field mt-2"
          value={state.message}
          onChange={(e) => setState((s) => ({ ...s, message: e.target.value }))}
        />
      </div>
      <input
        type="text"
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={state.website}
        onChange={(e) => setState((s) => ({ ...s, website: e.target.value }))}
      />
      {status === "error" && <p className="text-sm text-red-700">{t(dict.booking.error)}</p>}
      <button type="submit" disabled={status === "sending"} className="btn btn-gold w-full disabled:opacity-50">
        {status === "sending" ? t(dict.booking.submitting) : t(dict.contact.send)}
      </button>
    </form>
  );
}
