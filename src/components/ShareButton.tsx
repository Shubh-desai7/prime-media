"use client";

import { useState } from "react";

/** "Send to my client": uses the native share sheet when available, otherwise opens WhatsApp with the page link. */
export default function ShareButton({ title, className = "btn btn--ghost" }: { title: string; className?: string }) {
  const [note, setNote] = useState("");

  async function share() {
    const url = window.location.href;
    const text = `${title} by Prime Media`;
    try {
      if (navigator.share) {
        await navigator.share({ title: text, text, url });
        return;
      }
    } catch {
      return; // user cancelled the share sheet
    }
    window.open(`https://wa.me/?text=${encodeURIComponent(`${text}: ${url}`)}`, "_blank", "noopener,noreferrer");
    setNote("Opened WhatsApp");
  }

  return (
    <button type="button" className={className} onClick={share} data-magnetic>
      Send to my client{note && <span className="sr-only"> ({note})</span>}
    </button>
  );
}
