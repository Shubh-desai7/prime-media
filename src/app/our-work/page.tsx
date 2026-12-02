import type { Metadata } from "next";
import Link from "next/link";
import Gallery from "@/components/Gallery";
import Interactions from "@/components/Interactions";
import { photos } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Our work: real events, real keepsakes",
  description: "Real weddings and events: interactive floor projection and MagixPix photo booth keepsakes from Prime Media across Gujarat and Maharashtra.",
};

export default function OurWorkPage() {
  return (
    <>
      <section className="section section--dark section--glow" style={{ paddingBottom: "2.5rem" }}>
        <div className="wrap">
          <span className="eyebrow" data-reveal>Our work</span>
          <h1 data-reveal>Real events. <span style={{ color: "var(--lime-400)" }}>Real reactions.</span></h1>
          <p className="lead" data-reveal>A look at the floors and photo booths we have set up at weddings and celebrations. Only our own events, never stock.</p>
        </div>
      </section>
      <div className="beam" aria-hidden />
      <section className="section">
        <div className="wrap">
          <Gallery photos={photos} />
          <p className="note" style={{ marginTop: "1.4rem" }}>Gobo lens projection, the 3D fan and projection mapping: we would rather show you live than borrow someone else&apos;s clip. Ask us and we will arrange a demo or share work as it becomes available.</p>
          <div className="btn-row"><Link className="btn btn--lime" href="/plan-your-event" data-magnetic>Check your date</Link></div>
        </div>
      </section>
      <Interactions />
    </>
  );
}
