"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { byName } from "@/lib/photos";
import { gsap } from "@/lib/gsap";

const photos = ["prints-frames", "prints-red", "friends"].map(byName);
const REST = [{ x: 0, y: 0, r: -1 }, { x: 36, y: -10, r: 5 }, { x: -36, y: -6, r: -6 }];
const SPREAD = [{ x: 0, y: 6, r: 0 }, { x: 130, y: -8, r: 8 }, { x: -130, y: -4, r: -8 }];

/** Three of our prints stacked like a pile on a table. Hover to fan them out; click to bring the next one forward. */
export default function PrintStack() {
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const hovering = useRef(false);
  const [order, setOrder] = useState([0, 1, 2]); // order[0] is on top

  const mounted = useRef(false);
  const place = useCallback((animate = true) => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const set = hovering.current ? SPREAD : REST;
    order.forEach((card, pos) => {
      const el = cards.current[card];
      if (!el) return;
      const t = set[pos];
      gsap.to(el, { x: t.x, y: t.y, rotation: t.r, zIndex: 10 - pos, duration: animate && !calm ? 0.55 : 0, ease: "power3.out", overwrite: true });
    });
  }, [order]);

  // First placement is instant; later changes (a click) animate.
  useEffect(() => { place(mounted.current); mounted.current = true; }, [place]);

  return (
    <button
      type="button"
      className="stack"
      aria-label="Our printed keepsakes. Press to bring the next print forward."
      onPointerEnter={() => { hovering.current = true; place(); }}
      onPointerLeave={() => { hovering.current = false; place(); }}
      onClick={() => setOrder(([a, ...rest]) => [...rest, a])}
    >
      {photos.map((p, i) => (
        <div className="stack__card" key={p.src} ref={(el) => { cards.current[i] = el; }}>
          <Image src={p.src} alt="" width={p.width} height={p.height} sizes="(min-width: 900px) 360px, 70vw" />
        </div>
      ))}
    </button>
  );
}
