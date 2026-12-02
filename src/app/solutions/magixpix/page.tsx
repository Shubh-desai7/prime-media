import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Faq from "@/components/Faq";
import Hero from "@/components/Hero";
import Interactions from "@/components/Interactions";
import KeepsakeBuilder from "@/components/KeepsakeBuilder";
import LoopVideo from "@/components/LoopVideo";
import ShareButton from "@/components/ShareButton";
import { byName, photos } from "@/lib/photos";
import { solutionBySlug, solutionLink } from "@/lib/solutions";

export const metadata: Metadata = {
  title: "MagixPix photo booth with printed and digital copies",
  description: "A photo booth where every guest takes the night home: customised prints in paper, wooden and non-frame formats, plus digital copies by email and WhatsApp. Across Gujarat and Maharashtra.",
};

const booth = photos.filter((p) => p.tag === "booth");

const flow = [
  { t: "Step up to the booth", d: "A large touchscreen in a stage-style frame invites guests in." },
  { t: "Add your details", d: "Guests can type their name and email on the screen for their digital copy, or skip." },
  { t: "Pose and smile", d: "The booth counts down and takes the photo, with a frame and theme shaped around the event." },
  { t: "Take it home", d: "A printed keepsake in hand, and a digital copy by email and WhatsApp." },
];

const checks = ["Power near the setup", "A standing area and space for a queue", "Where guests will find it", "Setup time before guests arrive"];

const faqs = [
  { q: "What do guests get?", a: "A printed copy to take home that night, plus a digital copy sent by email or WhatsApp." },
  { q: "What print formats are available?", a: "Prints come on different paper types, in wooden frame and non-frame formats. Our team will show you the options and help you choose." },
  { q: "Can the keepsake carry our client's names and theme?", a: "Yes. Names, the date, colours and the design can be shaped around the event. Tell us the theme and we will take it from there." },
  { q: "Who runs it?", a: "We do. Our crew brings the booth, sets it up and runs it for the time you book." },
  { q: "Does it work in a lit venue?", a: "Yes. Unlike our light-based solutions, MagixPix works in lit venues, so it is a safe choice for daytime events." },
  { q: "Can it be permanent?", a: "A permanent setup can be done if needed, for example in a mall or showroom. Tell us about the space." },
  { q: "Which areas do you serve?", a: "Across Gujarat and Maharashtra, and we have delivered 50+ weddings in both states." },
];

export default function MagixPixPage() {
  const pair = [solutionBySlug("floor-projection"), solutionBySlug("gobo-lens-projection")];
  return (
    <>
      <Hero
        compact
        bg={byName("booth-curtain").src}
        eyebrow="MagixPix photo booth · Take something home"
        words={[{ t: "Every" }, { t: "guest" }, { t: "takes", em: true }, { t: "the", em: true }, { t: "night", em: true }, { t: "home.", em: true }]}
        lead="A photo booth with a themed print in every guest's hand and a digital copy on their phone. We bring it, set it up and run it for your client's event."
        actions={
          <>
            <Link className="btn btn--lime" href="/plan-your-event" data-magnetic>Check your date</Link>
            <ShareButton title="MagixPix photo booth" />
          </>
        }
      />
      <div className="beam" aria-hidden />

      <section className="section section--dark section--glow">
        <div className="wrap split">
          <div data-reveal="scale">
            <LoopVideo className="lv--phone lv--small" src="/video/booth-demo.mp4" poster="/images/posters/booth-demo.jpg" ratio="4 / 3" caption="A guest using MagixPix at an event" />
          </div>
          <div>
            <span className="eyebrow" data-reveal>How a guest uses it</span>
            <h2 className="mega" data-reveal>Four easy steps. <em>One keepsake.</em></h2>
            <ol className="flow" data-reveal-group>
              {flow.map((x) => (<li key={x.t}><div><h3>{x.t}</h3><p>{x.d}</p></div></li>))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split split--rev">
          <div className="frame" data-reveal="scale">
            <Image src={byName("prints-red").src} alt={byName("prints-red").alt} width={1600} height={1195} sizes="(min-width: 900px) 560px, 100vw" />
          </div>
          <div>
            <span className="eyebrow" data-reveal>The keepsake</span>
            <h2 className="mega" data-reveal>Photos on phones get forgotten. <em>Prints don&apos;t.</em></h2>
            <ul className="checks" data-reveal>
              <li>Printed copies on different paper types</li>
              <li>Wooden frame and non-frame formats</li>
              <li>Customised with names, date and design</li>
              <li>Digital copies by email and WhatsApp</li>
              <li>Works in lit venues, rented per event</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section section--mist">
        <div className="wrap">
          <span className="eyebrow" data-reveal>Design the keepsake</span>
          <h2 className="mega" data-reveal>Show your client <em>their names.</em></h2>
          <p className="lead" style={{ marginBottom: "2rem" }} data-reveal>A quick preview. The final design is fully customisable, and our team will shape it with you.</p>
          <div data-reveal><KeepsakeBuilder /></div>
        </div>
      </section>

      <section className="section">
        <div className="wrap" style={{ maxWidth: 900 }}>
          <span className="eyebrow" data-reveal>What we&apos;ll check with you</span>
          <h2 className="mega" data-reveal>Simple to <em>fit in.</em></h2>
          <ul className="checks" data-reveal>{checks.map((c) => (<li key={c}>{c}</li>))}</ul>
          <div className="btn-row" data-reveal><Link className="btn btn--violet" href="/plan-your-event" data-magnetic>Tell us your venue</Link></div>
        </div>
      </section>

      <section className="section section--mist">
        <div className="wrap">
          <span className="eyebrow" data-reveal>At real events</span>
          <h2 className="mega" data-reveal>Guests, props <em>and prints.</em></h2>
          <div className="grid grid--3" style={{ marginTop: "2rem" }} data-reveal-group>
            {booth.slice(0, 6).map((p) => (
              <div className="card" key={p.src} data-tilt><Image className="card__img" src={p.src} alt={p.alt} width={p.width} height={p.height} sizes="(min-width: 760px) 380px, 100vw" /></div>
            ))}
          </div>
          <div className="btn-row"><Link className="btn btn--violet" href="/our-work" data-magnetic>See all our work</Link></div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <span className="eyebrow" data-reveal>Pairs well with</span>
          <h2 className="mega" data-reveal>Make the <em>keepsake personal.</em></h2>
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
            <ShareButton title="MagixPix photo booth" className="btn btn--ghost btn--xl" />
          </div>
        </div>
      </section>
      <Interactions />
    </>
  );
}
