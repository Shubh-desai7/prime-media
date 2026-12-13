"use client";

import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { Observer } from "gsap/Observer";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

// Register once. Import from "@/lib/gsap" in client components only.
// Everything on https://gsap.com/scroll/ is registered here: ScrollTrigger (start/end, scrub, pin, markers, matchMedia),
// ScrollSmoother (smooth scroll, data-speed, data-lag), Observer, ScrollTo, plus DrawSVG and MorphSVG for "draw" and "morph".
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, ScrollSmoother, ScrollToPlugin, Observer, Draggable, SplitText, DrawSVGPlugin, MorphSVGPlugin, useGSAP);
  // Animations must finish in real time even when frames are slow (background tab, embedded preview, busy phone).
  // GSAP's default "lag smoothing" would instead slow time down and leave content half-animated.
  gsap.ticker.lagSmoothing(0);
  // Mobile address bars resize the viewport while scrolling; do not re-measure every time.
  ScrollTrigger.config({ ignoreMobileResize: true });
  // Debug: add #markers to any URL to see ScrollTrigger start/end markers.
  if (window.location.hash.includes("markers")) ScrollTrigger.defaults({ markers: true });
  // Dev-only handle so animations can be stepped manually in throttled/headless browsers.
  if (process.env.NODE_ENV !== "production") Object.assign(window, { __gsap: gsap, __ST: ScrollTrigger });
}

export { gsap, ScrollTrigger, ScrollSmoother, Observer, Draggable, SplitText, DrawSVGPlugin, MorphSVGPlugin, useGSAP };

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const FINE_POINTER = "(hover: hover) and (pointer: fine)";
/** Wide, tall screens that get the pinned, scrubbed "stage" sections. Everything else gets normal flowing sections. */
export const STAGE_QUERY = `${MOTION_OK} and (min-width: 1000px) and (min-height: 620px)`;
