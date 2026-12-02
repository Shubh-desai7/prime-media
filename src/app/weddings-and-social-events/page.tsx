import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";
import Interactions from "@/components/Interactions";
import ShareButton from "@/components/ShareButton";
import { photos } from "@/lib/photos";
import { site, whatsappLink } from "@/lib/site";
import { solutionBySlug, solutionLink } from "@/lib/solutions";

export const metadata: Metadata = {
  title: "Weddings and social events: experiences your clients talk about",
  description: "For wedding and social event planners across Gujarat and Maharashtra: entrance floors, monograms in light, photo booth keepsakes and grand finales, brought, set up and run by Prime Media.",
};

const moments = [
  { t: "Arrival", d: "Greet guests at the entrance with a welcome that reacts to every step, and the couple's name or monogram in light.", items: ["floor-projection", "gobo-lens-projection"] },
  { t: "Reception", d: "Give every guest a themed keepsake: a printed copy to hold and a digital copy by email and WhatsApp.", items: ["magixpix"] },
  { t: "Grand finale", d: "Turn the stage or venue into the show, with a floating centrepiece for the big moment.", items: ["projection-mapping", "3d-fan"] },
];

const bundles = [
  { t: "Entrance pack", d: "Welcome floor plus a monogram in light, so the entrance is the first thing guests talk about.", items: ["floor-projection", "gobo-lens-projection"] },
  { t: "Reception pack", d: "A MagixPix booth with the couple's frame, for a keepsake every guest takes home.", items: ["magixpix"] },
  { t: "Grand finale", d: "Projection mapping or a 3D fan for a stage moment. Talk to us early.", items: ["projection-mapping", "3d-fan"] },
];

const checks = ["Lighting and the time of day for each moment", "Power near each setup", "Overhead mounting or rigging at the entrance", "The floor, walls and surfaces we will use", "Setup and test time before guests arrive"];

const weddings = photos.filter((p) => ["welcome-sign", "corridor", "prints-frames", "booth-curtain", "wedding-arch", "prints-red"].some((n) => p.src.includes(n)));

function Chips({ items }: { items: string[] }) {
  return (
    <div className="chipset">
      {items.map((i) => {
        const s = solutionBySlug(i);
        const l = solutionLink(s);
        return l.external ? (
          <a key={i} href={l.href} target="_blank" rel="noopener noreferrer"><span>{s.name}</span></a>
        ) : (
          <Link key={i} href={l.href}><span>{s.name}</span></Link>
        );
      })}
    </div>
  );
}

export default function WeddingsPage() {
  return (
    <>
      <Hero
        compact
        video={{ src: "/video/hero.mp4", poster: "/images/posters/hero.jpg" }}
        eyebrow="Weddings & social events · Priority path"
        words={[{ t: "Moments" }, { t: "your" }, { t: "wedding" }, { t: "clients", em: true }, { t: "will", em: true }, { t: "talk", em: true }, { t: "about.", em: true }]}
        lead="From the entrance to the finale, add experiences that make a wedding or social event unforgettable. We bring, set up and run them, so you can focus on the event."
        actions={
          <>
            <Link className="btn btn--lime" href="/plan-your-event" data-magnetic>Check your date</Link>
            <ShareButton title="Weddings and social events" />
          </>
        }
        foot={<span><b>50+</b> weddings across Gujarat &amp; Maharashtra</span>}
      />
      <div className="beam" aria-hidden />

      <section className="section section--dark section--glow">
        <div className="wrap">
          <span className="eyebrow" data-reveal>The wedding in moments</span>
          <h2 className="mega" data-reveal>Plan it <em>moment by moment.</em></h2>
          <div className="moments" style={{ marginTop: "2rem" }} data-reveal-group>
            {moments.map((m) => (
              <div className="moment" key={m.t} data-tilt>
                <h3>{m.t}</h3><p>{m.d}</p><Chips items={m.items} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--mist">
        <div className="wrap">
          <span className="eyebrow" data-reveal>Bundles</span>
          <h2 className="mega" data-reveal>Packages to offer <em>your clients.</em></h2>
          <p className="lead" data-reveal>Mix and match. We tailor each bundle to the venue and the theme.</p>
          <div className="grid grid--3" style={{ marginTop: "2rem" }} data-reveal-group>
            {bundles.map((b) => (
              <div className="card" key={b.t} data-tilt><div className="card__body">
                <h3>{b.t}</h3><p>{b.d}</p><Chips items={b.items} />
                <Link className="btn btn--violet" href="/plan-your-event" data-magnetic>Check your date</Link>
              </div></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <span className="eyebrow" data-reveal>Real weddings</span>
          <h2 className="mega" data-reveal>From our <em>own events.</em></h2>
          <div className="grid grid--3" style={{ marginTop: "2rem" }} data-reveal-group>
            {weddings.map((p) => (
              <div className="card" key={p.src} data-tilt><Image className="card__img" src={p.src} alt={p.alt} width={p.width} height={p.height} sizes="(min-width: 760px) 380px, 100vw" /></div>
            ))}
          </div>
          <div className="btn-row"><Link className="btn btn--violet" href="/our-work" data-magnetic>See all our work</Link></div>
        </div>
      </section>

      <section className="section section--mist">
        <div className="wrap" style={{ maxWidth: 900 }}>
          <span className="eyebrow" data-reveal>What we&apos;ll check at your venue</span>
          <h2 className="mega" data-reveal>Venue first, <em>then the wow.</em></h2>
          <p className="lead" data-reveal>Light-based experiences look best in low light, so we start with your venue. Tell us where and when, and we will advise on what will look best.</p>
          <ul className="checks" data-reveal>{checks.map((c) => (<li key={c}>{c}</li>))}</ul>
          <div className="btn-row" data-reveal>
            <a className="btn btn--violet" href={whatsappLink("Hi Prime Media! I'd like to share a wedding venue and date so you can advise on a setup.")} target="_blank" rel="noopener noreferrer" data-magnetic>Send us the venue</a>
          </div>
        </div>
      </section>

      <section className="section section--dark section--glow final">
        <div className="wrap center">
          <h2 className="mega" data-reveal>Is your client&apos;s date <em>still free?</em></h2>
          <p className="lead center" data-reveal>Speak to {site.poc.name}, our point of contact.</p>
          <div className="btn-row" style={{ justifyContent: "center" }} data-reveal>
            <Link className="btn btn--lime btn--xl" href="/plan-your-event" data-magnetic>Check your date</Link>
            <ShareButton title="Weddings and social events" className="btn btn--ghost btn--xl" />
          </div>
        </div>
      </section>
      <Interactions />
    </>
  );
}
