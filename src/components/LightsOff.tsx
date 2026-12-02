"use client";

import { useState } from "react";

/**
 * "Lights off" scene: four of our five solutions are made of light and look best in low light.
 * This simulates a lit room vs a dark one so planners see why venue lighting matters. It is a preview, not footage.
 */
export default function LightsOff() {
  const [dark, setDark] = useState(false);

  return (
    <div className="lo" data-dark={dark}>
      <svg viewBox="0 0 680 300" role="img" aria-label="A venue with a floor, a gobo monogram, a 3D fan, a building edge-trace and a photo booth, shown lit or dark.">
        <rect className="lo-bg" width="680" height="300" />
        {/* floor tiles */}
        <g className="lo-glow lo-floor">
          <polygon points="40,290 230,170 410,170 600,290" />
          <path d="M135,230 L300,170 M240,290 L320,170 M340,290 L340,170 M440,290 L360,170 M545,290 L395,170 M90,260 L580,260 M185,210 L470,210" />
        </g>
        {/* gobo cone and monogram */}
        <g className="lo-glow lo-gobo">
          <polygon points="60,20 250,120 190,150" />
          <ellipse cx="215" cy="140" rx="46" ry="16" />
          <text x="215" y="146" textAnchor="middle">R &amp; A</text>
        </g>
        {/* 3D fan */}
        <g className="lo-glow lo-fan">
          <circle cx="410" cy="100" r="46" />
          <circle cx="410" cy="100" r="32" />
          <circle cx="410" cy="100" r="18" />
        </g>
        {/* mapped building */}
        <g className="lo-glow lo-map">
          <polygon points="520,170 520,70 570,40 620,70 620,170" />
          <line x1="520" y1="70" x2="620" y2="70" />
          <rect x="535" y="90" width="18" height="22" />
          <rect x="587" y="90" width="18" height="22" />
        </g>
        {/* booth: always visible, lit or dark */}
        <g className="lo-booth">
          <rect x="300" y="196" width="44" height="64" rx="5" />
          <rect x="307" y="204" width="30" height="34" rx="2" />
        </g>
        {/* labels */}
        <g className="lo-labels">
          <text x="215" y="176" textAnchor="middle">Gobo</text>
          <text x="410" y="164" textAnchor="middle">3D fan</text>
          <text x="570" y="190" textAnchor="middle">Mapping</text>
          <text x="322" y="276" textAnchor="middle">MagixPix</text>
          <text x="140" y="284" textAnchor="middle">Floor</text>
        </g>
      </svg>
      <div className="lo__bar">
        <button type="button" className="switch" role="switch" aria-checked={dark} onClick={() => setDark(!dark)}>
          <span className="switch__knob" aria-hidden />
          <span>{dark ? "Lights off" : "Lights on"}</span>
        </button>
        <p aria-live="polite">
          {dark
            ? "Lights off: floor projection, gobo, 3D fan and mapping come alive. MagixPix looks the same."
            : "Lights on: light-based solutions look washed out. MagixPix works as normal. Flip the switch."}
        </p>
      </div>
      <p className="lo__note">A simulation to show how venue lighting changes what you see. Tell us your venue and time of day and we will advise.</p>
    </div>
  );
}
