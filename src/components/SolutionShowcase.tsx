import Link from "next/link";
import LoopVideo from "@/components/LoopVideo";
import Motif from "@/components/Motif";
import PrintStack from "@/components/PrintStack";
import { solutionLink, solutions, type Solution } from "@/lib/solutions";

function Media({ s }: { s: Solution }) {
  if (s.slug === "floor-projection") {
    return (
      <>
        <LoopVideo src="/video/welcome-floor.mp4" poster="/images/posters/welcome-floor.jpg" ratio="16 / 10" parallax />
        <p className="sx__cap">Our welcome floor at a wedding entrance.</p>
      </>
    );
  }
  if (s.slug === "magixpix") {
    return (
      <>
        <PrintStack />
        <p className="sx__cap">Printed keepsakes from our events. Hover to fan them out, or press to bring the next one forward.</p>
      </>
    );
  }
  const kind = s.slug === "gobo-lens-projection" ? "gobo" : s.slug === "3d-fan" ? "fan" : "mapping";
  return (
    <>
      <Motif kind={kind} />
      <p className="sx__cap">
        Illustration: {kind === "gobo" ? "move your pointer to steer the light" : kind === "fan" ? "hover to speed up the fan" : "tap the windows to light them"}.
        We would rather show you live than borrow someone else&apos;s clip.
      </p>
    </>
  );
}

/** The five solutions as calm, alternating rows: real footage where we have it, an honest illustration where we do not. */
export default function SolutionShowcase() {
  return (
    <div className="sxs">
      {solutions.map((s, i) => {
        const l = solutionLink(s);
        return (
          <article key={s.slug} id={`exp-${s.slug}`} className={`sx${i % 2 ? " sx--rev" : ""}`}>
            <figure className="sx__media" data-reveal={i % 2 ? "right" : "left"}><Media s={s} /></figure>
            <div className="sx__body" data-reveal={i % 2 ? "left" : "right"}>
              <span className="sx__n">0{i + 1}</span>
              <h3>{s.name}</h3>
              <p className="sx__lead">{s.short}</p>
              <p>{s.detail}</p>
              <ul className="chips2">{s.best.map((b) => (<li key={b}>{b}</li>))}</ul>
              <p className="sx__meta">
                {s.light === "low" ? "Best in low light" : "Works in lit venues"} · {s.also_sold ? "Rented, can also be sold" : "Rented"}
                {s.proof === "request" ? " · Proof on request" : ""}
              </p>
              {l.external ? (
                <a className="sx__go" href={l.href} target="_blank" rel="noopener noreferrer">{l.label} →</a>
              ) : (
                <Link className="sx__go" href={l.href}>{l.label} →</Link>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
