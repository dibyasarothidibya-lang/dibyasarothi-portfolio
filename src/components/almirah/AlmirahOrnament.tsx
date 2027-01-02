"use client";

/**
 * Ornate Bengal-Victorian hand-coded SVG crests, scalloped arches,
 * geometric jali corner filigree, and carved plinth base for the Revolving Almirah.
 * Zero raster/AI images. Palette: #242424 ink, #38342F wood trim, #B58B4C brass,
 * #FF5E1F vermilion accent, #F4EFE5 parchment, #FFFFFF ivory.
 */

export function AlmirahCrown({
  activeFaceTitle,
  activeFaceSubtitle,
  rotationAngle,
}: {
  activeFaceTitle: string;
  activeFaceSubtitle: string;
  rotationAngle: number;
}) {
  return (
    <svg
      viewBox="0 0 1120 126"
      className="h-auto w-full select-none"
      role="img"
      aria-label="Ornate carved Bengal-Victorian crown crest of the Revolving Almirah"
    >
      <defs>
        <pattern id="jaliCrown" width="16" height="16" patternUnits="userSpaceOnUse">
          <path
            d="M 8 0 L 16 8 L 8 16 L 0 8 Z"
            fill="none"
            stroke="#B58B4C"
            strokeWidth="0.6"
            opacity="0.45"
          />
          <circle cx="8" cy="8" r="1.2" fill="#38342F" opacity="0.2" />
        </pattern>
        <linearGradient id="almirahCrownGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#F4EFE5" />
        </linearGradient>
      </defs>

      {/* Top carved Bengal scalloped arch crest */}
      <path
        d="M 380 68 C 430 16, 480 12, 560 6 C 640 12, 690 16, 740 68 Z"
        fill="url(#almirahCrownGrad)"
        stroke="#242424"
        strokeWidth="1.5"
      />
      <path
        d="M 410 66 C 452 26, 496 22, 560 16 C 624 22, 668 26, 710 66"
        fill="none"
        stroke="#B58B4C"
        strokeWidth="1"
      />

      {/* Lotus / sunburst radial finial ornament in center crest */}
      <g transform="translate(560, 42)">
        <circle r="21" fill="#FFFFFF" stroke="#242424" strokeWidth="1.2" />
        <circle
          r="17"
          fill="none"
          stroke="#B58B4C"
          strokeWidth="0.9"
          strokeDasharray="3 2.5"
          style={{
            transform: `rotate(${rotationAngle}deg)`,
            transition: "transform 650ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        />
        {/* 8 carved lotus petals */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
          <path
            key={a}
            d="M 0 -5 Q 3.5 -11 0 -15 Q -3.5 -11 0 -5 Z"
            fill={a % 90 === 0 ? "#FF5E1F" : "#B58B4C"}
            opacity={a % 90 === 0 ? 0.9 : 0.65}
            transform={`rotate(${a + rotationAngle * 0.5})`}
            style={{ transition: "transform 650ms cubic-bezier(0.22, 1, 0.36, 1)" }}
          />
        ))}
        <circle r="3.4" fill="#242424" />
      </g>

      {/* Left & Right filigree vine scrolls flanking the arch */}
      <g stroke="#38342F" fill="none" strokeWidth="1.1" opacity="0.85">
        <path d="M 380 68 Q 330 40 270 62 Q 245 71 226 68" />
        <path d="M 340 58 Q 320 42 298 52" stroke="#B58B4C" />
        <circle cx="294" cy="54" r="2.6" fill="#FF5E1F" stroke="#242424" strokeWidth="0.8" />
        <circle cx="226" cy="68" r="3" fill="#B58B4C" stroke="#242424" strokeWidth="0.8" />

        <path d="M 740 68 Q 790 40 850 62 Q 875 71 894 68" />
        <path d="M 780 58 Q 800 42 822 52" stroke="#B58B4C" />
        <circle cx="826" cy="54" r="2.6" fill="#FF5E1F" stroke="#242424" strokeWidth="0.8" />
        <circle cx="894" cy="68" r="3" fill="#B58B4C" stroke="#242424" strokeWidth="0.8" />
      </g>

      {/* Wide stepped cornice moulding */}
      <rect x="12" y="68" width="1096" height="14" fill="#FFFFFF" stroke="#242424" strokeWidth="1.5" />
      <rect x="20" y="82" width="1080" height="44" fill="#F4EFE5" stroke="#242424" strokeWidth="1.4" />
      <rect x="20" y="82" width="1080" height="44" fill="url(#jaliCrown)" />

      {/* Left & Right engraved diamond medallions */}
      {[78, 1042].map((cx) => (
        <g key={cx} transform={`translate(${cx}, 104)`}>
          <polygon points="0,-11 11,0 0,11 -11,0" fill="#FFFFFF" stroke="#242424" strokeWidth="1" />
          <polygon points="0,-6 6,0 0,6 -6,0" fill="#FF5E1F" />
        </g>
      ))}

      {/* Central engraved brass title plaque showing the active almirah side */}
      <rect x="260" y="89" width="600" height="30" fill="#FFFFFF" stroke="#242424" strokeWidth="1" />
      <rect x="264" y="93" width="592" height="22" fill="none" stroke="#B58B4C" strokeWidth="0.7" />
      <text
        x="560"
        y="108"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="600"
        letterSpacing="2"
        fontFamily="var(--font-eb-garamond), Georgia, serif"
        fill="#242424"
      >
        {activeFaceTitle.toUpperCase()} · {activeFaceSubtitle.toUpperCase()}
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
      viewBox="0 0 1120 56"
      className="h-auto w-full select-none"
      role="group"
      aria-label="Carved plinth base of the Revolving Almirah"
    >
      {/* Subtle drop shadow beneath turned bun feet */}
      <ellipse cx="560" cy="48" rx="480" ry="7" fill="#242424" opacity="0.09" />

      {/* Main stepped apron & plinth */}
      <rect x="20" y="0" width="1080" height="12" fill="#E7E5E1" stroke="#242424" strokeWidth="1.3" />
      <rect x="8" y="12" width="1104" height="20" fill="#F4EFE5" stroke="#242424" strokeWidth="1.5" />
      <line x1="20" y1="22" x2="1100" y2="22" stroke="#B58B4C" strokeWidth="0.9" strokeDasharray="6 4" />

      {/* Turned brass-capped legs */}
      {[64, 538, 1012].map((x) => (
        <g key={x}>
          <rect x={x} y="32" width="44" height="14" rx="5" fill="#38342F" stroke="#242424" strokeWidth="1.1" />
          <line x1={x + 6} y1="36" x2={x + 38} y2="36" stroke="#B58B4C" strokeWidth="1.2" opacity="0.8" />
        </g>
      ))}

      {/* Secret brass keyhole in center apron */}
      <g
        transform="translate(560, 22)"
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
          fill={secretFound ? "#FF5E1F" : "#B58B4C"}
          stroke="#242424"
          strokeWidth="1"
        />
        <circle cx="0" cy="-1.2" r="2.4" fill="#242424" />
        <polygon points="-1.4,-1 1.4,-1 2.2,4 -2.2,4" fill="#242424" />
      </g>
    </svg>
  );
}
