import type { Metadata } from "next";
import BriefForm from "@/components/BriefForm";
import Interactions from "@/components/Interactions";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Plan your event: check your date",
  description: "Send Prime Media your brief: event type, date, city and the solutions you are interested in. Our point of contact will get back to you.",
};

export default function PlanYourEventPage() {
  return (
    <>
      <section className="section section--dark section--glow" style={{ paddingBottom: "2.5rem" }}>
        <div className="wrap">
          <span className="eyebrow" data-reveal>Plan your event</span>
          <h1 data-reveal>Tell us the date. <span style={{ color: "var(--lime-400)" }}>We&apos;ll take it from there.</span></h1>
          <p className="lead" data-reveal>Share a brief and our point of contact will get back to you on WhatsApp or email.</p>
        </div>
      </section>
      <div className="beam" aria-hidden />
      <section className="section section--mist">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <BriefForm />
          <div>
            <div className="poc" data-reveal>
              <div>
                <b>{site.poc.name}</b>
                <small>{site.poc.role}</small>
              </div>
            </div>
            <div className="btn-row" style={{ marginTop: "1rem" }} data-reveal>
              <a className="btn btn--lime" href={whatsappLink("Hi Prime Media! I'd like to check availability for an event.")} target="_blank" rel="noopener noreferrer" data-magnetic>Chat on WhatsApp</a>
              <a className="btn btn--violet" href={`tel:${site.phones[0].tel}`} data-magnetic>Call {site.phones[0].display}</a>
            </div>
            <p className="callrow" style={{ marginTop: ".8rem" }}>
              {site.phones.map((p) => (<a key={p.tel} href={`tel:${p.tel}`}>{p.display}</a>))}
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
            <h3 style={{ marginTop: "2rem" }}>Visit</h3>
            <p>{site.address.line1}<br />{site.address.line2}</p>
            <p className="note">Serving events across Gujarat and Maharashtra. {site.proof}. A custom gobo needs at least a week, so book early for that one.</p>
          </div>
        </div>
      </section>
      <Interactions />
    </>
  );
}
