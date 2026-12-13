"use client";

import { useRef } from "react";
import { MOTION_OK, ScrollTrigger, gsap, useGSAP } from "@/lib/gsap";

/** A small "back to top" button that appears after you scroll down (ScrollTrigger + ScrollTo). */
export default function BackToTop() {
  const btn = useRef<HTMLButtonElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.set(btn.current, { autoAlpha: 0, y: 12 });
      const st = ScrollTrigger.create({
        start: 900, end: "max",
        onToggle: (self) => gsap.to(btn.current, { autoAlpha: self.isActive ? 1 : 0, y: self.isActive ? 0 : 12, duration: 0.3, overwrite: "auto" }),
      });
      return () => st.kill();
    });
    return () => mm.revert();
  });

  return (
    <button ref={btn} type="button" className="totop" aria-label="Back to top"
      onClick={() => gsap.to(window, { scrollTo: 0, duration: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1.1, ease: "power3.inOut" })}>
      <svg viewBox="0 0 24 24" aria-hidden><path d="M12 19V5M5 12l7-7 7 7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </button>
  );
}
