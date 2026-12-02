import Link from "next/link";
import { solutionLink, solutions, type Solution } from "@/lib/solutions";

function Tags({ s }: { s: Solution }) {
  return (
    <div className="sc__tags">
      <span className="tag">{s.light === "low" ? "Best in low light" : "Works in lit venues"}</span>
      <span className="tag">{s.also_sold ? "Rented · can be sold" : "Rented"}</span>
      {s.proof === "request" && <span className="tag tag--warn">Proof on request</span>}
    </div>
  );
}

/** The five solutions. `compact` is for the home page; the hub shows the full comparison. */
export default function SolutionCards({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`sc${compact ? " sc--compact" : ""}`} data-reveal-group>
      {solutions.map((s, i) => {
        const l = solutionLink(s);
        const body = (
          <>
            <b className="sc__n">0{i + 1}</b>
            <h3>{s.name}</h3>
            <p>{s.short}</p>
            {!compact && (
              <ul className="sc__best">
                {s.best.map((b) => (<li key={b}>{b}</li>))}
              </ul>
            )}
            <Tags s={s} />
            {!compact && <p className="sc__lead">{s.lead}</p>}
            <span className="sc__go">{l.label} →</span>
          </>
        );
        return l.external ? (
          <a key={s.slug} className={`sc__card sc__card--${s.slug}`} href={l.href} target="_blank" rel="noopener noreferrer" data-tilt data-cursor="Ask">
            {body}
          </a>
        ) : (
          <Link key={s.slug} className={`sc__card sc__card--${s.slug}`} href={l.href} data-tilt data-cursor="Explore">
            {body}
          </Link>
        );
      })}
    </div>
  );
}
