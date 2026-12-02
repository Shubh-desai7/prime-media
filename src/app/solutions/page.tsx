import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero";
import Interactions from "@/components/Interactions";
import LightsOff from "@/components/LightsOff";
import SolutionCards from "@/components/SolutionCards";
import SolutionFinder from "@/components/SolutionFinder";
import { solutionBySlug, solutionLink } from "@/lib/solutions";

export const metadata: Metadata = {
  title: "Solutions: floor projection, photo booth, gobo, 3D fan, projection mapping",
  description: "Compare Prime Media's five experiences for event teams: floor projection, MagixPix photo booth, gobo lens projection, 3D fan and projection mapping.",
};

const bundles = [
  { t: "Entrance", d: "Greet guests with a welcome floor and a name or monogram in light.", items: ["floor-projection", "gobo-lens-projection"] },
  { t: "Reception", d: "Give every guest a themed keepsake, printed and digital.", items: ["magixpix"] },
  { t: "Grand finale", d: "Turn the stage or venue into the show, with a floating centrepiece.", items: ["projection-mapping", "3d-fan"] },
];

export default function SolutionsPage() {
  return (
    <>
      <Hero
        compact
        bg="/images/floor/corridor.jpg"
        eyebrow="Solutions"
        words={[{ t: "Five" }, { t: "experiences." }, { t: "One", em: true }, { t: "crew.", em: true }]}
        lead="Compare floor projection, MagixPix, gobo lens projection, the 3D fan and projection mapping. Mix them into one plan for your client's event."
        actions={
          <>
            <Link className="btn btn--lime" href="/plan-your-event" data-magnetic>Check your date</Link>
            <a className="btn btn--ghost" href="#finder" data-magnetic>Find my fit ↓</a>
          </>
        }
      />
      <div className="beam" aria-hidden />

      <section className="section section--dark section--glow">
        <div className="wrap">
          <span className="eyebrow" data-reveal>Compare</span>
          <h2 className="mega" data-reveal>Pick the <em>right wow.</em></h2>
          <p className="lead" data-reveal>Where a solution has no footage of ours yet, it says so. We would rather show you live than borrow someone else&apos;s clip.</p>
          <div style={{ marginTop: "2rem" }}><SolutionCards /></div>
        </div>
      </section>

      <section className="section" id="finder">
        <div className="wrap" style={{ maxWidth: 900 }}>
          <span className="eyebrow" data-reveal>Solution finder</span>
          <h2 className="mega" data-reveal>Three questions, <em>one setup.</em></h2>
          <div style={{ marginTop: "1.6rem" }} data-reveal><SolutionFinder /></div>
        </div>
      </section>

      <section className="section section--mist">
        <div className="wrap">
          <span className="eyebrow" data-reveal>Bundles by moment</span>
          <h2 className="mega" data-reveal>Plan the night <em>moment by moment.</em></h2>
          <div className="moments" style={{ marginTop: "2rem" }} data-reveal-group>
            {bundles.map((b) => (
              <div className="moment" key={b.t} data-tilt>
                <h3>{b.t}</h3>
                <p>{b.d}</p>
                <div className="chipset">
                  {b.items.map((i) => {
                    const s = solutionBySlug(i);
                    const l = solutionLink(s);
                    return l.external ? (
                      <a key={i} href={l.href} target="_blank" rel="noopener noreferrer"><span>{s.name}</span></a>
                    ) : (
                      <Link key={i} href={l.href}><span>{s.name}</span></Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark section--glow">
        <div className="wrap" style={{ maxWidth: 980 }}>
          <span className="eyebrow" data-reveal>Lighting matters</span>
          <h2 className="mega" data-reveal>Four are made of light. <em>Flip the switch.</em></h2>
          <div style={{ marginTop: "1.6rem" }} data-reveal="scale"><LightsOff /></div>
        </div>
      </section>

      <section className="section section--dark section--glow final">
        <div className="wrap center">
          <h2 className="mega" data-reveal>Tell us the date. <em>We&apos;ll shape the rest.</em></h2>
          <div className="btn-row" style={{ justifyContent: "center" }} data-reveal>
            <Link className="btn btn--lime btn--xl" href="/plan-your-event" data-magnetic>Check your date</Link>
          </div>
        </div>
      </section>
      <Interactions />
    </>
  );
}
