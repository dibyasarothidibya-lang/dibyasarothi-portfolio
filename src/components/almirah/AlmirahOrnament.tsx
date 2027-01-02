"use client";

/**
 * Ornate 19th-century Indo-Victorian carved walnut/teak & brass crown crest
 * and pedestal plinth for Vegapunk's Drawers (Revolving Almirah).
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
      viewBox="0 0 920 112"
      className="mx-auto h-auto w-full max-w-[820px] select-none"
      role="img"
      aria-label="Carved walnut and brass crown crest of Vegapunk's Drawers"
    >
      <defs>
        <linearGradient id="walnutCrownGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4A3122" />
          <stop offset="100%" stopColor="#2F1E14" />
        </linearGradient>
        <pattern id="brassJali" width="14" height="14" patternUnits="userSpaceOnUse">
          <path d="M 7 0 L 14 7 L 7 14 L 0 7 Z" fill="none" stroke="#C49A4D" strokeWidth="0.6" opacity="0.38" />
        </pattern>
      </defs>

      {/* Scalloped Indo-Victorian pediment crest */}
      <path
        d="M 290 62 C 336 16, 390 12, 460 5 C 530 12, 584 16, 630 62 Z"
        fill="url(#walnutCrownGrad)"
        stroke="#1E120B"
        strokeWidth="1.5"
      />
      <path
        d="M 318 59 C 358 24, 404 20, 460 15 C 516 20, 562 24, 602 59"
        fill="none"
        stroke="#C49A4D"
        strokeWidth="1"
      />

      {/* Revolving Brass Sunburst / Lotus Finial */}
      <g transform="translate(460, 38)">
        <circle r="19" fill="#24160E" stroke="#C49A4D" strokeWidth="1.4" />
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
              fill={a % 90 === 0 ? "#FF5E1F" : "#C49A4D"}
              transform={`rotate(${a})`}
            />
          ))}
        </g>
        <circle r="3.4" fill="#F4EFE5" stroke="#1E120B" strokeWidth="0.8" />
      </g>

      {/* Flanking teak floral scroll arches */}
      <g fill="none" stroke="#4A3122" strokeWidth="2.2">
        <path d="M 290 62 Q 246 34 198 54 Q 178 62 162 62" />
        <path d="M 630 62 Q 674 34 722 54 Q 742 62 758 62" />
      </g>
      <g fill="none" stroke="#C49A4D" strokeWidth="0.9">
        <path d="M 284 60 Q 248 40 206 56" />
        <path d="M 636 60 Q 672 40 714 56" />
        <circle cx="202" cy="57" r="2.8" fill="#FF5E1F" stroke="#1E120B" strokeWidth="0.7" />
        <circle cx="718" cy="57" r="2.8" fill="#FF5E1F" stroke="#1E120B" strokeWidth="0.7" />
      </g>

      {/* Stepped carved cornice bar */}
      <rect x="14" y="62" width="892" height="12" fill="#2F1E14" stroke="#1E120B" strokeWidth="1.4" />
      <rect x="24" y="74" width="872" height="36" fill="#3A261A" stroke="#1E120B" strokeWidth="1.4" />
      <rect x="24" y="74" width="872" height="36" fill="url(#brassJali)" />

      {/* Engraved Brass Corner Rosettes */}
      {[62, 858].map((cx) => (
        <g key={cx} transform={`translate(${cx}, 92)`}>
          <polygon points="0,-10 10,0 0,10 -10,0" fill="#24160E" stroke="#C49A4D" strokeWidth="1" />
          <circle r="3" fill="#FF5E1F" />
        </g>
      ))}

      {/* Central Brass Nameplate showing active Satellite Face */}
      <rect x="210" y="79" width="500" height="26" fill="#F4EFE5" stroke="#C49A4D" strokeWidth="1.2" />
      <text
        x="460"
        y="95.5"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="600"
        letterSpacing="2.2"
        fontFamily="var(--font-eb-garamond), Georgia, serif"
        fill="#24160E"
      >
        {`VEGAPUNK'S DRAWERS · ${activeFaceName.toUpperCase()} (${activeFaceSubtitle.toUpperCase()})`}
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
      className="mx-auto h-auto w-full max-w-[820px] select-none"
      role="group"
      aria-label="Carved walnut plinth pedestal of Vegapunk's Drawers"
    >
      {/* Floor ground shadow */}
      <ellipse cx="460" cy="50" rx="400" ry="7" fill="#24160E" opacity="0.16" />

      {/* Carved stepped walnut pedestal */}
      <rect x="28" y="0" width="864" height="12" fill="#4A3122" stroke="#1E120B" strokeWidth="1.3" />
      <rect x="14" y="12" width="892" height="20" fill="#2F1E14" stroke="#1E120B" strokeWidth="1.5" />
      <line x1="28" y1="22" x2="892" y2="22" stroke="#C49A4D" strokeWidth="0.9" strokeDasharray="6 5" opacity="0.85" />

      {/* Three turned walnut feet with brass collars */}
      {[58, 438, 818].map((x) => (
        <g key={x}>
          <rect x={x} y="32" width="44" height="15" rx="4" fill="#24160E" stroke="#1E120B" strokeWidth="1" />
          <line x1={x + 5} y1="36" x2={x + 39} y2="36" stroke="#C49A4D" strokeWidth="1.4" />
        </g>
      ))}

      {/* Hidden brass keyhole in center apron */}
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
          fill={secretFound ? "#FF5E1F" : "#C49A4D"}
          stroke="#1E120B"
          strokeWidth="1"
        />
        <circle cx="0" cy="-1.2" r="2.3" fill="#1E120B" />
        <polygon points="-1.4,-1 1.4,-1 2.1,4 -2.1,4" fill="#1E120B" />
      </g>
    </svg>
  );
}
