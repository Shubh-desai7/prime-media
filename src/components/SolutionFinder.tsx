"use client";

import Link from "next/link";
import { useState } from "react";
import { solutionBySlug, solutionLink } from "@/lib/solutions";
import { whatsappLink } from "@/lib/site";

const steps = [
  { key: "event", q: "What kind of event?", opts: ["Wedding or social", "Corporate or brand", "Mall, showroom or exhibition"] },
  { key: "venue", q: "Where will it be?", opts: ["Indoor", "Outdoor, evening or night", "Outdoor, daytime", "Not sure yet"] },
  { key: "goal", q: "What should it do for your client?", opts: ["Greet guests at the entrance", "Give guests a keepsake", "Put a name or logo in light", "Make a stage or launch moment", "Catch attention in a small space"] },
] as const;

const picks: Record<string, { slug: string; why: string }[]> = {
  "Greet guests at the entrance": [
    { slug: "floor-projection", why: "A welcome floor that reacts to every step." },
    { slug: "gobo-lens-projection", why: "Their name or monogram in light at the entrance." },
  ],
  "Give guests a keepsake": [
    { slug: "magixpix", why: "A themed print in every guest's hand, plus a digital copy." },
  ],
  "Put a name or logo in light": [
    { slug: "gobo-lens-projection", why: "A custom gobo throws the name or logo onto a floor, wall or ceiling." },
    { slug: "magixpix", why: "The frame on the print carries the names or logo too." },
  ],
  "Make a stage or launch moment": [
    { slug: "projection-mapping", why: "Animation mapped to the stage, building or product." },
    { slug: "3d-fan", why: "Floating 3D-style visuals as a centrepiece." },
  ],
  "Catch attention in a small space": [
    { slug: "3d-fan", why: "A bright, floating visual in a small footprint." },
    { slug: "gobo-lens-projection", why: "A logo in light on the nearest surface." },
  ],
};

export default function SolutionFinder() {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const step = steps.findIndex((s) => !answers[s.key]);
  const done = step === -1;

  const recs = done ? picks[answers.goal] ?? [] : [];
  const daytime = answers.venue === "Outdoor, daytime";
  const hasLight = recs.some((r) => solutionBySlug(r.slug).light === "low");
  const showBooth = daytime && hasLight && !recs.some((r) => r.slug === "magixpix");

  const waText = done
    ? `Hi Prime Media! I used your solution finder. Event: ${answers.event}. Venue: ${answers.venue}. Goal: ${answers.goal}. Suggested: ${[...recs.map((r) => solutionBySlug(r.slug).name), ...(showBooth ? ["MagixPix photo booth"] : [])].join(", ")}. I'd like to check availability.`
    : "";

  return (
    <div className="finder">
      <div className="finder__dots" aria-hidden>
        {steps.map((s, i) => (<i key={s.key} className={answers[s.key] ? "on" : i === step ? "now" : ""} />))}
      </div>

      {!done && (
        <div>
          <h3 className="finder__q">{steps[step].q}</h3>
          <div className="finder__opts" role="group" aria-label={steps[step].q}>
            {steps[step].opts.map((o) => (
              <button key={o} type="button" className="chip" onClick={() => setAnswers({ ...answers, [steps[step].key]: o })}>{o}</button>
            ))}
          </div>
          {step > 0 && (
            <button type="button" className="finder__back" onClick={() => setAnswers(Object.fromEntries(Object.entries(answers).filter(([k]) => k !== steps[step - 1].key)))}>
              ← Back
            </button>
          )}
        </div>
      )}

      {done && (
        <div className="finder__res" aria-live="polite">
          <h3 className="finder__q">Our suggestion</h3>
          <p className="finder__sum">{answers.event} · {answers.venue} · {answers.goal}</p>
          <ul className="finder__list">
            {recs.map((r) => {
              const s = solutionBySlug(r.slug);
              const l = solutionLink(s);
              return (
                <li key={r.slug}>
                  <div><b>{s.name}</b><p>{r.why}</p></div>
                  {l.external ? <a className="btn btn--ghost" href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a> : <Link className="btn btn--ghost" href={l.href}>{l.label}</Link>}
                </li>
              );
            })}
            {showBooth && (
              <li>
                <div><b>{solutionBySlug("magixpix").name}</b><p>Works in daylight, so it is the safer choice for a daytime outdoor event.</p></div>
                <Link className="btn btn--ghost" href="/solutions/magixpix">Explore</Link>
              </li>
            )}
          </ul>
          {hasLight && (
            <p className="finder__note">Light-based solutions look best in low light. Tell us your venue and time of day and we will advise on what will look best.</p>
          )}
          <div className="btn-row">
            <a className="btn btn--lime" href={whatsappLink(waText)} target="_blank" rel="noopener noreferrer" data-magnetic>Check your date with this setup</a>
            <button type="button" className="btn btn--ghost" onClick={() => setAnswers({})}>Start over</button>
          </div>
        </div>
      )}
    </div>
  );
}
