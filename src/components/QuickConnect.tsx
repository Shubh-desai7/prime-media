"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { site, whatsappLink } from "@/lib/site";

type V = { name: string; phone: string; date: string; city: string; message: string };

function compose(v: V) {
  return [
    "Hi Prime Media! A quick enquiry from your website.",
    "",
    `Name: ${v.name || "…"}`,
    `Phone: ${v.phone || "…"}`,
    v.date ? `Event date: ${v.date}` : "",
    v.city ? `City / venue: ${v.city}` : "",
    v.message ? `Details: ${v.message}` : "",
  ].filter((l, i) => l !== "" || i === 1).join("\n");
}

/** A short enquiry. The preview shows the exact WhatsApp message as you type, so nothing is a surprise. */
export default function QuickConnect() {
  const [v, setV] = useState<V>({ name: "", phone: "", date: "", city: "", message: "" });
  const set = (k: keyof V) => (e: { target: { value: string } }) => setV({ ...v, [k]: e.target.value });

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    window.open(whatsappLink(compose(v)), "_blank", "noopener,noreferrer");
  }

  return (
    <div>
      <form className="formbox" onSubmit={onSubmit}>
        <div className="row2">
          <div className="field"><label htmlFor="qc-name">Your name *</label><input id="qc-name" value={v.name} onChange={set("name")} required autoComplete="name" /></div>
          <div className="field"><label htmlFor="qc-phone">Phone / WhatsApp *</label><input id="qc-phone" value={v.phone} onChange={set("phone")} type="tel" required autoComplete="tel" inputMode="tel" /></div>
        </div>
        <div className="row2">
          <div className="field"><label htmlFor="qc-date">Event date</label><input id="qc-date" value={v.date} onChange={set("date")} type="date" /></div>
          <div className="field"><label htmlFor="qc-city">City and venue</label><input id="qc-city" value={v.city} onChange={set("city")} placeholder="e.g. Surat, hotel name" /></div>
        </div>
        <div className="field"><label htmlFor="qc-msg">What are you planning?</label><textarea id="qc-msg" value={v.message} onChange={set("message")} rows={3} placeholder="Event type, ideas, theme…" /></div>
        <button className="btn btn--violet" type="submit">Send on WhatsApp</button>
        <p className="note" style={{ marginTop: ".8rem" }}>Prefer a fuller brief? <Link href="/plan-your-event">Use the brief form</Link>.</p>
      </form>

      <div className="wapv" aria-live="polite">
        <p className="wapv__label">This is the message we will send to {site.poc.name}:</p>
        <div className="wapv__bubble">{compose(v).split("\n").map((l, i) => (<span key={i}>{l || " "}</span>))}</div>
      </div>
    </div>
  );
}
