import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Faq from "@/components/Faq";
import FloorDemo from "@/components/FloorDemo";
import Hero from "@/components/Hero";
import Interactions from "@/components/Interactions";
import LightsOff from "@/components/LightsOff";
import LoopVideo from "@/components/LoopVideo";
import ShareButton from "@/components/ShareButton";
import { byName, photos } from "@/lib/photos";
import { solutionBySlug, solutionLink } from "@/lib/solutions";

export const metadata: Metadata = {
  title: "Interactive floor projection for weddings and events",
  description: "A floor that reacts to every step: welcome messages with names, petals, patterns and games. Brought, set up and run by Prime Media across Gujarat and Maharashtra.",
};

const floor = photos.filter((p) => p.tag === "floor");

const looks = [
  { t: "A welcome with your client's names", d: "A WELCOME message, or the couple's names, appears at the entrance as guests arrive.", img: "welcome-sign" },
  { t: "Patterns that ripple", d: "Dots, flowers and textures that move around every step along an aisle or dance floor.", img: "polka-dots" },
  { t: "Petals that scatter", d: "Rose petals burst and drift away as guests walk through.", img: "welcome-petals" },
  { t: "Games for kids and parties", d: "Playful floor games for kids' zones and party floors, on request.", img: "kids" },
];

const setup = [
  { t: "We check your venue", d: "Our team checks the space in advance and tells you exactly what is needed." },
  { t: "We build the content", d: "Names, theme and colours go into the floor content." },
  { t: "We install and test", d: "Everything is set up, calibrated and tested before guests arrive." },
  { t: "We stay on site", d: "Our team runs it for the time you booked." },
];

const checks = ["Lighting and time of day", "Power near the setup", "Overhead mounting or rigging", "The floor surface", "Setup and test time"];

const faqs = [
  { q: "Do you set it up, or does our team need a technician?", a: "We do everything. Our team brings the setup, installs it at the venue and runs it for the time you book." },
  { q: "Does it work with an ordinary projector?", a: "Yes. It is designed to work with standard projectors, using sensor-based motion detection so the floor reacts to guests." },
  { q: "Can it match our client's theme?", a: "Yes. Welcome messages, patterns and effects can be customised, and ready-made templates are a starting point." },
  { q: "Where can it be used?", a: "Entrances, aisles, walkways and dance floors are common. Tell us about the venue and we will advise on the best spot." },
  { q: "Can it be permanent?", a: "A permanent setup can be done if needed, for example in a mall or play zone. Tell us about the space." },
  { q: "Which areas do you serve?", a: "Across Gujarat and Maharashtra, and we have delivered 50+ weddings in both states." },
];

export default function FloorProjectionPage() {
  const pair = [solutionBySlug("gobo-lens-projection"), solutionBySlug("magixpix")];
  return (
    <>
      <Hero
        compact
        video={{ src: "/video/welcome-floor.mp4", poster: "/images/posters/welcome-floor.jpg" }}
        eyebrow="Floor projection · Entrances, aisles, dance floors"
        words={[{ t: "Turn" }, { t: "the" }, { t: "floor" }, { t: "into", em: true }, { t: "the", em: true }, { t: "moment.", em: true }]}
        lead="An interactive floor that reacts to every step: a welcome with names, petals, patterns and games. We bring it, set it up and run it for your client's event."
        actions={
          <>
            <Link className="btn btn--lime" href="/plan-your-event" data-magnetic>Check your date</Link>
            <ShareButton title="Floor projection" />
          </>
        }
      />
      <div className="beam" aria-hidden />

      <section className="section">
        <div className="wrap split">
          <div>
            <span className="eyebrow" data-reveal>What it is</span>
            <h2 className="mega" data-reveal>A floor that <em>plays back.</em></h2>
            <p data-reveal>Guests step onto the floor and it reacts: petals scatter, patterns shift, a welcome message appears. It turns an entrance or a dance floor into a moment people stop for, film and talk about.</p>
            <ul className="checks" data-reveal>
              <li>Works with standard projectors, with sensor-based motion detection</li>
              <li>Ready-made templates, customised to your client&apos;s theme</li>
              <li>Brought, set up and run by our crew for the time you book</li>
              <li>Rented per event. A permanent setup can be done if needed</li>
            </ul>
          </div>
          <div className="frame" data-reveal="scale">
            <Image src={byName("welcome-petals").src} alt={byName("welcome-petals").alt} width={1600} height={1195} sizes="(min-width: 900px) 560px, 100vw" />
          </div>
        </div>
      </section>

      <section className="section section--mist">
        <div className="wrap">
          <span className="eyebrow" data-reveal>What your floor can show</span>
          <h2 className="mega" data-reveal>One floor. <em>Many moods.</em></h2>
          <div className="grid grid--2" data-reveal-group style={{ marginTop: "2rem" }}>
            {looks.map((l) => (
              <article className="card" key={l.t} data-tilt>
                <Image className="card__img" src={byName(l.img).src} alt={byName(l.img).alt} width={byName(l.img).width} height={byName(l.img).height} sizes="(min-width: 760px) 560px, 100vw" />
                <div className="card__body"><h3>{l.t}</h3><p>{l.d}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark section--glow">
        <div className="wrap split">
          <div>
            <span className="eyebrow" data-reveal>Try the floor</span>
            <h2 className="mega" data-reveal>Touch it. <em>It reacts.</em></h2>
            <p className="lead" data-reveal>A preview of how an interactive floor responds. Pick an effect and move your cursor or finger across it.</p>
          </div>
          <div data-reveal="scale"><FloorDemo /></div>
        </div>
      </section>

      <section className="section section--dark section--glow">
        <div className="wrap split">
          <div>
            <span className="eyebrow" data-reveal>Watch a real one</span>
            <h2 className="mega" data-reveal>A welcome floor, <em>live at a wedding.</em></h2>
            <ol className="flow" data-reveal-group>
              {setup.map((x) => (<li key={x.t}><div><h3>{x.t}</h3><p>{x.d}</p></div></li>))}
            </ol>
          </div>
          <div data-reveal="scale">
            <LoopVideo src="/video/welcome-floor.mp4" poster="/images/posters/welcome-floor.jpg" ratio="16 / 9" caption="Welcome floor at a wedding entrance" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap" style={{ maxWidth: 980 }}>
          <span className="eyebrow" data-reveal>Light and the venue</span>
          <h2 className="mega" data-reveal>It looks best <em>in low light.</em></h2>
          <p className="lead" data-reveal>A floor projection is made of light, so bright venues wash it out. We will advise on your venue&apos;s lighting and the time of day.</p>
          <div style={{ marginTop: "1.6rem" }} data-reveal="scale"><LightsOff /></div>
          <h3 style={{ marginTop: "2.4rem" }} data-reveal>What we&apos;ll check with you</h3>
          <ul className="checks" data-reveal>{checks.map((c) => (<li key={c}>{c}</li>))}</ul>
          <div className="btn-row" data-reveal>
            <Link className="btn btn--violet" href="/plan-your-event" data-magnetic>Tell us your venue</Link>
          </div>
        </div>
      </section>

      <section className="section section--mist">
        <div className="wrap">
          <span className="eyebrow" data-reveal>At real events</span>
          <h2 className="mega" data-reveal>From our weddings <em>and celebrations.</em></h2>
          <div className="grid grid--3" style={{ marginTop: "2rem" }} data-reveal-group>
            {floor.slice(0, 6).map((p) => (
              <div className="card" key={p.src} data-tilt><Image className="card__img" src={p.src} alt={p.alt} width={p.width} height={p.height} sizes="(min-width: 760px) 380px, 100vw" /></div>
            ))}
          </div>
          <div className="btn-row"><Link className="btn btn--violet" href="/our-work" data-magnetic>See all our work</Link></div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <span className="eyebrow" data-reveal>Pairs well with</span>
          <h2 className="mega" data-reveal>Build the <em>whole entrance.</em></h2>
          <div className="grid grid--2" style={{ marginTop: "1.6rem" }} data-reveal-group>
            {pair.map((s) => {
              const l = solutionLink(s);
              return (
                <div className="card" key={s.slug} data-tilt><div className="card__body">
                  <h3>{s.name}</h3><p>{s.short}</p>
                  {l.external ? <a className="btn btn--violet" href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a> : <Link className="btn btn--violet" href={l.href}>{l.label}</Link>}
                </div></div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section--mist">
        <div className="wrap" style={{ maxWidth: 820 }}>
          <span className="eyebrow" data-reveal>Questions</span>
          <h2 className="mega" data-reveal>Good <em>to know.</em></h2>
          <div data-reveal><Faq items={faqs} /></div>
        </div>
      </section>

      <section className="section section--dark section--glow final">
        <div className="wrap center">
          <h2 className="mega" data-reveal>Is the date <em>still free?</em></h2>
          <div className="btn-row" style={{ justifyContent: "center" }} data-reveal>
            <Link className="btn btn--lime btn--xl" href="/plan-your-event" data-magnetic>Check your date</Link>
            <ShareButton title="Floor projection" className="btn btn--ghost btn--xl" />
          </div>
        </div>
      </section>
      <Interactions />
    </>
  );
}
