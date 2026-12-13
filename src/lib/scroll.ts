"use client";

import { gsap } from "@/lib/gsap";

/** Smoothly scroll to an element by id, leaving room for the sticky header. Instant under reduced motion. */
export function jumpTo(id: string, offsetY = 90) {
  const el = document.getElementById(id);
  if (!el) return;
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  gsap.to(window, { scrollTo: { y: el, offsetY }, duration: calm ? 0 : 0.9, ease: "power2.inOut" });
}
