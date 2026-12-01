"use client";

import { useState } from "react";
import { clinic } from "@/lib/clinic";

type Status = "idle" | "sending" | "sent" | "error";

const treatments = [
  "Dental implants",
  "All-on-4 / full arch",
  "Bone graft or sinus lift",
  "Sedation",
  "Smile makeover / veneers",
  "Check-up or emergency",
  "Not sure yet",
];

export default function EnquiryForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="enquiry-done" role="status">
        <h3>Thank you, your enquiry has been sent.</h3>
        <p>The clinic team will contact you within one working day. If it is urgent, call <a href={clinic.phoneHref}>{clinic.phoneDisplay}</a>.</p>
      </div>
    );
  }

  return (
    <form className="enquiry-form" onSubmit={onSubmit} noValidate={false}>
      <div className="enquiry-row">
        <label>
          <span>Full name</span>
          <input name="name" type="text" autoComplete="name" required />
        </label>
        <label>
          <span>Phone</span>
          <input name="phone" type="tel" autoComplete="tel" required />
        </label>
      </div>
      <label>
        <span>Email</span>
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        <span>What would you like to discuss?</span>
        <select name="treatment" defaultValue="Dental implants">
          {treatments.map((t) => <option key={t}>{t}</option>)}
        </select>
      </label>
      <label>
        <span>Anything we should know? <em>(optional)</em></span>
        <textarea name="message" rows={3} />
      </label>
      {/* Spam trap: hidden from people, bots tend to fill it in. */}
      <input className="hp" name="company" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label className="enquiry-consent">
        <input name="consent" type="checkbox" value="yes" required />
        <span>I agree to the clinic contacting me about my enquiry.</span>
      </label>
      <button className="btn" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Request a consultation"}
      </button>
      {status === "error" && (
        <p className="enquiry-error" role="alert">
          Sorry, that did not send. Please call <a href={clinic.phoneHref}>{clinic.phoneDisplay}</a> instead.
        </p>
      )}
    </form>
  );
}
