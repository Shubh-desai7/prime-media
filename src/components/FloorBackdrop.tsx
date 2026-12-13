"use client";

import { useEffect, useRef } from "react";
import { initFloor } from "@/lib/floorRipple";

/** The hero's tile floor again, as a quiet backdrop for the outro. It reacts to the pointer anywhere over its section. */
export default function FloorBackdrop() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current, parent = c?.parentElement;
    if (!c || !parent) return;
    return initFloor(c, () => "tiles", undefined, { ambient: true, tile: 64, eventTarget: parent });
  }, []);
  return <canvas ref={ref} className="backdrop" aria-hidden />;
}
