"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Photo } from "@/lib/photos";

type Filter = "all" | Photo["tag"];

export default function Gallery({ photos }: { photos: Photo[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const shown = photos.filter((p) => filter === "all" || p.tag === filter);
  const active = shown[index] ?? shown[0];

  const step = (d: number) => setIndex((i) => (i + d + shown.length) % shown.length);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!dialog.current?.open) return;
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const filters: { id: Filter; label: string }[] = [
    { id: "all", label: "All" },
    { id: "floor", label: "Floor Projection" },
    { id: "booth", label: "MagixPix" },
  ];

  return (
    <>
      <div className="filters" role="group" aria-label="Filter photos">
        {filters.map((f) => (
          <button key={f.id} className="chip" style={{ color: "var(--ink)", borderColor: "#cdbbf0" }} aria-pressed={filter === f.id} onClick={() => { setFilter(f.id); setIndex(0); }}>
            {f.label}
          </button>
        ))}
      </div>
      <div className="masonry">
        {shown.map((p, i) => (
          <button key={p.src} onClick={() => { setIndex(i); dialog.current?.showModal(); }} aria-label={`Enlarge: ${p.alt}`} data-cursor="View">
            <Image src={p.src} alt={p.alt} width={p.width} height={p.height} sizes="(min-width: 960px) 380px, (min-width: 600px) 50vw, 100vw" />
          </button>
        ))}
      </div>
      <dialog ref={dialog} className="lightbox" onClick={(e) => { if (e.target === dialog.current) dialog.current?.close(); }}>
        {active && (
          <>
            <Image src={active.src} alt={active.alt} width={active.width} height={active.height} sizes="100vw" />
            <p>{active.alt}</p>
            <div className="lb__bar">
              <button className="btn btn--ghost" style={{ color: "#fff" }} onClick={() => step(-1)} aria-label="Previous photo">‹ Prev</button>
              <button className="btn btn--ghost" style={{ color: "#fff" }} onClick={() => step(1)} aria-label="Next photo">Next ›</button>
              <form method="dialog"><button className="btn btn--lime">Close</button></form>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
