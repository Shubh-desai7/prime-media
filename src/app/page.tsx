import Image from "next/image";
import Link from "next/link";
import EventsStrip from "@/components/EventsStrip";
import Faq from "@/components/Faq";
import Hero from "@/components/Hero";
import Interactions from "@/components/Interactions";
import LightsOff from "@/components/LightsOff";
import Marquee from "@/components/Marquee";
import SolutionCards from "@/components/SolutionCards";
import SolutionFinder from "@/components/SolutionFinder";
import Story from "@/components/Story";
import { byName } from "@/lib/photos";
import { site } from "@/lib/site";

const polA = byName("entrance-crowd");
const polB = byName("prints-red");
const polC = byName("friends");

const words = [{ t: "Make" }, { t: "your" }, { t: "clients'" }, { t: "events" }, { t: "worth", em: true }, { t: "remembering.", em: true }];

const faqs = [
  { q: "Which events and solutions do you cover?", a: "Weddings and social events, corporate and brand events, malls, showrooms and exhibitions. Our five solutions are floor projection, MagixPix photo booth, gobo lens projection, 3D fan and projection mapping." },
  { q: "What do you check at the venue?", a: "We check the lighting and time of day, power, mounting or rigging, the floor or wall surface, and setup time. Tell us your venue and we will advise on what will look best." },
  { q: "How early should we book?", a: "As early as you can, especially in wedding season. A custom gobo needs at least a week, and projection mapping needs the most lead time, so talk to us early." },
  { q: "Can the experience carry our client's names, theme or logo?", a: "Yes. Welcome messages, floor effects, photo frames, gobos and content can be customised with names, colours, themes and logos." },
  { q: "Are these rented or sold?", a: "Mostly rented, set up and run by our crew. Gobo projection and the 3D fan can also be sold. Permanent setups can be done if needed. Ask the team." },
  { q: "How do digital copies reach guests?", a: "By email and WhatsApp, alongside the printed keepsake from MagixPix." },
  { q: "Where do you work?", a: "Across Gujarat and Maharashtra, and we have delivered 50+ weddings in both states. Tell us your city and we will confirm." },
];

export default function Home() {
  return (
    <>
      <Hero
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
            <figure className="polaroid polaroid--a" data-depth="40">
              <Image src={polA.src} alt="" width={polA.width} height={polA.height} sizes="320px" priority />
              <figcaption>Floor projection</figcaption>
            </figure>
            <figure className="polaroid polaroid--b" data-depth="70">
              <Image src={polB.src} alt="" width={polB.width} height={polB.height} sizes="320px" priority />
              <figcaption>MagixPix prints</figcaption>
            </figure>
            <figure className="polaroid polaroid--c" data-depth="25">
              <Image src={polC.src} alt="" width={polC.width} height={polC.height} sizes="220px" />
            </figure>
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
      <div className="beam" aria-hidden />

      <section className="section section--dark section--glow">
        <div className="wrap">
          <span className="eyebrow" data-reveal>Start with your event</span>
          <h2 className="mega" data-reveal>What are you <em>planning?</em></h2>
          <div className="paths" style={{ marginTop: "2rem" }} data-reveal-group>
            <Link className="path path--first" href="/weddings-and-social-events" data-tilt data-cursor="Explore">
              <Image src={byName("welcome-sign").src} alt="" width={1400} height={1046} sizes="(min-width: 860px) 640px, 100vw" />
              <div className="path__in">
                <span className="tag tag--dark">Priority path</span>
                <h3>Weddings &amp; social events</h3>
                <p>Entrances, receptions, sangeet and parties: the moments your wedding clients talk about.</p>
                <span className="sc__go">See the wedding moments →</span>
              </div>
            </Link>
            <Link className="path" href="/plan-your-event" data-tilt data-cursor="Brief us">
              <Image src={byName("booth-stage").src} alt="" width={1400} height={1046} sizes="(min-width: 860px) 440px, 100vw" />
              <div className="path__in">
                <span className="tag tag--dark">Brands, venues, malls</span>
                <h3>Corporate, brand &amp; venue events</h3>
                <p>Launches, activations, showrooms and exhibitions. Permanent setups can be done if needed.</p>
                <span className="sc__go">Share your brief →</span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <Marquee items={["Weddings", "Sangeet nights", "Receptions", "Corporate launches", "Brand activations", "Mall events", "Exhibitions", "Take it home"]} />

      <section className="section section--dark section--glow">
        <div className="wrap">
          <span className="eyebrow" data-reveal>Five experiences</span>
          <h2 className="mega" data-reveal>One crew. <em>Five ways to wow.</em></h2>
          <p className="lead" data-reveal>Each one is brought, set up and run by us. Mix them into a single plan for your client.</p>
          <div style={{ marginTop: "2rem" }}><SolutionCards compact /></div>
          <div className="btn-row"><Link className="btn btn--lime" href="/solutions" data-magnetic>Compare all five</Link></div>
        </div>
      </section>

      <section className="section">
        <div className="wrap" style={{ maxWidth: 900 }}>
          <span className="eyebrow" data-reveal>Not sure which fits?</span>
          <h2 className="mega" data-reveal>Answer three questions. <em>Get a setup.</em></h2>
          <div style={{ marginTop: "1.6rem" }} data-reveal><SolutionFinder /></div>
        </div>
      </section>

      <div id="story">
        <Story names="Riya & Arjun" date="14 February" photo={polC.src} />
      </div>

      <section className="section section--dark section--glow">
        <div className="wrap" style={{ maxWidth: 980 }}>
          <span className="eyebrow" data-reveal>Why we ask about your venue</span>
          <h2 className="mega" data-reveal>Light-based experiences <em>shine in the dark.</em></h2>
          <p className="lead" data-reveal>Four of our five are made of light. Flip the switch to see why the venue&apos;s lighting and the time of day matter.</p>
          <div style={{ marginTop: "1.6rem" }} data-reveal="scale"><LightsOff /></div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <span className="eyebrow" data-reveal>How we work</span>
          <h2 className="mega" data-reveal>From your brief <em>to the last guest.</em></h2>
          <ol className="steps steps--4" data-reveal-group>
            <li><h3>Share your idea</h3><p>Tell us the event, venue, city and date, on WhatsApp or the brief form.</p></li>
            <li><h3>We design it</h3><p>We suggest the right setup, and our team builds the visuals with your client&apos;s names and theme.</p></li>
            <li><h3>Setup &amp; testing</h3><p>We install, calibrate and test everything before guests arrive.</p></li>
            <li><h3>We stay on site</h3><p>Our team runs it for the time you booked, so you can focus on the event.</p></li>
          </ol>
          <div className="btn-row"><Link className="btn btn--violet" href="/how-we-work" data-magnetic>See how we work</Link></div>
        </div>
      </section>

      <EventsStrip photos={["welcome-sign", "prints-frames", "polka-dots", "booth-curtain", "wedding-arch", "prints-red", "corridor", "booth-stage"].map(byName)} />

      <section className="section section--mist">
        <div className="wrap grid grid--2" data-reveal-group>
          <div className="card" data-tilt><div className="card__body">
            <span className="tag">For event teams &amp; partners</span>
            <h3>Add an experience to your packages.</h3>
            <p>Event companies and venue teams: build these into your client proposals. We handle the setup and the crew. Talk to us about partnering.</p>
            <Link className="btn btn--violet" href="/plan-your-event" data-magnetic>Talk to our team</Link>
          </div></div>
          <div className="card" data-tilt><div className="card__body">
            <span className="tag">Permanent setups</span>
            <h3>Need it every day, not just one night?</h3>
            <p>Shop fronts, malls, showrooms and lobbies: permanent setups can be done if needed. Tell us about the space.</p>
            <Link className="btn btn--violet" href="/plan-your-event" data-magnetic>Tell us your space</Link>
          </div></div>
        </div>
      </section>

      <section className="section">
        <div className="wrap" style={{ maxWidth: 820 }}>
          <span className="eyebrow" data-reveal>Good to know</span>
          <h2 className="mega" data-reveal>Questions <em>event teams ask.</em></h2>
          <div data-reveal><Faq items={faqs} /></div>
        </div>
      </section>

      <section className="section section--dark section--glow final">
        <div className="wrap center">
          <h2 className="mega" data-reveal>Is your client&apos;s date <em>still free?</em></h2>
          <p className="lead center" data-reveal>{site.proof}. Tell us the event and date, and our team will get back to you on WhatsApp or email.</p>
          <div className="btn-row" style={{ justifyContent: "center" }} data-reveal>
            <Link className="btn btn--lime btn--xl" href="/plan-your-event" data-magnetic>Check your date</Link>
            <a className="btn btn--ghost btn--xl" href={`tel:${site.phones[0].tel}`} data-magnetic>Call {site.phones[0].display}</a>
          </div>
        </div>
      </section>
      <Interactions />
    </>
  );
}
