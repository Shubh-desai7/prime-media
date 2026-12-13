"use client";

import { useRef } from "react";
import { MOTION_OK, STAGE_QUERY, ScrollTrigger, gsap, useGSAP } from "@/lib/gsap";

type Step = { t: string; d: string };

/**
 * The four steps. On tall desktop screens the section PINS and a DrawSVG line draws across as each step slides in and lights up
 * (scrubbed). Elsewhere the steps light up as they scroll past. Without motion, every step simply shows.
 */
export default function HowSteps({ steps }: { steps: Step[] }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();

    mm.add(STAGE_QUERY, () => {
      const section = el.closest("section");
      const items = gsap.utils.toArray<HTMLElement>(".how__item", el);
      const draw = el.querySelector<SVGLineElement>(".how__draw");
      el.classList.add("how--pinned");
      items.forEach((li) => li.classList.remove("on"));
      gsap.set(items, { autoAlpha: 0.25, y: 40 });
      if (draw) gsap.set(draw, { drawSVG: "0%" });
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: section ?? el, start: "top 65px", end: "+=85%", pin: section ?? el, scrub: 0.6, anticipatePin: 1, invalidateOnRefresh: true },
      });
      items.forEach((li, i) => {
        tl.to(li, { autoAlpha: 1, y: 0, duration: 0.6, onStart: () => li.classList.add("on"), onReverseComplete: () => li.classList.remove("on") }, i * 0.9);
      });
      if (draw) tl.to(draw, { drawSVG: "100%", duration: items.length * 0.9 }, 0);
      return () => {
        el.classList.remove("how--pinned");
        items.forEach((li) => li.classList.add("on"));
        gsap.set(items, { clearProps: "all" });
      };
    });

    mm.add(MOTION_OK, () => {
      if (window.matchMedia(STAGE_QUERY).matches) return;
      el.classList.add("how--live");
      const items = gsap.utils.toArray<HTMLElement>(".how__item", el);
      items.forEach((li) => {
        ScrollTrigger.create({ trigger: li, start: "top 80%", onEnter: () => li.classList.add("on"), onLeaveBack: () => li.classList.remove("on") });
      });
      return () => el.classList.remove("how--live");
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <div className="how" ref={root}>
      <svg className="how__line" viewBox="0 0 100 2" preserveAspectRatio="none" aria-hidden>
        <line className="how__track" x1="0" y1="1" x2="100" y2="1" vectorEffect="non-scaling-stroke" />
        <line className="how__draw" x1="0" y1="1" x2="100" y2="1" vectorEffect="non-scaling-stroke" />
      </svg>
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
