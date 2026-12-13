"use client";

import { useRef, useState } from "react";
import { MOTION_OK, gsap, useGSAP } from "@/lib/gsap";

const LABELS = {
  gobo: "Illustration of a gobo projector lighting a monogram. Move your pointer to steer the light.",
  fan: "Illustration of a spinning 3D fan. Hover to speed it up.",
  mapping: "Illustration of projection mapping on a building. Tap the windows to light them.",
} as const;

/** Calm flat illustrations for solutions we have no footage of yet, each with one gentle interaction. */
export default function Motif({ kind }: { kind: "gobo" | "fan" | "mapping" }) {
  const root = useRef<SVGSVGElement>(null);
  const cone = useRef<SVGPolygonElement>(null);
  const pool = useRef<SVGEllipseElement>(null);
  const mono = useRef<SVGTextElement>(null);
  const [lit, setLit] = useState([true, false, false, true]);

  useGSAP(() => {
    const svg = root.current;
    if (!svg) return;
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      if (kind === "fan") {
        const rings = gsap.utils.toArray<SVGElement>(".ring", svg);
        const spins = rings.map((r, i) => gsap.to(r, { rotation: (i % 2 ? -1 : 1) * 360, transformOrigin: "50% 50%", duration: 16 - i * 4, repeat: -1, ease: "none" }));
        const fast = () => spins.forEach((t) => gsap.to(t, { timeScale: 6, duration: 0.7 }));
        const slow = () => spins.forEach((t) => gsap.to(t, { timeScale: 1, duration: 0.9 }));
        svg.addEventListener("pointerenter", fast);
        svg.addEventListener("pointerleave", slow);
        return () => { svg.removeEventListener("pointerenter", fast); svg.removeEventListener("pointerleave", slow); };
      }
      if (kind === "gobo") {
        const p = { x: 256, y: 196 };
        const draw = () => {
          cone.current?.setAttribute("points", `36,26 ${p.x + 24},${p.y - 28} ${p.x - 42},${p.y}`);
          pool.current?.setAttribute("cx", String(p.x)); pool.current?.setAttribute("cy", String(p.y));
          mono.current?.setAttribute("x", String(p.x)); mono.current?.setAttribute("y", String(p.y + 10));
        };
        const move = (e: PointerEvent) => {
          const r = svg.getBoundingClientRect();
          const x = gsap.utils.clamp(170, 340, ((e.clientX - r.left) / r.width) * 400);
          const y = gsap.utils.clamp(170, 258, ((e.clientY - r.top) / r.height) * 300);
          gsap.to(p, { x, y, duration: 0.6, ease: "power2.out", overwrite: true, onUpdate: draw });
        };
        const back = () => gsap.to(p, { x: 256, y: 196, duration: 0.9, ease: "power2.inOut", overwrite: true, onUpdate: draw });
        svg.addEventListener("pointermove", move);
        svg.addEventListener("pointerleave", back);
        return () => { svg.removeEventListener("pointermove", move); svg.removeEventListener("pointerleave", back); };
      }
      // mapping: the outline draws itself when it scrolls into view
      const edge = svg.querySelector<SVGGeometryElement>(".edge");
      const len = edge?.getTotalLength() ?? 0;
      if (edge) {
        gsap.fromTo(edge, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 1.8, ease: "power2.inOut", scrollTrigger: { trigger: svg, start: "top 80%", once: true } });
        gsap.from(".win", { opacity: 0, duration: 0.6, stagger: 0.15, delay: 1.1, scrollTrigger: { trigger: svg, start: "top 80%", once: true } });
      }
    });
    return () => mm.revert();
  }, { scope: root });

  const toggle = (i: number) => setLit((l) => l.map((v, j) => (j === i ? !v : v)));
  const wins = [{ x: 140, y: 140 }, { x: 226, y: 140 }, { x: 140, y: 206 }, { x: 226, y: 206 }];

  return (
    <svg ref={root} viewBox="0 0 400 300" role="img" aria-label={LABELS[kind]} className={`motif motif--${kind}`}>
      <rect width="400" height="300" fill="#2a1a52" />
      {kind === "gobo" && (
        <g>
          <polygon ref={cone} points="36,26 280,168 214,196" fill="#f3e9d2" opacity=".2" />
          <ellipse ref={pool} cx="256" cy="196" rx="86" ry="30" fill="#f3e9d2" opacity=".28" />
          <text ref={mono} x="256" y="206" textAnchor="middle" fontSize="34" fontWeight="700" fill="#f3e9d2" style={{ fontFamily: "var(--font-display), sans-serif" }}>R &amp; A</text>
          <circle cx="36" cy="26" r="9" fill="#f3e9d2" />
          <rect x="20" y="268" width="360" height="3" fill="#b9a6e8" opacity=".35" />
        </g>
      )}
      {kind === "fan" && (
        <g fill="none" strokeLinecap="round">
          <circle className="ring" cx="200" cy="150" r="96" stroke="#b9a6e8" strokeWidth="5" strokeDasharray="60 34" opacity=".8" />
          <circle className="ring" cx="200" cy="150" r="66" stroke="#c4e86b" strokeWidth="5" strokeDasharray="44 26" opacity=".85" />
          <circle className="ring" cx="200" cy="150" r="38" stroke="#b9a6e8" strokeWidth="5" strokeDasharray="24 16" opacity=".8" />
          <circle cx="200" cy="150" r="7" fill="#f3e9d2" stroke="none" />
          <line x1="200" y1="262" x2="200" y2="290" stroke="#b9a6e8" strokeWidth="6" opacity=".5" />
        </g>
      )}
      {kind === "mapping" && (
        <g fill="none" stroke="#b9a6e8" strokeWidth="3" strokeLinejoin="round">
          <polygon className="edge" points="110,262 110,112 200,52 290,112 290,262 110,262" />
          <line x1="110" y1="112" x2="290" y2="112" />
          {wins.map((w, i) => (
            <rect
              key={i} className="win" x={w.x} y={w.y} width="34" height="40" tabIndex={0} role="button" aria-pressed={lit[i]} aria-label={`Window ${i + 1}`}
              fill={lit[i] ? (i % 2 ? "#b9a6e8" : "#c4e86b") : "#2a1a52"} fillOpacity={lit[i] ? 0.55 : 1}
              style={{ cursor: "pointer", transition: "fill .3s, fill-opacity .3s" }}
              onClick={() => toggle(i)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(i); } }}
            />
          ))}
        </g>
      )}
    </svg>
  );
}
