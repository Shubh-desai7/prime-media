"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { MOTION_OK, ScrollTrigger, gsap, useGSAP } from "@/lib/gsap";
import { nav } from "@/lib/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const openRef = useRef(false);
  useEffect(() => { openRef.current = open; }, [open]);

  // Slide the header away when scrolling down, bring it back when scrolling up.
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const st = ScrollTrigger.create({
        start: 0, end: "max",
        onUpdate: (self) => {
          if (openRef.current) return;
          const hide = self.direction === 1 && self.scroll() > 260;
          gsap.to(headerRef.current, { yPercent: hide ? -100 : 0, duration: 0.35, ease: "power2.out", overwrite: true });
        },
      });
      return () => st.kill();
    });
    return () => mm.revert();
  });

  return (
    <header className="header" ref={headerRef}>
      <div className="wrap header__in">
        <Link className="header__logo" href="/" aria-label="Prime Media home" onClick={() => setOpen(false)}>
          <Image src="/logo-sm.png" alt="Prime Media — Your Idea on Our Media" width={360} height={172} priority />
        </Link>
        <nav className="nav" aria-label="Main">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} aria-current={pathname === n.href ? "page" : undefined}>
              {n.label}
            </Link>
          ))}
          <Link className="btn btn--lime" href="/plan-your-event">Check your date</Link>
        </nav>
        <button className="burger" aria-label="Menu" aria-expanded={open} aria-controls="mnav" onClick={() => setOpen(!open)}>
          <span />
        </button>
      </div>
      <nav id="mnav" className={`mnav${open ? " open" : ""}`} aria-label="Mobile">
        {nav.map((n) => (
          <Link key={n.href} href={n.href} onClick={() => setOpen(false)}>{n.label}</Link>
        ))}
        <Link className="btn btn--lime" href="/plan-your-event" onClick={() => setOpen(false)}>Check your date</Link>
      </nav>
    </header>
  );
}
