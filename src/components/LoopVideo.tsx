"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  src: string;
  poster: string;
  caption?: string;
  /** CSS aspect ratio of the clip, e.g. "16 / 9". Keeps layout stable before the video loads. */
  ratio?: string;
  className?: string;
  /** Let the video drift slowly inside its frame as the page scrolls. */
  parallax?: boolean;
};

/**
 * Silent looping clip of a real Prime Media event. Plays only while on screen, never autoplays for
 * reduced-motion users (they get the poster plus native controls), and loads metadata only until it is needed.
 */
export default function LoopVideo({ src, poster, caption, ratio = "16 / 9", className, parallax }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [calm, setCalm] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setCalm(reduce);
    if (reduce) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); },
      { threshold: 0.35 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <figure className={`lv${className ? " " + className : ""}`} style={{ aspectRatio: ratio }}>
      <video ref={ref} data-parallax={parallax ? "" : undefined} src={src} poster={poster} muted loop playsInline preload="metadata" controls={calm} aria-label={caption} />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
