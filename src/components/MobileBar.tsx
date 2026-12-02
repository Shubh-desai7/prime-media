import { site, whatsappLink } from "@/lib/site";

/** Sticky bottom bar on phones: one tap to WhatsApp or call the point of contact. Hidden on desktop (the floating button covers it). */
export default function MobileBar() {
  return (
    <div className="mbar" role="navigation" aria-label="Contact the team">
      <a className="mbar__wa" href={whatsappLink("Hi Prime Media! I'd like to check availability for an event.")} target="_blank" rel="noopener noreferrer">
        WhatsApp
      </a>
      <a className="mbar__call" href={`tel:${site.phones[0].tel}`}>
        Call {site.poc.name.split(" ")[0]}
      </a>
    </div>
  );
}
