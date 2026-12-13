/** Calm, flat illustrations for solutions we have no footage of yet. Always shown with an "Illustration" caption. */
export default function Motif({ kind }: { kind: "gobo" | "fan" | "mapping" }) {
  return (
    <svg viewBox="0 0 400 300" role="img" aria-label={`Illustration of ${kind === "gobo" ? "a gobo projector lighting a monogram" : kind === "fan" ? "a spinning 3D fan" : "projection mapping on a building"}`}>
      <rect width="400" height="300" fill="#2a1a52" />
      {kind === "gobo" && (
        <g>
          <polygon points="36,26 280,168 214,196" fill="#f3e9d2" opacity=".2" />
          <ellipse cx="256" cy="196" rx="86" ry="30" fill="#f3e9d2" opacity=".28" />
          <text x="256" y="206" textAnchor="middle" fontSize="34" fontWeight="700" fill="#f3e9d2" style={{ fontFamily: "var(--font-display), sans-serif" }}>R &amp; A</text>
          <circle cx="36" cy="26" r="9" fill="#f3e9d2" />
          <rect x="20" y="214" width="360" height="3" fill="#b9a6e8" opacity=".35" />
        </g>
      )}
      {kind === "fan" && (
        <g fill="none" strokeLinecap="round">
          <circle cx="200" cy="150" r="96" stroke="#b9a6e8" strokeWidth="5" strokeDasharray="60 34" opacity=".8" />
          <circle cx="200" cy="150" r="66" stroke="#c4e86b" strokeWidth="5" strokeDasharray="44 26" opacity=".85" />
          <circle cx="200" cy="150" r="38" stroke="#b9a6e8" strokeWidth="5" strokeDasharray="24 16" opacity=".8" />
          <circle cx="200" cy="150" r="7" fill="#f3e9d2" stroke="none" />
          <line x1="200" y1="262" x2="200" y2="290" stroke="#b9a6e8" strokeWidth="6" opacity=".5" />
        </g>
      )}
      {kind === "mapping" && (
        <g fill="none" stroke="#b9a6e8" strokeWidth="3" strokeLinejoin="round">
          <polygon points="110,262 110,112 200,52 290,112 290,262" />
          <line x1="110" y1="112" x2="290" y2="112" />
          <rect x="140" y="140" width="34" height="40" fill="#c4e86b" fillOpacity=".5" />
          <rect x="226" y="140" width="34" height="40" fill="#b9a6e8" fillOpacity=".45" />
          <rect x="140" y="206" width="34" height="40" fill="#b9a6e8" fillOpacity=".3" />
          <rect x="226" y="206" width="34" height="40" fill="#c4e86b" fillOpacity=".35" />
        </g>
      )}
    </svg>
  );
}
