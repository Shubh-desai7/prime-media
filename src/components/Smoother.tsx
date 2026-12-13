"use client";

import { usePathname } from "next/navigation";
import { ReactNode, useEffect } from "react";
import { FINE_POINTER, MOTION_OK, ScrollSmoother, ScrollTrigger, gsap, useGSAP } from "@/lib/gsap";

/**
 * Smooth scrolling (GSAP ScrollSmoother) for desktop pointers. Touch devices, small screens and reduced-motion users keep
 * native scrolling, so nothing changes for them. The header, contact bar and floating buttons live OUTSIDE this wrapper.
 * Elements with data-speed (parallax) and data-lag (trailing) are registered per page by <Interactions />.
 */
export default function Smoother({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(`${MOTION_OK} and ${FINE_POINTER} and (min-width: 900px)`, () => {
      const smoother = ScrollSmoother.create({ wrapper: "#smooth-wrapper", content: "#smooth-content", smooth: 1.05, smoothTouch: false });
      if (process.env.NODE_ENV !== "production") Object.assign(window, { __smoother: smoother });
      return () => smoother.kill();
    });
    return () => mm.revert();
  }, []);

  // A new page changes the content height: re-measure after it settles.
  useEffect(() => {
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 500);
    return () => window.clearTimeout(t);
  }, [pathname]);

  return (
    <div id="smooth-wrapper">
      <div id="smooth-content">{children}</div>
    </div>
  );
}
