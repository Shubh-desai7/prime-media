"use client";

import { useRef } from "react";
import { MOTION_OK, ScrollTrigger, gsap, useGSAP } from "@/lib/gsap";

type Step = { t: string; d: string };

/** The four steps with a line that fills as you scroll, lighting each step in turn. Without motion, every step simply shows. */
export default function HowSteps({ steps }: { steps: Step[] }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      el.classList.add("how--live");
      const items = gsap.utils.toArray<HTMLElement>(".how__item", el);
      gsap.fromTo(el, { "--p": 0 }, { "--p": 1, ease: "none", scrollTrigger: { trigger: el, start: "top 70%", end: "bottom 60%", scrub: 0.4 } });
      items.forEach((li) => {
        ScrollTrigger.create({ trigger: li, start: "top 72%", onEnter: () => li.classList.add("on"), onLeaveBack: () => li.classList.remove("on") });
      });
      return () => el.classList.remove("how--live");
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <div className="how" ref={root}>
      <span className="how__line" aria-hidden><i /></span>
      <ol className="how__list">
        {steps.map((s, i) => (
          <li className="how__item on" key={s.t}>
            <span className="how__n">{i + 1}</span>
            <h3>{s.t}</h3>
            <p>{s.d}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
