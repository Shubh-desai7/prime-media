"use client";

import Image from "next/image";
import { ReactNode, useEffect, useRef } from "react";
import { initFloor } from "@/lib/floorRipple";
import { Draggable, MOTION_OK, STAGE_QUERY, gsap, useGSAP } from "@/lib/gsap";
import { jumpTo } from "@/lib/scroll";

type Word = { t: string; em?: boolean };

type Props = {
  eyebrow: string;
  words: Word[];
  lead: string;
  actions: ReactNode;
  aside?: ReactNode;
  foot?: ReactNode;
  compact?: boolean;
  /** Optional photo shown dimly behind the floor. */
  bg?: string;
  /** Optional looping clip behind the floor (own event footage). The poster shows for reduced-motion users. */
  video?: { src: string; poster: string };
  /** Anchor id for the section, used by the home page section index. */
  id?: string;
};

/**
 * Hero whose background IS the interactive floor: electric tiles light up under the cursor or finger,
 * the headline slams in word by word, and floating photos drift with the pointer.
 */
export default function Hero({ eyebrow, words, lead, actions, aside, foot, compact, bg, video, id }: Props) {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const clip = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = clip.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    v.play().catch(() => {});
    const onVis = () => (document.hidden ? v.pause() : v.play().catch(() => {}));
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(() => {
    const c = canvas.current, r = root.current;
    if (!c || !r) return;
    return initFloor(c, () => "tiles", undefined, { ambient: true, tile: compact ? 52 : 60, eventTarget: r });
  }, [compact]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
        // Fail-safe: if frames are slow, finish the entrance after 4.5 s of real time so nothing stays hidden.
        const finish = window.setTimeout(() => { if (tl.progress() < 1) tl.progress(1); }, 4500);
        tl.set(".hero__title .wi", { yPercent: 115, rotate: 6, visibility: "visible" })
          .from(".hero__eyebrow", { autoAlpha: 0, x: -30, duration: 0.7 })
          .to(".hero__title .wi", { yPercent: 0, rotate: 0, duration: 0.95, stagger: 0.09 }, "-=0.35")
          .add(() => { root.current?.querySelectorAll<HTMLElement>(".hero__title .w").forEach((w) => { w.style.overflow = "visible"; }); })
          .from(".hero__beam", { scaleX: 0, transformOrigin: "left center", duration: 1.1, ease: "expo.out" }, "-=0.5")
          .from(".hero__lead", { autoAlpha: 0, y: 26, duration: 0.8 }, "-=0.7")
          .from(".hero__actions > *", { autoAlpha: 0, y: 16, duration: 0.6, stagger: 0.1 }, "-=0.5")
          .from(".hero__aside .polaroid", { autoAlpha: 0, y: -60, duration: 1, stagger: 0.15, ease: "power3.out" }, "-=1")
          .from(".hero__foot > *", { autoAlpha: 0, y: 20, duration: 0.6, stagger: 0.1 }, "-=0.6");

        // Count-up for the proof number.
        const counter = root.current?.querySelector<HTMLElement>("[data-count]");
        if (counter) {
          const end = Number(counter.dataset.count);
          counter.textContent = "0";
          const o = { v: 0 };
          gsap.to(o, { v: end, duration: 2.2, delay: 1.6, ease: "power2.out", onUpdate: () => { counter.textContent = String(Math.round(o.v)); } });
        }
        return () => window.clearTimeout(finish);
      });

      mm.add(`${MOTION_OK} and (min-width: 900px)`, () => {
        // The photo stack can be dragged around and tossed aside; the last one touched comes to the front.
        const items = gsap.utils.toArray<HTMLElement>(".hero__aside .polaroid");
        let z = 10;
        const drags = Draggable.create(items, {
          type: "x,y",
          bounds: root.current ?? undefined,
          edgeResistance: 0.75,
          onPress: function (this: Draggable) { z += 1; gsap.set(this.target, { zIndex: z }); gsap.to(this.target, { scale: 1.04, duration: 0.2 }); },
          onRelease: function (this: Draggable) { gsap.to(this.target, { scale: 1, rotation: gsap.utils.random(-7, 7), duration: 0.4, ease: "power2.out" }); },
        });
        return () => drags.forEach((d) => d.kill());
      });

      // Pin + scrub (desktop home hero): the hero holds for a moment while the footage zooms and the photo stack settles.
      mm.add(STAGE_QUERY, () => {
        if (compact) return;
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: root.current, start: "top 65px", end: "+=70%", pin: true, scrub: 0.8, anticipatePin: 1 },
        });
        tl.to(".hero__video, .hero__floor, .hero__bg", { scale: 1.18 }, 0)
          .to(".hero__title", { scale: 0.93, transformOrigin: "left center" }, 0)
          .to(".hero__lead", { opacity: 0.55 }, 0)
          .to(".hero__aside", { scale: 1.07, rotate: 2 }, 0)
          .to(".hero__cue", { autoAlpha: 0 }, 0);
      });
      // Everywhere else (and compact heroes): no pin, a gentle scroll-away.
      mm.add(MOTION_OK, () => {
        if (window.matchMedia(STAGE_QUERY).matches && !compact) return;
        const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
        gsap.to(".hero__content", { yPercent: -10, autoAlpha: 0.15, ease: "none", scrollTrigger: st });
        gsap.fromTo(".hero__video, .hero__floor, .hero__bg", { scale: 1 }, { scale: 1.12, ease: "none", scrollTrigger: st });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id={id} className={`hero hero--electric${compact ? " hero--compact" : ""}`}>
      {video && <video ref={clip} className="hero__video" src={video.src} poster={video.poster} muted loop playsInline preload="auto" aria-hidden />}
      {bg && !video && <Image className="hero__bg" src={bg} alt="" fill priority sizes="100vw" />}
      <canvas ref={canvas} className="hero__floor" aria-hidden />
      <div className="hero__vignette" aria-hidden />
      {!compact && (
        <button type="button" className="hero__cue" aria-label="Scroll down" onClick={() => jumpTo("s-plan", 70)}>
          <span>Scroll</span><i aria-hidden />
        </button>
      )}
      <div className="wrap hero__content">
        <div className={`hero__grid${aside ? " hero__grid--aside" : ""}`}>
          <div className="hero__copy">
            <span className="eyebrow hero__eyebrow">{eyebrow}</span>
            <h1 className="hero__title" aria-label={words.map((w) => w.t).join(" ")}>
              {words.map((w, i) => (
                <span key={i}>
                  <span className="w" aria-hidden>
                    <span className={`wi${w.em ? " em" : ""}`}>{w.t}</span>
                  </span>{" "}
                </span>
              ))}
            </h1>
            <div className="hero__beam" aria-hidden />
            <p className="lead hero__lead">{lead}</p>
            <div className="btn-row hero__actions">{actions}</div>
          </div>
          {aside && <div className="hero__aside">{aside}</div>}
        </div>
        {foot && <div className="hero__foot">{foot}</div>}
      </div>
    </section>
  );
}
