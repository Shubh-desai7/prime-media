"use client";

import { FINE_POINTER, MOTION_OK, ScrollTrigger, SplitText, gsap, useGSAP } from "@/lib/gsap";

/**
 * Site-wide motion layer. Pages stay server-rendered and simply opt in with data attributes:
 *   data-reveal            fade/slide up on scroll ("left" | "right" | "scale" variants)
 *   data-reveal-group      reveal its direct children one after another
 *   data-magnetic          button/link gently pulls toward the cursor
 *   data-tilt              card tilts in 3D toward the cursor
 * Everything is skipped under prefers-reduced-motion.
 *
 * IMPORTANT: render <Interactions /> as the LAST child inside each page, not in the layout. It writes inline styles onto
 * page elements, so it must hydrate after them (the layout hydrates before the page boundary, which causes hydration warnings).
 */
export default function Interactions() {

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        // Scroll reveals
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          if (el.classList.contains("mega")) return; // headings are revealed line by line below
          const v = el.dataset.reveal;
          gsap.from(el, {
            autoAlpha: 0,
            y: v === "left" || v === "right" || v === "scale" ? 0 : 46,
            x: v === "left" ? -60 : v === "right" ? 60 : 0,
            scale: v === "scale" ? 0.88 : 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
        });
        // Headings rise line by line out of a mask.
        gsap.utils.toArray<HTMLElement>(".mega").forEach((el) => {
          SplitText.create(el, {
            type: "lines", mask: "lines", autoSplit: true,
            onSplit: (self) => gsap.from(self.lines, {
              yPercent: 105, duration: 0.9, stagger: 0.09, ease: "power3.out",
              scrollTrigger: { trigger: el, start: "top 88%", once: true },
            }),
          });
        });
        gsap.utils.toArray<HTMLElement>("[data-reveal-group]").forEach((group) => {
          gsap.from(group.children, {
            autoAlpha: 0,
            y: 50,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.12,
            scrollTrigger: { trigger: group, start: "top 85%", once: true },
          });
        });
      });

      mm.add(`${MOTION_OK} and ${FINE_POINTER}`, () => {
        const cleanups: Array<() => void> = [];

        // Magnetic buttons
        gsap.utils.toArray<HTMLElement>("[data-magnetic]").forEach((el) => {
          const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
          const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });
          const move = (e: PointerEvent) => {
            const r = el.getBoundingClientRect();
            xTo((e.clientX - (r.left + r.width / 2)) * 0.16);
            yTo((e.clientY - (r.top + r.height / 2)) * 0.22);
          };
          const leave = () => { xTo(0); yTo(0); };
          el.addEventListener("pointermove", move);
          el.addEventListener("pointerleave", leave);
          cleanups.push(() => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); });
        });

        // 3D tilt cards
        gsap.utils.toArray<HTMLElement>("[data-tilt]").forEach((el) => {
          gsap.set(el, { transformPerspective: 900, transformOrigin: "center" });
          const rx = gsap.quickTo(el, "rotationX", { duration: 0.5, ease: "power2.out" });
          const ry = gsap.quickTo(el, "rotationY", { duration: 0.5, ease: "power2.out" });
          const move = (e: PointerEvent) => {
            const r = el.getBoundingClientRect();
            ry(((e.clientX - r.left) / r.width - 0.5) * 5);
            rx(-((e.clientY - r.top) / r.height - 0.5) * 5);
          };
          const leave = () => { rx(0); ry(0); };
          el.addEventListener("pointermove", move);
          el.addEventListener("pointerleave", leave);
          cleanups.push(() => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); });
        });

        return () => cleanups.forEach((f) => f());
      });

      // Images, video and fonts change the page height after triggers are measured, so re-measure whenever the height changes.
      let timer = window.setTimeout(() => ScrollTrigger.refresh(), 400);
      const ro = new ResizeObserver(() => {
        window.clearTimeout(timer);
        timer = window.setTimeout(() => ScrollTrigger.refresh(), 200);
      });
      ro.observe(document.body);
      return () => { window.clearTimeout(timer); ro.disconnect(); mm.revert(); };
    },
    { dependencies: [] },
  );

  return null;
}
