"use client";

import { FormEvent, useState } from "react";
import { solutions } from "@/lib/solutions";
import { mailtoLink, whatsappLink } from "@/lib/site";

type Values = Record<string, string>;

function compose(v: Values, picked: string[]) {
  return [
    "Hi Prime Media! Here is a brief for an event.",
    "",
    v.company ? `Company: ${v.company}` : "",
    `Name: ${v.name}`,
    `Phone: ${v.phone}`,
    `Event type: ${v.event}`,
    `Date: ${v.date || "Not decided yet"}`,
    `City / venue: ${v.city}`,
    `Indoor / outdoor: ${v.place}`,
    `Interested in: ${picked.length ? picked.join(", ") : "Not sure yet, please advise"}`,
    v.guests ? `Approx. guests: ${v.guests}` : "",
    v.notes ? `Notes: ${v.notes}` : "",
  ].filter(Boolean).join("\n");
}

export default function BriefForm() {
  const [picked, setPicked] = useState<string[]>([]);
  const [sent, setSent] = useState<{ v: Values; picked: string[] } | null>(null);

  const toggle = (n: string) => setPicked((p) => (p.includes(n) ? p.filter((x) => x !== n) : [...p, n]));

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const v = Object.fromEntries(new FormData(e.currentTarget).entries()) as Values;
    setSent({ v, picked });
    window.open(whatsappLink(compose(v, picked)), "_blank", "noopener,noreferrer");
  }

  if (sent) {
    const text = compose(sent.v, sent.picked);
    return (
      <div className="formbox" role="status">
        <h3>One last tap on WhatsApp</h3>
        <p>We opened WhatsApp with your brief filled in. Press send and our team will get back to you.</p>
        <p className="note">Nothing opened? Use the buttons below.</p>
        <div className="btn-row">
          <a className="btn btn--lime" href={whatsappLink(text)} target="_blank" rel="noopener noreferrer">Open WhatsApp</a>
          <a className="btn btn--violet" href={mailtoLink("Event brief: Prime Media", text)}>Send by email instead</a>
          <button className="btn btn--ghost" type="button" onClick={() => setSent(null)}>Edit brief</button>
        </div>
      </div>
    );
  }

  return (
    <form className="formbox" onSubmit={onSubmit}>
      <div className="row2">
        <div className="field"><label htmlFor="company">Company (optional)</label><input id="company" name="company" autoComplete="organization" /></div>
        <div className="field"><label htmlFor="name">Your name *</label><input id="name" name="name" required autoComplete="name" /></div>
      </div>
      <div className="row2">
        <div className="field"><label htmlFor="phone">Phone / WhatsApp *</label><input id="phone" name="phone" type="tel" required autoComplete="tel" inputMode="tel" /></div>
        <div className="field">
          <label htmlFor="event">Event type *</label>
          <select id="event" name="event" required defaultValue="Wedding">
            <option>Wedding</option>
            <option>Sangeet, mehendi or haldi</option>
            <option>Reception or engagement</option>
            <option>Birthday or anniversary</option>
            <option>Corporate or brand event</option>
            <option>Mall, showroom or exhibition</option>
            <option>Other</option>
          </select>
        </div>
      </div>
      <div className="row2">
        <div className="field"><label htmlFor="date">Event date</label><input id="date" name="date" type="date" /></div>
        <div className="field"><label htmlFor="city">City and venue *</label><input id="city" name="city" required placeholder="e.g. Surat, Hotel name" /></div>
      </div>
      <div className="row2">
        <div className="field">
          <label htmlFor="place">Indoor or outdoor</label>
          <select id="place" name="place" defaultValue="Not sure yet">
            <option>Indoor</option><option>Outdoor</option><option>Both</option><option>Not sure yet</option>
          </select>
        </div>
        <div className="field"><label htmlFor="guests">Approx. guests (optional)</label><input id="guests" name="guests" inputMode="numeric" placeholder="e.g. 300" /></div>
      </div>

      <fieldset className="field">
        <legend>What are you interested in?</legend>
        <div className="checkgrid">
          {solutions.map((s) => (
            <label key={s.slug} className={`checkcard${picked.includes(s.name) ? " on" : ""}`}>
              <input type="checkbox" checked={picked.includes(s.name)} onChange={() => toggle(s.name)} />
              <span><b>{s.name}</b><small>{s.lead}</small></span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="field"><label htmlFor="notes">Anything we should know? (optional)</label><textarea id="notes" name="notes" rows={3} placeholder="Theme, ideas, names or logo for a gobo, venue details…" /></div>
      <button className="btn btn--lime" type="submit" data-magnetic>Send brief on WhatsApp</button>
      <p className="note" style={{ marginTop: ".9rem" }}>This opens WhatsApp to our point of contact with your brief filled in. We will get back to you. You can email it from the next step instead.</p>
    </form>
  );
}
