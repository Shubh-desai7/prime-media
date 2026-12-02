import type { Metadata } from "next";
import Link from "next/link";
import Faq from "@/components/Faq";
import Hero from "@/components/Hero";
import Interactions from "@/components/Interactions";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "How we work: brought, set up and run by our crew",
  description: "How Prime Media works with event teams: share your idea, we design it, setup and testing, we stay on site. What we check at your venue, lead times, coverage and partnering.",
};

const steps = [
  { t: "Share your idea", d: "Tell us the event, venue, city and date, on WhatsApp or the brief form." },
  { t: "We design it", d: "We suggest the right setup, and our team builds the visuals with your client's names, brand or theme." },
  { t: "Setup and testing", d: "We install, calibrate and test everything before guests arrive." },
  { t: "We stay on site", d: "Our team runs it for the time you booked, so you can focus on the event." },
];

const venue = [
  { b: "Lighting", d: "Light-based experiences look best in low light. We will ask about the lighting and the time of day." },
  { b: "Power", d: "We check where power is available near each setup." },
  { b: "Mounting and rigging", d: "For overhead projection we check what can be mounted and where." },
  { b: "Surfaces", d: "We check the floor, wall or building surface we will use." },
  { b: "Space", d: "We check room for the setup, and for a queue at the photo booth." },
  { b: "Setup time", d: "We agree how long we need before guests arrive." },
];

const lead = [
  { b: "MagixPix and floor projection", d: "Book as early as you can, especially in wedding season." },
  { b: "Gobo lens projection", d: "A custom gobo takes at least a week to make, so tell us early and send the name or logo." },
  { b: "3D fan", d: "Ask us for timing." },
  { b: "Projection mapping", d: "It needs the most lead time of the five. Talk to us early." },
];

const faqs = [
  { q: "Do you work with our team on setup timing?", a: "We agree the setup and test time with you so everything is ready before guests arrive. Tell us your run of show." },
  { q: "Can we buy instead of rent?", a: "Mostly these are rented and run by our crew. Gobo projection and the 3D fan can also be sold, and when sold we do the one-time setup. Ask the team." },
  { q: "Can a setup be permanent?", a: "Yes, a permanent setup can be done if needed, for example at a shop front, mall or showroom. Tell us about the space." },
  { q: "Which areas do you serve?", a: "Across Gujarat and Maharashtra, and we have delivered 50+ weddings in both states." },
  { q: "Where are you based?", a: `${site.address.line1}, ${site.address.line2}.` },
];

export default function HowWeWorkPage() {
  return (
    <>
      <Hero
        compact
        bg="/images/booth/booth-stage.jpg"
        eyebrow="How we work"
        words={[{ t: "Brought," }, { t: "set" }, { t: "up", em: true }, { t: "and", em: true }, { t: "run", em: true }, { t: "by", em: true }, { t: "our", em: true }, { t: "crew.", em: true }]}
        lead="One point of contact, from your brief to the last guest. Here is how we work with event teams."
        actions={<Link className="btn btn--lime" href="/plan-your-event" data-magnetic>Check your date</Link>}
      />
      <div className="beam" aria-hidden />

      <section className="section section--dark section--glow">
        <div className="wrap">
          <span className="eyebrow" data-reveal>The four steps</span>
          <h2 className="mega" data-reveal>From brief <em>to the last guest.</em></h2>
          <div className="timeline4" style={{ marginTop: "2rem", gridTemplateColumns: undefined }} data-reveal-group>
            {steps.map((s, i) => (<div className="tl" key={s.t}><b>0{i + 1} · {s.t}</b><p>{s.d}</p></div>))}
          </div>
        </div>
      </section>

      <section className="section section--mist">
        <div className="wrap">
          <span className="eyebrow" data-reveal>What we check at your venue</span>
          <h2 className="mega" data-reveal>Venue first, <em>then the wow.</em></h2>
          <div className="grid grid--3" style={{ marginTop: "2rem" }} data-reveal-group>
            {venue.map((v) => (<div className="card" key={v.b} data-tilt><div className="card__body"><h3>{v.b}</h3><p>{v.d}</p></div></div>))}
          </div>
          <div className="btn-row">
            <a className="btn btn--violet" href={whatsappLink("Hi Prime Media! I'd like to share my venue so you can advise on a setup.")} target="_blank" rel="noopener noreferrer" data-magnetic>Send us your venue</a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap" style={{ maxWidth: 900 }}>
          <span className="eyebrow" data-reveal>Lead times</span>
          <h2 className="mega" data-reveal>Book early, <em>especially these.</em></h2>
          <ul className="checks" data-reveal>{lead.map((l) => (<li key={l.b}><b>{l.b}.</b> {l.d}</li>))}</ul>
        </div>
      </section>

      <section className="section section--mist">
        <div className="wrap grid grid--2" data-reveal-group>
          <div className="card" data-tilt><div className="card__body">
            <span className="tag">Coverage</span>
            <h3>Gujarat and Maharashtra.</h3>
            <p>{site.proof}. Based in Valsad. Tell us your city and we will confirm availability.</p>
          </div></div>
          <div className="card" data-tilt><div className="card__body">
            <span className="tag">Your point of contact</span>
            <h3>{site.poc.name}</h3>
            <p>One person from brief to event.</p>
            <div className="callrow">{site.phones.map((p) => (<a key={p.tel} href={`tel:${p.tel}`}>{p.display}</a>))}</div>
          </div></div>
        </div>
      </section>

      <section className="section">
        <div className="wrap" style={{ maxWidth: 900 }}>
          <span className="eyebrow" data-reveal>For event teams and partners</span>
          <h2 className="mega" data-reveal>Add Prime to <em>your packages.</em></h2>
          <p className="lead" data-reveal>Event companies and venue teams: talk to us about partnering. We handle the setup and the crew, and you keep the client relationship.</p>
          <div className="btn-row" data-reveal><Link className="btn btn--violet" href="/plan-your-event" data-magnetic>Talk to our team</Link></div>
        </div>
      </section>

      <section className="section section--mist">
        <div className="wrap" style={{ maxWidth: 820 }}>
          <span className="eyebrow" data-reveal>Questions</span>
          <h2 className="mega" data-reveal>Good <em>to know.</em></h2>
          <div data-reveal><Faq items={faqs} /></div>
        </div>
      </section>
      <Interactions />
    </>
  );
}
