"use client";

import Link from "next/link";
import { FormEvent } from "react";
import { whatsappLink } from "@/lib/site";

/** A short enquiry for the home page. It opens WhatsApp to the point of contact with the details filled in. */
export default function QuickConnect() {
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const v = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<string, string>;
    const text = [
      "Hi Prime Media! A quick enquiry from your website.",
      "",
      `Name: ${v.name}`,
      `Phone: ${v.phone}`,
      v.date ? `Event date: ${v.date}` : "",
      v.city ? `City / venue: ${v.city}` : "",
      v.message ? `Details: ${v.message}` : "",
    ].filter(Boolean).join("\n");
    window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
  }

  return (
    <form className="formbox" onSubmit={onSubmit}>
      <div className="row2">
        <div className="field"><label htmlFor="qc-name">Your name *</label><input id="qc-name" name="name" required autoComplete="name" /></div>
        <div className="field"><label htmlFor="qc-phone">Phone / WhatsApp *</label><input id="qc-phone" name="phone" type="tel" required autoComplete="tel" inputMode="tel" /></div>
      </div>
      <div className="row2">
        <div className="field"><label htmlFor="qc-date">Event date</label><input id="qc-date" name="date" type="date" /></div>
        <div className="field"><label htmlFor="qc-city">City and venue</label><input id="qc-city" name="city" placeholder="e.g. Surat, hotel name" /></div>
      </div>
      <div className="field"><label htmlFor="qc-msg">What are you planning?</label><textarea id="qc-msg" name="message" rows={3} placeholder="Event type, ideas, theme…" /></div>
      <button className="btn btn--violet" type="submit">Send on WhatsApp</button>
      <p className="note" style={{ marginTop: ".8rem" }}>Opens WhatsApp to our point of contact with your details filled in. Prefer a fuller brief? <Link href="/plan-your-event">Use the brief form</Link>.</p>
    </form>
  );
}
