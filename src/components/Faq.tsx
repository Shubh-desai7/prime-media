"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";

export type FaqItem = { q: string; a: string };

/** Accessible accordion with a smooth height animation. One answer open at a time. */
export default function Faq({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const panels = useRef<(HTMLDivElement | null)[]>([]);
  const first = useRef(true);

  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    panels.current.forEach((p, i) => {
      if (!p) return;
      const isOpen = open === i;
      if (first.current) { gsap.set(p, { height: 0 }); return; }
      gsap.to(p, { height: isOpen ? "auto" : 0, duration: calm ? 0 : isOpen ? 0.45 : 0.3, ease: "power2.out", overwrite: true });
    });
    first.current = false;
  }, [open]);

  return (
    <div className="faq2">
      {items.map((it, i) => (
        <div className={`faq2__item${open === i ? " is-open" : ""}`} key={it.q}>
          <h3>
            <button type="button" id={`faq-q-${i}`} aria-expanded={open === i} aria-controls={`faq-a-${i}`} onClick={() => setOpen(open === i ? null : i)}>
              <span>{it.q}</span>
              <i aria-hidden />
            </button>
          </h3>
          <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} className="faq2__panel" ref={(el) => { panels.current[i] = el; }} inert={open !== i}>
            <p>{it.a}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
