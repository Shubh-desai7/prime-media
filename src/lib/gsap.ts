"use client";

import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

// Register once. Import { gsap, ScrollTrigger, ... } from "@/lib/gsap" in client components only.
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, Draggable, SplitText, useGSAP);
  // Animations must finish in real time even when frames are slow (background tab, embedded preview, busy phone).
  // GSAP's default "lag smoothing" would instead slow time down and leave content half-animated.
  gsap.ticker.lagSmoothing(0);
  // Mobile address bars resize the viewport while scrolling; do not re-measure every time.
  ScrollTrigger.config({ ignoreMobileResize: true });
  // Dev-only handle so animations can be stepped manually in throttled/headless browsers.
  if (process.env.NODE_ENV !== "production") Object.assign(window, { __gsap: gsap, __ST: ScrollTrigger });
}

export { gsap, ScrollTrigger, Draggable, SplitText, useGSAP };

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const FINE_POINTER = "(hover: hover) and (pointer: fine)";
