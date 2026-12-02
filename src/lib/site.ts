// Central site config. Contact details come from env so the POC can change them in Vercel without a code change.
// WhatsApp number format: country code + number, digits only, e.g. 919876543210.
export const site = {
  name: "Prime Media",
  tagline: "Your Idea on Our Media",
  promise: "Make your event worth remembering.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://primemedia.example",
  // The POC number +91 98984 45164 is confirmed by the client. The env var overrides it if the POC changes.
  poc: { name: "Pragnesh Desai", role: "Point of contact" },
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919898445164",
  phones: [
    { display: "+91 98984 45164", tel: "+919898445164" },
    { display: "+91 99044 45164", tel: "+919904445164" },
  ],
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "primemedia@live.com",
  facebook: "https://www.facebook.com/primemedia6/",
  address: {
    line1: "Office No. 3, 1st Floor, Bai Avabai Shopping Center",
    line2: "Halar Road, Valsad 396001, Gujarat",
  },
  proof: "50+ weddings across Gujarat & Maharashtra",
  // MagixPix and the floor engine are product names of their respective owners; keep this attribution in the footer.
  trademark: "MagixPix and other product names are trademarks of their respective owners.",
} as const;

/** Build a WhatsApp click-to-chat link. Falls back to the number picker only if the number is cleared. */
export function whatsappLink(text: string): string {
  const base = site.whatsapp ? `https://wa.me/${site.whatsapp}` : "https://wa.me/";
  return `${base}?text=${encodeURIComponent(text)}`;
}

export function mailtoLink(subject: string, body: string): string {
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const nav = [
  { href: "/solutions", label: "Solutions" },
  { href: "/weddings-and-social-events", label: "Weddings & social" },
  { href: "/our-work", label: "Our work" },
  { href: "/how-we-work", label: "How we work" },
] as const;
