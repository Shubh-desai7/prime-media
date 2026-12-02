// Single source for the five solutions. Everything here is either client-confirmed or deliberately vague.
// Venue requirements, specs, sizes, distances and lead times that Prime has NOT confirmed must not be added here.
import { whatsappLink } from "@/lib/site";

export type Solution = {
  slug: string;
  name: string;
  short: string;
  best: string[];
  /** "any" = works in lit venues; "low" = a light-based solution that looks best in low light. */
  light: "any" | "low";
  /** "own" = we hold Prime's own footage; "request" = shown honestly as proof on request. */
  proof: "own" | "request";
  /** Page exists on the site yet? Phase 1 = floor and MagixPix. */
  built: boolean;
  lead: string;
  /** Rental is the default; sale is possible for gobo and the 3D fan [Client]. */
  also_sold: boolean;
  cta: "date" | "quote";
};

export const solutions: Solution[] = [
  {
    slug: "magixpix",
    name: "MagixPix photo booth",
    short: "A touchscreen photo booth. Every guest leaves with a themed print and a digital copy by email and WhatsApp.",
    best: ["Weddings", "Receptions", "Sangeet", "Brand activations"],
    light: "any",
    proof: "own",
    built: true,
    lead: "Book as early as you can",
    also_sold: false,
    cta: "date",
  },
  {
    slug: "floor-projection",
    name: "Floor projection",
    short: "An interactive floor that reacts to every step: a welcome with names, petals, patterns and games.",
    best: ["Entrances", "Aisles", "Dance floors", "Kids' zones"],
    light: "low",
    proof: "own",
    built: true,
    lead: "Book as early as you can",
    also_sold: false,
    cta: "date",
  },
  {
    slug: "gobo-lens-projection",
    name: "Gobo lens projection",
    short: "A custom gobo lens projector that throws a name, monogram or logo in light onto a floor, wall or ceiling.",
    best: ["Monograms", "Welcome walls", "Brand logos", "Shop fronts"],
    light: "low",
    proof: "request",
    built: false,
    lead: "Custom gobo: at least a week",
    also_sold: true,
    cta: "quote",
  },
  {
    slug: "3d-fan",
    name: "3D fan",
    short: "A spinning LED fan that shows floating, 3D-style visuals in the air.",
    best: ["Shop fronts", "Reception desks", "Exhibition stands", "Launches"],
    light: "low",
    proof: "request",
    built: false,
    lead: "Ask us for timing",
    also_sold: true,
    cta: "quote",
  },
  {
    slug: "projection-mapping",
    name: "Projection mapping",
    short: "Animation mapped to the exact edges of buildings, stages, products and wedding venues.",
    best: ["Launches", "Stages", "Façades", "Large weddings"],
    light: "low",
    proof: "request",
    built: false,
    lead: "Talk to us early",
    also_sold: false,
    cta: "date",
  },
];

export const solutionBySlug = (slug: string) => {
  const s = solutions.find((x) => x.slug === slug);
  if (!s) throw new Error(`Unknown solution: ${slug}`);
  return s;
};

/** Where a solution card should link. Unbuilt pages open a pre-filled WhatsApp chat instead of a 404. */
export function solutionLink(s: Solution): { href: string; external: boolean; label: string } {
  if (s.built) return { href: `/solutions/${s.slug}`, external: false, label: "Explore" };
  return {
    href: whatsappLink(`Hi Prime Media! I'd like to know more about ${s.name} for an event.`),
    external: true,
    label: "Ask about this",
  };
}
