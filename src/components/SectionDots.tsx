"use client";

import { useState } from "react";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";
import { jumpTo } from "@/lib/scroll";

const SECTIONS: [string, string][] = [
  ["s-hero", "Welcome"],
  ["s-plan", "Your event"],
  ["s-experiences", "Experiences"],
  ["s-how", "How we work"],
  ["s-connect", "Connect"],
  ["s-faq", "FAQ"],
  ["s-outro", "Check your date"],
];

/** A small side index for the long home page: shows where you are and jumps to any section. Desktop only. */
export default function SectionDots() {
  const [active, setActive] = useState(0);

  useGSAP(() => {
    SECTIONS.forEach(([id], i) => {
      const el = document.getElementById(id);
      if (!el) return;
      ScrollTrigger.create({ trigger: el, start: "top 50%", end: "bottom 50%", onToggle: (self) => { if (self.isActive) setActive(i); } });
    });
  });

  return (
    <nav className="dots" aria-label="Sections of this page">
      <ol>
        {SECTIONS.map(([id, label], i) => (
          <li key={id}>
            <a href={`#${id}`} className={active === i ? "on" : ""} aria-current={active === i ? "true" : undefined} onClick={(e) => { e.preventDefault(); jumpTo(id, 70); }}>
              <span>{label}</span>
              <i aria-hidden />
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
