"use client";

import { useState } from "react";
import { solutions } from "@/lib/solutions";
import { ScrollTrigger, gsap, useGSAP } from "@/lib/gsap";

/** A sticky list of the five experiences that follows your scroll and jumps to a row when clicked. */
export default function ShowcaseIndex() {
  const [active, setActive] = useState(0);

  useGSAP(() => {
    solutions.forEach((s, i) => {
      const el = document.getElementById(`exp-${s.slug}`);
      if (!el) return;
      ScrollTrigger.create({ trigger: el, start: "top 55%", end: "bottom 55%", onToggle: (self) => { if (self.isActive) setActive(i); } });
    });
  });

  const jump = (slug: string) => {
    const el = document.getElementById(`exp-${slug}`);
    if (!el) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.to(window, { scrollTo: { y: el, offsetY: 90 }, duration: calm ? 0 : 0.9, ease: "power2.inOut" });
  };

  return (
    <nav className="sxindex" aria-label="The five experiences">
      <ol>
        {solutions.map((s, i) => (
          <li key={s.slug}>
            <a href={`#exp-${s.slug}`} className={active === i ? "on" : ""} aria-current={active === i ? "true" : undefined} onClick={(e) => { e.preventDefault(); jump(s.slug); }}>
              <b>0{i + 1}</b> {s.name}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
