"use client";

import { useRef } from "react";
import { MOTION_OK, SplitText, gsap, useGSAP } from "@/lib/gsap";

/** A paragraph whose words fill in from faint to full as you scroll through it (SplitText + scrubbed ScrollTrigger). Always readable. */
export default function ReadingText({ children, className }: { children: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useGSAP(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const split = SplitText.create(el, { type: "words" });
      gsap.fromTo(split.words, { opacity: 0.22 }, {
        opacity: 1, stagger: 0.1, ease: "none",
        scrollTrigger: { trigger: el, start: "top 85%", end: "bottom 55%", scrub: true },
      });
      return () => split.revert();
    });
    return () => mm.revert();
  }, { scope: ref });

  return <p ref={ref} className={className}>{children}</p>;
}
