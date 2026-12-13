"use client";

import { ReactNode, useRef, useState } from "react";
import { STAGE_QUERY, gsap, useGSAP } from "@/lib/gsap";
import type { ScrollTrigger } from "gsap/ScrollTrigger";
import { jumpTo } from "@/lib/scroll";
import { solutions } from "@/lib/solutions";

// One simple outline per experience; MorphSVG blends between them as you scroll.
const SHAPES = [
  "M20 12 H80 a8 8 0 0 1 8 8 V80 a8 8 0 0 1 -8 8 H20 a8 8 0 0 1 -8 -8 V20 a8 8 0 0 1 8 -8 Z", // photo booth
  "M32 26 H68 L92 80 H8 Z", // a floor in perspective
  "M50 10 L90 86 H10 Z", // a cone of light
  "M50 10 A40 40 0 1 1 49.99 10 Z", // a spinning fan
  "M14 88 V44 L50 14 L86 44 V88 Z", // a building
];
const NODES = [0, 25, 50, 75, 100];

/**
 * Wraps the five experience rows. On tall desktop screens the section PINS and the rows swap as you scroll (scrubbed),
 * with a MorphSVG emblem that changes shape and a DrawSVG route that draws itself. On phones, short screens and
 * reduced motion it is a normal list of rows. All five rows are always in the page content.
 */
export default function ExperienceStage({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<ScrollTrigger | null>(null);
  const duration = useRef(1);
  const [active, setActive] = useState(0);
  const [live, setLive] = useState(false);

  useGSAP(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();

    mm.add(STAGE_QUERY, () => {
      setLive(true);
      el.classList.add("stage--live");
      const rows = gsap.utils.toArray<HTMLElement>(".sx", el);
      const n = rows.length;
      const emblem = el.querySelector<SVGPathElement>(".stage__emblem path");
      const route = el.querySelector<SVGPathElement>(".stage__route line");
      const nodes = gsap.utils.toArray<SVGElement>(".stage__route circle", el);

      gsap.set(rows, { autoAlpha: 0, x: 90 });
      gsap.set(rows[0], { autoAlpha: 1, x: 0 });
      if (route) gsap.set(route, { drawSVG: "0%" });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: el, start: "top 70px", end: () => `+=${n * 78}%`, pin: true, scrub: 0.7, anticipatePin: 1, invalidateOnRefresh: true,
          // A row is "current" once its entrance is more than half done, not when the previous one starts leaving.
          onUpdate: (self) => setActive(Math.min(n - 1, Math.floor(self.progress * duration.current + 0.3))),
        },
      });
      trigger.current = tl.scrollTrigger ?? null;
      for (let i = 1; i < n; i++) {
        tl.to(rows[i - 1], { autoAlpha: 0, x: -90, duration: 0.4 }, i - 0.55);
        tl.fromTo(rows[i], { autoAlpha: 0, x: 90 }, { autoAlpha: 1, x: 0, duration: 0.4 }, i - 0.45);
        if (emblem) tl.to(emblem, { morphSVG: { shape: SHAPES[i], shapeIndex: "auto" }, duration: 0.5, ease: "power1.inOut" }, i - 0.55);
        if (route) tl.to(route, { drawSVG: `${(i / (n - 1)) * 100}%`, duration: 0.5 }, i - 0.55);
        if (nodes[i]) tl.to(nodes[i], { attr: { fill: "#5002b0" }, duration: 0.1 }, i - 0.3);
      }
      duration.current = tl.duration();

      return () => {
        el.classList.remove("stage--live");
        setLive(false);
        trigger.current = null;
        gsap.set(rows, { clearProps: "all" });
      };
    });
    return () => mm.revert();
  }, { scope: root });

  const go = (i: number) => {
    const st = trigger.current;
    if (live && st) {
      const p = Math.min(1, i / duration.current);
      gsap.to(window, { scrollTo: st.start + p * (st.end - st.start), duration: 0.9, ease: "power2.inOut" });
    } else {
      jumpTo(`exp-${solutions[i].slug}`);
    }
  };

  return (
    <div className="sxlayout" ref={root} data-stage>
      <nav className="sxindex" aria-label="The five experiences">
        <ol>
          {solutions.map((s, i) => (
            <li key={s.slug}>
              <a href={`#exp-${s.slug}`} className={active === i ? "on" : ""} aria-current={active === i ? "true" : undefined} onClick={(e) => { e.preventDefault(); go(i); }}>
                <b>0{i + 1}</b> {s.name}
              </a>
            </li>
          ))}
        </ol>
        <svg className="stage__emblem" viewBox="0 0 100 100" aria-hidden><path d={SHAPES[0]} /></svg>
      </nav>
      <div className="sxstage">
        {children}
        <svg className="stage__route" viewBox="0 0 400 24" preserveAspectRatio="none" aria-hidden>
          <line x1="0" y1="12" x2="400" y2="12" className="stage__track" />
          <line x1="0" y1="12" x2="400" y2="12" className="stage__draw" />
          {NODES.map((x, i) => (<circle key={i} cx={x === 0 ? 5 : x === 100 ? 395 : (x / 100) * 400} cy="12" r="5" fill={i === 0 ? "#5002b0" : "#e0d8ec"} />))}
        </svg>
      </div>
    </div>
  );
}
