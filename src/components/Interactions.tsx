"use client";

import { FINE_POINTER, MOTION_OK, ScrollTrigger, SplitText, gsap, useGSAP } from "@/lib/gsap";

/**
 * Site-wide scroll and pointer layer. Pages stay server-rendered and opt in with data attributes:
 *   data-reveal            fade and slide in on scroll ("left" | "right" | "scale" variants)
 *   data-reveal-group      reveal its direct children one after another
 *   data-wipe              a calm top-to-bottom wipe (photos, video)
 *   data-parallax          an image or video drifts slowly inside its frame as you scroll
 *   data-magnetic          buttons and links lean gently toward the pointer
 *   data-tilt              cards tilt a few degrees toward the pointer
 * Headings with class "mega" rise line by line, and their highlighter marker draws itself.
 * Everything is skipped under prefers-reduced-motion.
 *
 * FAIL-SAFE DESIGN: content is only hidden if it is below the fold when this runs, and a sweep then
 * reveals anything the scroll triggers missed (fast jumps, anchor links, late layout shifts, slow frames).
 *
 * IMPORTANT: render <Interactions /> as the LAST child inside each page, not in the layout. It writes inline styles onto
 * page elements, so it must hydrate after them (the layout hydrates before the page boundary, which causes hydration warnings).
 */

type Item = { anchor: Element; targets: gsap.TweenTarget; to: gsap.TweenVars; done: boolean };

export default function Interactions() {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        const pending = new Set<Item>();
        const vh = () => window.innerHeight;

        const run = (item: Item, instant = false) => {
          if (item.done) return;
          item.done = true;
          pending.delete(item);
          gsap.to(item.targets, instant ? { ...item.to, duration: 0.01, delay: 0, stagger: 0, overwrite: "auto" } : { ...item.to, overwrite: "auto" });
        };

        /** Hide `targets` only if `anchor` is below the fold, then reveal them when it scrolls into view. */
        const arm = (anchor: Element, targets: gsap.TweenTarget, from: gsap.TweenVars, to: gsap.TweenVars, startPct = 90) => {
          if (anchor.getBoundingClientRect().top < vh() * (startPct / 100)) return; // already visible: leave it alone
          gsap.set(targets, from);
          const item: Item = { anchor, targets, to, done: false };
          pending.add(item);
          ScrollTrigger.create({ trigger: anchor, start: `top ${startPct}%`, once: true, onEnter: () => run(item) });
        };

        // Anything a trigger missed is revealed: instantly if the visitor already scrolled past it, with animation if it is on screen.
        const sweep = () => {
          pending.forEach((item) => {
            const r = item.anchor.getBoundingClientRect();
            if (r.bottom < 0) run(item, true);
            else if (r.top < vh() * 0.97) run(item);
          });
        };
        ScrollTrigger.addEventListener("scrollEnd", sweep);
        ScrollTrigger.addEventListener("refresh", sweep);
        const safety = window.setInterval(sweep, 1500);

        // Single reveals
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          if (el.classList.contains("mega")) return; // headings are handled below
          const v = el.dataset.reveal;
          arm(
            el, el,
            { autoAlpha: 0, y: v === "left" || v === "right" ? 0 : 36, x: v === "left" ? -40 : v === "right" ? 40 : 0, scale: v === "scale" ? 0.94 : 1 },
            { autoAlpha: 1, y: 0, x: 0, scale: 1, duration: 0.85, ease: "power3.out" },
          );
        });

        // Groups reveal child by child
        gsap.utils.toArray<HTMLElement>("[data-reveal-group]").forEach((group) => {
          arm(group, Array.from(group.children), { autoAlpha: 0, y: 32 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.1, ease: "power3.out" });
        });

        // Photo and video wipes
        gsap.utils.toArray<HTMLElement>("[data-wipe]").forEach((el) => {
          arm(el, el, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 1.1, ease: "power3.inOut", clearProps: "clipPath" });
        });

        // Headings rise line by line out of a mask, then their highlighter marker draws
        gsap.utils.toArray<HTMLElement>(".mega").forEach((el) => {
          SplitText.create(el, {
            type: "lines", mask: "lines", autoSplit: true,
            onSplit: (self) => {
              arm(el, self.lines, { yPercent: 105 }, { yPercent: 0, duration: 0.9, stagger: 0.09, ease: "power3.out" }, 88);
              const marks = el.querySelectorAll("em");
              if (marks.length) arm(el, marks, { "--m": "0%" }, { "--m": "100%", duration: 0.9, delay: 0.5, ease: "power2.out" }, 88);
            },
          });
        });

        // Parallax: media drifts inside its frame
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          const frame = el.parentElement;
          if (!frame) return;
          gsap.set(el, { scale: 1.16 });
          gsap.fromTo(el, { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true } });
        });

        return () => {
          ScrollTrigger.removeEventListener("scrollEnd", sweep);
          ScrollTrigger.removeEventListener("refresh", sweep);
          window.clearInterval(safety);
          pending.clear();
        };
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
