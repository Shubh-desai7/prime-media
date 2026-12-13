"use client";

import { useRef } from "react";
import { MOTION_OK, gsap, useGSAP } from "@/lib/gsap";

/** A thin reading-progress line at the top of the page. */
export default function ScrollProgress() {
  const bar = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.set(bar.current, { scaleX: 0, transformOrigin: "0 50%" });
      gsap.to(bar.current, {
        scaleX: 1, ease: "none",
        scrollTrigger: { trigger: document.documentElement, start: "top top", end: "bottom bottom", scrub: 0.2 },
      });
    });
    return () => mm.revert();
  });

  return <div className="progress" aria-hidden><i ref={bar} /></div>;
}
