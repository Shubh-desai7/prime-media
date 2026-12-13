# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Marketing and lead-generation website for **Prime Media** (Valsad, Gujarat), an event-experience company, written for **event management teams and companies**. **Scope is five solutions: MagixPix photo booth, Floor projection, Gobo lens projection, 3D fan and Projection mapping** (single source: `src/lib/solutions.ts`). Their other legacy products (Prime Touch, Virtual DJ, Jumpido, Home Automation, AR, fog screen) are deliberately parked. Do not add them unless asked. **Phase 1 is built** (8 pages below); phase 2 (gobo, 3D fan and mapping pages, the corporate/brand path, privacy) is not, and those solutions link to a pre-filled WhatsApp chat instead of a page.

Next.js 16 (App Router, React 19, TypeScript) with plain CSS and **GSAP** (`gsap`, `@gsap/react`, ScrollTrigger) for motion, deployed on **Vercel**. There is no database and no backend.

**Read `AGENTS.md` first.** This Next.js version has breaking changes from older releases, and `node_modules/next/dist/docs/` holds the docs for the installed version. `next.config.ts` enables `cacheComponents` and `partialPrefetching`, so avoid `new Date()`, `Math.random()` or other request-time values in server components. (The footer has no year for that reason.)

## Commands

```bash
npm run dev      # dev server on :3000 (also configured in .claude/launch.json as "dev")
npm run build    # production build, also runs the TypeScript check
npm run lint     # eslint
```

There is no test suite.

## Business rules that shape the code

These come from the client and are easy to break by accident. Details live in the private docs repo (see "Private docs" below).

- **Mostly rented; some can be sold.** Prime Media brings, sets up and runs the experience for the booked time. Gobo lens projection and the 3D fan can also be sold; permanent setups can be done if needed. Never use "Book a demo" or product/spec language (Kinect, sensors, and so on). The call to action is **"Check your date"** or **"Get a quote"**.
- **No prices anywhere on the site, and no pricing estimator.** Pricing is handled by the client's point of contact (POC).
- **Gobo:** custom per event, at least a week lead time, static or rotating, usable anywhere, rented and sold (Prime does the one-time setup when sold).
- **Photobooth:** printed copies (different paper types, wooden frame and non-frame formats, customisable) **plus** digital copies by **email and WhatsApp only**.
- **The website's reader is the event professional [Client]:** event management teams and companies (wedding and social planners, corporate/BTL agencies, venue event teams), **not individual hosts or families**. Write for the person who buys on behalf of a client: logistics, reliability, client-ready proof. Hosts see only forwarded pages.
- **Primary audience:** wedding and social-event planners, venues and event-company owners. Secondary: brands/BTL agencies, malls and play zones (permanent installs are "on request", not a listed offer).
- **Proof claim:** "50+ weddings across Gujarat & Maharashtra" (`site.proof`). Don't invent other statistics, client names or testimonials.
- Only show floor effects that appear in the supplied photos (welcome message with petals, patterns, sunflowers). The floor demo's "Ripples / Petals / Sparkles" are a visual preview, not a product list.

## Architecture

- `src/lib/site.ts`: the single source for contact details (phones, WhatsApp, email, address), the proof line, the trademark line, nav items and the `whatsappLink()` / `mailtoLink()` helpers. Env vars override the defaults (see `.env.example`). The POC is Pragnesh Desai and the WhatsApp/POC number +91 98984 45164 is **confirmed by the client**.
- `public/video/`: three silent clips of Prime's **own** events (`hero.mp4` home hero, `welcome-floor.mp4`, `booth-demo.mp4`) with posters in `public/images/posters/`. `LoopVideo.tsx` plays them only while on screen and never autoplays under reduced motion; `Hero.tsx` takes a `video` prop. **Only add footage that is cleared in the private product notes; do not add other videos from the client's folder.**
- `src/lib/photos.ts`: the photo registry (`photos`, `byName`). Images live in `public/images/{floor,booth}/`, resized from the client's originals. Add photos here so the gallery and pages pick them up.
- `src/lib/floorRipple.ts`: **framework-free canvas engine** for the interactive floor. Themes: `tiles` (electric dance-floor tiles that light under the pointer, the hero default), `ripples`, `petals`, `sparkles`. `FloorDemo.tsx` and `Hero.tsx` only mount and unmount it. Keep animation logic in the lib file, not in React state. It pauses when the tab is hidden and honours `prefers-reduced-motion`.
- **Motion layer (GSAP), mirroring https://gsap.com/scroll/ [Client asked for every type there].** Import from `@/lib/gsap` (registers ScrollTrigger, ScrollSmoother, ScrollTo, Observer, Draggable, SplitText, DrawSVG, MorphSVG, useGSAP; client components only). Where each type lives:
  - **ScrollTrigger start/end + scrub:** hero, `[data-zoom]`, `ReadingText` (words fill as you scroll), headings, parallax. **Pin + scrub:** the hero (`Hero.tsx`), the experiences stage (`ExperienceStage.tsx`) and the how-we-work section (`HowSteps.tsx`). **Markers/debug:** add `#markers` to any URL. **matchMedia ("any size"):** `STAGE_QUERY` (wide and tall, motion allowed) gets pins; phones, short screens and reduced motion get normal flowing sections.
  - **ScrollSmoother:** `Smoother.tsx` wraps `main` and the footer in `#smooth-wrapper > #smooth-content` for desktop pointers only (touch, small screens and reduced motion keep native scroll). **`data-speed` (parallax) and `data-lag` (trailing)** are registered per page by `Interactions`. Rules: the header, contact bar, back-to-top, WhatsApp button and `SectionDots` must live OUTSIDE the wrapper (SectionDots is portaled to `<body>`); `position: fixed` or `sticky` inside the content breaks. Never put `data-speed`/`data-lag` on an element that another tween already moves with `y` (reveals, Draggable): wrap it instead.
  - **Observer:** `[data-skew]` elements lean with wheel/touch/scroll velocity. **ScrollTo:** `lib/scroll.ts` `jumpTo()`, `BackToTop`, the section index and the stage index. **Draw:** `.how__draw`, `.stage__draw` route and the mapping illustration (DrawSVG). **Morph:** the stage emblem changes shape per experience (MorphSVG). **Slide, zoom:** reveal variants, `data-wipe`, `data-zoom`.
  - Anything inside a `[data-stage]` is animated by the stage on STAGE_QUERY screens, so `Interactions` skips its reveals there. All motion is wrapped in `gsap.matchMedia()` with `MOTION_OK` (`prefers-reduced-motion: no-preference`) so reduced-motion users get a static page.
  - `Hero.tsx`: the hero background IS the interactive floor; headline words slam in, neon flicker on the green words, floating polaroids with pointer parallax, count-up for "50+". Used on the home page and (compact) on both product pages.
  - `Story.tsx`: pinned scroll-scrubbed sequence (floor lights up, a guest walks across, booth appears, print slides out, keepsake steps forward). Base CSS is the static end state; JS adds `.story--live` for the animated version.
  - `EventsStrip.tsx`: pinned horizontal gallery on desktop (adds `.hs--live`), swipeable row on phones. `Marquee.tsx`: kinetic type band that reacts to scroll velocity.
  - `Interactions.tsx`: site-wide scroll and pointer layer driven by data attributes in server-rendered pages: `data-reveal` (`left`/`right`/`scale` variants), `data-reveal-group`, `data-wipe` (clip-path wipe), `data-parallax` (media drifts inside its frame; **the parent must have `overflow: hidden` and a fixed aspect so the scaled media never spills**), `data-magnetic`, `data-tilt`. `.mega` headings rise line by line (SplitText) and their `em` highlighter marker draws.
  - **Animation must fail safe, never leave content hidden.** `Interactions` only hides what is below the fold, then a sweep (on scroll end, on refresh, every 1.5 s) reveals anything the triggers missed, instantly if the visitor already scrolled past it. `lib/gsap.ts` sets `gsap.ticker.lagSmoothing(0)` so animations finish in real time even on slow or throttled frames. The hero entrance also finishes after 4.5 s of real time. Keep any new scroll animation to this pattern: use the `arm()` approach, never a bare `gsap.from` with a one-shot trigger.
  - `SectionDots.tsx` (home only, desktop) is a side index of the seven sections, matched by ids `s-hero`, `s-plan`, `s-experiences`, `s-how`, `s-connect`, `s-faq`, `s-outro`; `lib/scroll.ts` has the shared `jumpTo()`. **Render `<Interactions />` as the last child inside every page, not in the layout**, otherwise it mutates elements before they hydrate and React logs a hydration mismatch.
- **Gentle interactions (all respect `prefers-reduced-motion`, none glow):** `ScrollProgress` (thin reading line, in the layout), `Header` hides on scroll down and returns on scroll up, `.mega` headings rise line by line (SplitText, applied in `Interactions`), `Faq` is a GSAP-animated accordion (used on every page that has an FAQ), hero photos are **draggable** (`Hero.tsx`, desktop), `FloorBackdrop` puts the tile floor behind the home outro, `ShowcaseIndex` is a sticky scroll-spy list that jumps to each experience, `PrintStack` fans out our prints on hover and cycles on click, `Motif` illustrations respond (gobo light follows the pointer, fan speeds up on hover, mapping outline draws itself and its windows can be tapped), `HowSteps` fills a line as you scroll, and `QuickConnect` shows a live preview of the WhatsApp message.
- **Do not name a CSS class `.wa`** for anything new: it is the floating WhatsApp button.
- **No server for forms.** `EnquiryForm` builds a message and opens `wa.me` with it (plus a `mailto:` fallback). `KeepsakeBuilder` (a client-side photo-keepsake preview) also links to WhatsApp. If a real backend or email service is added later, it should replace these two places only.
- **Home is seven sections [Client]:** (1) hero, (2) "Start with your event / What are you planning?" path cards, (3) all five experiences with media and an explanation (`SolutionShowcase`: real video or photo where we have it, a calm flat illustration from `Motif` where we don't), (4) how we work, (5) connect (point of contact, WhatsApp and call, `QuickConnect` form), (6) FAQ, (7) outro. Do not add sections without being asked. `Story`, `Marquee`, `EventsStrip`, `SolutionFinder` (on `/solutions`), `LightsOff` (on `/solutions` and `/solutions/floor-projection`) are built; `Story`, `Marquee` and `EventsStrip` are currently unused.
- **Pages (phase 1):** `/` (home), `/solutions` (hub), `/solutions/floor-projection`, `/solutions/magixpix`, `/weddings-and-social-events` (priority path), `/our-work`, `/how-we-work`, `/plan-your-event` (the brief; also "Contact"). Old URLs (`/floor-projection`, `/magixpix`, `/gallery`, `/contact`) redirect via `next.config.ts`. The full 13-page plan, page sections and journey live in `docs-private/SITE_DESIGN.md` and `docs-private/PAGE_DESIGN.md`.
- **Event-team components:** `SolutionCards` (the five, data from `solutions.ts`), `SolutionFinder` (3 questions, then a suggested setup and a pre-filled WhatsApp), `LightsOff` (lit vs dark venue simulation: four of five solutions are made of light), `BriefForm` (brief to WhatsApp for the POC, mailto fallback), `ShareButton` ("Send to my client"), `MobileBar` (sticky WhatsApp and Call on phones; the floating WhatsApp button is desktop only).
- **Honesty rules for solution content:** `solutions.ts` and the pages say "what we'll check with you" at the venue, never hard venue requirements, specs, sizes, distances or lead times that Prime has not confirmed. Solutions without our own footage show "Proof on request". Never call the 3D fan a "hologram".
- All styling is in `src/app/globals.css` using the brand tokens at the top (violet `#5002B0`, lime `#A3FA04`, and so on). Class-based, mobile-first, no CSS framework.

## Testing motion

The preview browser pane often throttles `requestAnimationFrame` to about 1 fps, so animations look frozen. In dev only, `window.__gsap` and `window.__ST` (ScrollTrigger) are exposed. Step the clock with `__gsap.globalTimeline.totalTime(__gsap.globalTimeline.totalTime() + 8)`, and for scroll-scrubbed sections scroll with `window.scrollTo({ top, behavior: "instant" })`, call `__ST.update()`, then advance the clock again. These hooks are stripped from production builds.

## Brand

The design follows `docs-private/BRAND_GUIDE.md`. Key points that matter when editing UI:
- **Direction: calm and human, not glossy or neon [Client feedback].** Warm paper background (`--paper`), white cards with soft shadows, real photos, plain language. **No glows, text-shadows, pulsing, neon outlines or custom cursor.** The UI lime is the softened `--lime-400: #c4e86b` (the logo keeps its own `#a3fa04`). Use lime sparingly: small accents and the primary button on dark sections; on light sections emphasise words with the highlighter marker (`.mega em`) and use violet buttons.
- Buttons: lime with dark ink text on dark sections (`.btn--lime`), violet with white text on light sections (`.btn--violet`). Never white text on lime, and never the red tagline on violet.
- The lime "beam" (`.beam`) is now a thin still rule that echoes the logo's band.
- Logo files: `public/logo.png` and `public/logo-sm.png` (from `assets/logo/logo-v2.png`). The logo is a raster image on a white background, so on dark sections place it on a white plate (see `.footer__logo`). A vector/transparent version is still needed.

## Private docs

Strategy, brand guide, product notes and the discovery brief are **not in this public repo**. They live in the private repo `Shubh-desai7/prime-media-docs`. Clone it into `docs-private/` at the project root (that folder is gitignored here):

```bash
git clone https://github.com/Shubh-desai7/prime-media-docs docs-private
```

Read `docs-private/STRATEGY_ICP_AND_WEBSITE.md` (ICP, plan), `docs-private/BRAND_GUIDE.md` (logo, colours, voice) and `docs-private/PRODUCT_NOTES.md` (products, which footage is cleared, legal flags) before changing content or design. Do not copy their contents into this public repo. `assets/` holds the client's source logos. `.claude/launch.json` is the dev-server config.

## Deployment (Vercel)

Import the repo in Vercel (framework auto-detected) and set these env vars. Each is public, so only use values meant to be shown on the site:

- `NEXT_PUBLIC_WHATSAPP_NUMBER`: POC's WhatsApp number, digits only with country code (for example `919876543210`). **If unset, WhatsApp links open WhatsApp's number picker instead of the POC.**
- `NEXT_PUBLIC_CONTACT_EMAIL` (defaults to the old site's address)
- `NEXT_PUBLIC_SITE_URL`: the production URL (used for metadata)

## Known gaps

- The second phone number (+91 99044 45164) comes from the old site and reference, and is not separately confirmed. No reply-time promise, partner programme, or spec sizes/distances (3D fan sizes, gobo throw distance) exist: **the site must not invent them; it tells visitors to reach out to the team for these.**
- Guest consent for faces in the own wedding videos/photos is given, and the "MagixPix" name is cleared (client confirmed). Keep the footer attribution.
- Own footage is low-resolution (the booth clip is 320×240). No testimonials yet.
- No SVG or transparent logo yet.
- Domain and Google Business Profile are not set up.
