"use client";

/**
 * Ornate ivory-and-gold 19th-century Indo-Victorian crown crest & plinth base
 * for The Grand Curiosity Cabinet (4 sides x 6 exhibits = 24 projects).
 * Pure hand-coded SVG — zero raster/AI images.
 */

export function AlmirahCrown({
  activeFaceName,
  activeFaceSubtitle,
  rotationAngle,
}: {
  activeFaceName: string;
  activeFaceSubtitle: string;
  rotationAngle: number;
}) {
  return (
    <svg
      viewBox="0 0 920 116"
      className="mx-auto h-auto w-full max-w-[540px] select-none"
      role="img"
      aria-label="Ornate ivory and antique gold carved crown crest"
    >
      <defs>
        <linearGradient id="ivoryCrownGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="60%" stopColor="#FAF5EB" />
          <stop offset="100%" stopColor="#EFE5D2" />
        </linearGradient>
        <pattern id="goldLattice" width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M 8 0 L 16 8 L 8 16 L 0 8 Z" fill="none" stroke="#C49A4D" strokeWidth="0.6" opacity="0.45" />
          <circle cx="8" cy="8" r="1" fill="#C49A4D" opacity="0.35" />
        </pattern>
      </defs>

      {/* Curved Victorian-Baroque Ivory Arch Crest */}
      <path
        d="M 270 64 C 324 14, 386 10, 460 4 C 534 10, 596 14, 650 64 Z"
        fill="url(#ivoryCrownGrad)"
        stroke="#C49A4D"
        strokeWidth="1.8"
      />
      <path
        d="M 304 61 C 348 22, 400 18, 460 13 C 520 18, 572 22, 616 61"
        fill="none"
        stroke="#A67C2E"
        strokeWidth="1"
        opacity="0.8"
      />

      {/* Central Antique-Gold Floral Sunburst Finial */}
      <g transform="translate(460, 39)">
        <circle r="19" fill="#FFFFFF" stroke="#C49A4D" strokeWidth="1.4" />
        <g
          style={{
            transform: `rotate(${rotationAngle}deg)`,
            transition: "transform 920ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <path
              key={a}
              d="M 0 -4 Q 3.2 -10 0 -14 Q -3.2 -10 0 -4 Z"
              fill={a % 90 === 0 ? "#B89A5E" : "#C49A4D"}
              transform={`rotate(${a})`}
            />
          ))}
        </g>
        <circle r="3.2" fill="#A67C2E" />
      </g>

      {/* Symmetrical gold scrollwork flanking the arch */}
      <g fill="none" stroke="#C49A4D" strokeWidth="1.3">
        <path d="M 270 64 Q 222 32 174 54 Q 152 62 134 64" />
        <path d="M 232 54 Q 214 40 194 49" stroke="#A67C2E" strokeWidth="0.9" />
        <circle cx="190" cy="52" r="2.8" fill="#C49A4D" />
        <circle cx="134" cy="64" r="3" fill="#B89A5E" />

        <path d="M 650 64 Q 698 32 746 54 Q 768 62 786 64" />
        <path d="M 688 54 Q 706 40 726 49" stroke="#A67C2E" strokeWidth="0.9" />
        <circle cx="730" cy="52" r="2.8" fill="#C49A4D" />
        <circle cx="786" cy="64" r="3" fill="#B89A5E" />
      </g>

      {/* Layered Ivory & Gold Cornice Moulding */}
      <rect x="10" y="64" width="900" height="12" fill="#FFFFFF" stroke="#C49A4D" strokeWidth="1.5" />
      <rect x="20" y="76" width="880" height="38" fill="url(#ivoryCrownGrad)" stroke="#C49A4D" strokeWidth="1.5" />
      <rect x="20" y="76" width="880" height="38" fill="url(#goldLattice)" />

      {/* Engraved gold corner medallions */}
      {[58, 862].map((cx) => (
        <g key={cx} transform={`translate(${cx}, 95)`}>
          <polygon points="0,-10 10,0 0,10 -10,0" fill="#FFFFFF" stroke="#C49A4D" strokeWidth="1.1" />
          <circle r="3" fill="#B89A5E" />
        </g>
      ))}

      {/* Central Ivory & Gold Engraved Title Plaque */}
      <rect x="190" y="82" width="540" height="26" fill="#FFFFFF" stroke="#C49A4D" strokeWidth="1.2" />
      <rect x="194" y="86" width="532" height="18" fill="none" stroke="#E6D8BC" strokeWidth="0.8" />
      <text
        x="460"
        y="99"
        textAnchor="middle"
        fontSize="11"
        fontWeight="600"
        letterSpacing="2"
        fontFamily="var(--font-eb-garamond), Georgia, serif"
        fill="#242424"
      >
        {`${activeFaceName.toUpperCase()} · ${activeFaceSubtitle.toUpperCase()}`}
      </text>
    </svg>
  );
}

export function AlmirahPlinth({
  secretFound,
  onToggleSecret,
}: {
  secretFound: boolean;
  onToggleSecret: () => void;
}) {
  return (
    <svg
      viewBox="0 0 920 58"
      className="mx-auto h-auto w-full max-w-[540px] select-none"
      role="group"
      aria-label="Ivory and antique gold pedestal plinth"
    >
      {/* Warm neutral floor shadow */}
      <ellipse cx="460" cy="50" rx="410" ry="7" fill="#A67C2E" opacity="0.14" />

      {/* Substantial stepped ivory plinth */}
      <rect x="26" y="0" width="868" height="12" fill="#FFFFFF" stroke="#C49A4D" strokeWidth="1.4" />
      <rect x="12" y="12" width="896" height="20" fill="#F4EFE5" stroke="#C49A4D" strokeWidth="1.5" />
      <line x1="28" y1="22" x2="892" y2="22" stroke="#C49A4D" strokeWidth="0.9" strokeDasharray="6 5" />

      {/* Elegant turned ivory & gold feet */}
      {[56, 438, 820].map((x) => (
        <g key={x}>
          <rect x={x} y="32" width="44" height="15" rx="5" fill="#EFE5D2" stroke="#C49A4D" strokeWidth="1.3" />
          <line x1={x + 6} y1="39" x2={x + 38} y2="39" stroke="#A67C2E" strokeWidth="1.2" />
        </g>
      ))}

      {/* Subtle brass keyhole (Easter egg) */}
      <g
        transform="translate(460, 22)"
        role="button"
        tabIndex={0}
        aria-label="Inspect hidden keyhole in almirah plinth"
        onClick={onToggleSecret}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onToggleSecret();
          }
        }}
        style={{ cursor: "pointer", outline: "none" }}
      >
        <rect
          x="-18"
          y="-7"
          width="36"
          height="14"
          rx="3"
          fill={secretFound ? "#B89A5E" : "#C49A4D"}
          stroke="#A67C2E"
          strokeWidth="1"
        />
        <circle cx="0" cy="-1.2" r="2.3" fill="#FFFFFF" />
        <polygon points="-1.4,-1 1.4,-1 2.1,4 -2.1,4" fill="#FFFFFF" />
      </g>
    </svg>
  );
}
