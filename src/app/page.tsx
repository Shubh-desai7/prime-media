import Image from "next/image";
import Link from "next/link";
import Faq from "@/components/Faq";
import ExperienceStage from "@/components/ExperienceStage";
import FloorBackdrop from "@/components/FloorBackdrop";
import Hero from "@/components/Hero";
import HowSteps from "@/components/HowSteps";
import Interactions from "@/components/Interactions";
import QuickConnect from "@/components/QuickConnect";
import ReadingText from "@/components/ReadingText";
import SectionDots from "@/components/SectionDots";
import SolutionShowcase from "@/components/SolutionShowcase";
import { byName } from "@/lib/photos";
import { site, whatsappLink } from "@/lib/site";

const polA = byName("entrance-crowd");
const polB = byName("prints-red");
const polC = byName("friends");

const words = [{ t: "Make" }, { t: "your" }, { t: "clients'" }, { t: "events" }, { t: "worth", em: true }, { t: "remembering.", em: true }];

const steps = [
  { t: "Share your idea", d: "Tell us the event, venue, city and date, on WhatsApp or the brief form." },
  { t: "We design it", d: "We suggest the right setup, and our team builds the visuals with your client's names and theme." },
  { t: "Setup and testing", d: "We install, calibrate and test everything before guests arrive." },
  { t: "We stay on site", d: "Our team runs it for the time you booked, so you can focus on the event." },
];

const faqs = [
  { q: "Which events and solutions do you cover?", a: "Weddings and social events, corporate and brand events, malls, showrooms and exhibitions. Our five solutions are floor projection, MagixPix photo booth, gobo lens projection, 3D fan and projection mapping." },
  { q: "What do you check at the venue?", a: "We check the lighting and time of day, power, mounting or rigging, the floor or wall surface, and setup time. Tell us your venue and we will advise on what will look best." },
  { q: "How early should we book?", a: "As early as you can, especially in wedding season. A custom gobo needs at least a week, and projection mapping needs the most lead time, so talk to us early." },
  { q: "Can it carry our client's names, theme or logo?", a: "Yes. Welcome messages, floor effects, photo frames, gobos and content can be customised with names, colours, themes and logos." },
  { q: "Are these rented or sold?", a: "Mostly rented, set up and run by our crew. Gobo projection and the 3D fan can also be sold. Permanent setups can be done if needed. Ask the team." },
  { q: "How do digital copies reach guests?", a: "By email and WhatsApp, alongside the printed keepsake from MagixPix." },
  { q: "Where do you work?", a: "Across Gujarat and Maharashtra, and we have delivered 50+ weddings in both states. Tell us your city and we will confirm." },
];

export default function Home() {
  return (
    <>
      {/* 1. Hero */}
      <Hero
        id="s-hero"
        video={{ src: "/video/hero.mp4", poster: "/images/posters/hero.jpg" }}
        eyebrow="Interactive experiences for event teams · Gujarat & Maharashtra"
        words={words}
        lead="Floor projection, photo booths, gobo lighting, 3D fans and projection mapping, brought, set up and run by our crew. One point of contact, from your brief to the last guest."
        actions={
          <>
            <Link className="btn btn--lime" href="/plan-your-event" data-magnetic>Check your date</Link>
            <Link className="btn btn--ghost" href="/our-work" data-magnetic>See our work</Link>
          </>
        }
        aside={
          <>
            <figure className="polaroid polaroid--a" data-depth="30">
              <Image src={polA.src} alt="" width={polA.width} height={polA.height} sizes="320px" priority />
              <figcaption>Floor projection</figcaption>
            </figure>
            <figure className="polaroid polaroid--b" data-depth="50">
              <Image src={polB.src} alt="" width={polB.width} height={polB.height} sizes="320px" priority />
              <figcaption>MagixPix prints</figcaption>
            </figure>
            <figure className="polaroid polaroid--c" data-depth="20">
              <Image src={polC.src} alt="" width={polC.width} height={polC.height} sizes="220px" />
            </figure>
            <p className="hero__hint">Drag the photos around</p>
          </>
        }
        foot={
          <>
            <span><b data-count="50">50</b>+ weddings across Gujarat &amp; Maharashtra</span>
            <span>Five experiences, one crew</span>
            <span>We bring, set up &amp; run it</span>
          </>
        }
      />

      {/* 2. Start with your event */}
      <section className="section section--paper" id="s-plan">
        <div className="wrap">
          <span className="eyebrow" data-reveal>Start with your event</span>
          <h2 className="mega" data-reveal>What are you <em>planning?</em></h2>
          <div className="pcards" data-reveal-group>
            <Link className="pcard2" href="/weddings-and-social-events" data-skew>
              <span className="pcard2__img"><Image src={byName("welcome-sign").src} alt="" width={1400} height={1046} sizes="(min-width: 820px) 640px, 100vw" data-parallax /></span>
              <div className="pcard2__body" data-lag="0.3">
                <span className="kicker">Our priority</span>
                <h3>Weddings &amp; social events</h3>
                <p>Entrances, receptions, sangeet and parties: the moments your wedding clients talk about.</p>
                <span className="pcard2__go">See the wedding moments →</span>
              </div>
            </Link>
            <Link className="pcard2" href="/plan-your-event" data-skew>
              <span className="pcard2__img"><Image src={byName("booth-stage").src} alt="" width={1400} height={1046} sizes="(min-width: 820px) 480px, 100vw" data-parallax /></span>
              <div className="pcard2__body" data-lag="0.5">
                <span className="kicker">Brands, venues, malls</span>
                <h3>Corporate, brand &amp; venue events</h3>
                <p>Launches, activations, showrooms and exhibitions. Permanent setups can be done if needed.</p>
                <span className="pcard2__go">Share your brief →</span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 3. All experiences */}
      <section className="section section--white" id="s-experiences">
        <div className="wrap">
          <span className="eyebrow" data-reveal>Our experiences</span>
          <h2 className="mega" data-reveal>Five ways to make an event <em>memorable.</em></h2>
          <p className="lead" data-reveal>Each one is brought, set up and run by our crew. Mix them into a single plan for your client.</p>
          <ExperienceStage>
            <SolutionShowcase />
          </ExperienceStage>
          <div className="btn-row"><Link className="btn btn--violet" href="/solutions" data-magnetic>Compare all five</Link></div>
        </div>
      </section>

      {/* 4. How we work */}
      <section className="section section--mist" id="s-how">
        <div className="wrap">
          <span className="eyebrow" data-reveal>How we work</span>
          <h2 className="mega" data-reveal>From your brief <em>to the last guest.</em></h2>
          <HowSteps steps={steps} />
          <div className="btn-row"><Link className="btn btn--violet" href="/how-we-work" data-magnetic>See how we work</Link></div>
        </div>
      </section>

      {/* 5. Connect */}
      <section className="section section--paper" id="s-connect">
        <div className="wrap connect">
          <div data-speed="1.05">
            <span className="eyebrow" data-reveal>Connect</span>
            <h2 className="mega" data-reveal>Let&apos;s talk about your <em>next event.</em></h2>
            <p className="lead" data-reveal>Tell us the date and the idea. One person from our team will look after your brief from first message to the last guest.</p>
            <div className="poc" data-reveal>
              <span className="poc__av" aria-hidden>PD</span>
              <div><b>{site.poc.name}</b><small>{site.poc.role}</small></div>
            </div>
            <div className="btn-row" data-reveal>
              <a className="btn btn--violet" href={whatsappLink("Hi Prime Media! I'd like to check availability for an event.")} target="_blank" rel="noopener noreferrer" data-magnetic>Chat on WhatsApp</a>
              <a className="btn btn--ghost btn--ghost-ink" href={`tel:${site.phones[0].tel}`} data-magnetic>Call {site.phones[0].display}</a>
            </div>
            <p className="note" data-reveal>{site.address.line1}, {site.address.line2}. <a href={`mailto:${site.email}`}>{site.email}</a></p>
          </div>
          <div data-speed="0.94"><div data-reveal><QuickConnect /></div></div>
        </div>
      </section>

      {/* 6. FAQ */}
      <section className="section section--white" id="s-faq">
        <div className="wrap" style={{ maxWidth: 820 }}>
          <span className="eyebrow" data-reveal>Good to know</span>
          <h2 className="mega" data-reveal>Questions <em>event teams ask.</em></h2>
          <div data-reveal><Faq items={faqs} /></div>
        </div>
      </section>

      {/* 7. Outro */}
      <section className="section section--dark outro" id="s-outro">
        <FloorBackdrop />
        <div className="wrap center" data-zoom>
          <h2 className="mega" data-reveal>Is your client&apos;s date <em>still free?</em></h2>
          <ReadingText className="lead center">{`${site.proof}. Tell us the event and date, and our team will get back to you on WhatsApp or email.`}</ReadingText>
          <div className="btn-row" style={{ justifyContent: "center" }} data-reveal>
            <Link className="btn btn--lime btn--xl" href="/plan-your-event" data-magnetic>Check your date</Link>
            <a className="btn btn--ghost btn--xl" href={`tel:${site.phones[0].tel}`} data-magnetic>Call {site.phones[0].display}</a>
          </div>
        </div>
      </section>
      <SectionDots />
      <Interactions />
    </>
  );
}
