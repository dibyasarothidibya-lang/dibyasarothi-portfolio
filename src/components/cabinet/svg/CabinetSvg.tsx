"use client";

import { CABINET_EXHIBITS } from "@/data/cabinetData";
import { ExhibitArtwork } from "@/components/cabinet/svg/ExhibitArtwork";

interface CabinetSvgProps {
  openSlug: string | null;
  hoveredSlug: string | null;
  secretFound: boolean;
  onSelect: (slug: string) => void;
  onHover: (slug: string | null) => void;
  onToggleSecret: () => void;
}

const UPPER_POSITIONS = [
  { slug: "mediguard-ai", x: 108, y: 174 },
  { slug: "admind", x: 370, y: 174 },
  { slug: "voiceops", x: 632, y: 174 },
];

const LOWER_POSITIONS = [
  { slug: "data-harbour", x: 108, y: 404 },
  { slug: "clientforge", x: 370, y: 404 },
  { slug: "omnios", x: 632, y: 404 },
];

export function CabinetSvg({
  openSlug,
  hoveredSlug,
  secretFound,
  onSelect,
  onHover,
  onToggleSecret,
}: CabinetSvgProps) {
  const renderCompartment = (slug: string, x: number, y: number) => {
    const exhibit = CABINET_EXHIBITS.find((e) => e.slug === slug)!;
    const isOpen = openSlug === slug;
    const isHovered = hoveredSlug === slug;
    const isActive = isOpen || isHovered;
    const idPrefix =
      slug === "mediguard-ai"
        ? "MediGuardExhibit"
        : slug === "admind"
        ? "AdMindExhibit"
        : slug === "voiceops"
        ? "VoiceOPSExhibit"
        : slug === "data-harbour"
        ? "DataHarbourExhibit"
        : slug === "clientforge"
        ? "ClientForgeExhibit"
        : "OmniOSExhibit";

    return (
      <g
        key={slug}
        id={idPrefix}
        transform={`translate(${x}, ${y})`}
        className="cab-drawer-group"
        role="button"
        tabIndex={0}
        aria-expanded={isOpen}
        aria-label={`Open Exhibit ${exhibit.numeral}: ${exhibit.name} — ${exhibit.exhibitTitle}`}
        onClick={() => onSelect(slug)}
        onMouseEnter={() => onHover(slug)}
        onMouseLeave={() => onHover(null)}
        onFocus={() => onHover(slug)}
        onBlur={() => onHover(null)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelect(slug);
          }
        }}
        style={{ outline: "none" }}
      >
        <g className="cab-drawer-face">
          {/* Outer recessed shadow frame */}
          <rect
            x="0"
            y="0"
            width="238"
            height="196"
            rx="2"
            fill="#E7E5E1"
            stroke={isOpen ? "#FF5E1F" : isHovered ? "#242424" : "#38342F"}
            strokeWidth={isOpen ? 2 : 1.3}
          />
          {/* Inner brass fillet border */}
          <rect
            x="5"
            y="5"
            width="228"
            height="186"
            fill="#FFFFFF"
            stroke="#B58B4C"
            strokeWidth="0.7"
            opacity="0.9"
          />

          {/* Glass Display Vitrine Window */}
          <rect
            x="9"
            y="9"
            width="220"
            height="132"
            fill={isOpen ? "#FAF7F1" : "#F4EFE5"}
            stroke="#242424"
            strokeWidth="0.9"
          />
          {/* Subtle diagonal glass reflection line */}
          <path
            d="M 18 14 L 46 14 L 18 42 Z"
            fill="#FFFFFF"
            opacity="0.55"
            pointerEvents="none"
          />

          {/* Bespoke Miniature SVG Exhibit Artwork */}
          <g transform="translate(9, 7)">
            <ExhibitArtwork slug={slug} active={isActive} />
          </g>

          {/* Small brass corner rivets inside vitrine */}
          <circle cx="15" cy="15" r="1.4" fill="#B58B4C" />
          <circle cx="223" cy="15" r="1.4" fill="#B58B4C" />
          <circle cx="15" cy="135" r="1.4" fill="#B58B4C" />
          <circle cx="223" cy="135" r="1.4" fill="#B58B4C" />

          {/* Lower Drawer Front Panel */}
          <rect
            x="9"
            y="146"
            width="220"
            height="42"
            fill={isOpen ? "#FFF1E9" : "#F7F6F3"}
            stroke="#242424"
            strokeWidth="0.9"
          />
          <rect
            x="13"
            y="150"
            width="212"
            height="34"
            fill="none"
            stroke={isOpen ? "#FF5E1F" : "#8C8780"}
            strokeWidth="0.6"
            opacity="0.7"
          />

          {/* Engraved Nameplate */}
          <text
            x="22"
            y="164"
            fontSize="8"
            fontFamily="var(--font-ibm-plex-mono), monospace"
            fill={isOpen ? "#FF5E1F" : "#8C8780"}
            letterSpacing="0.8"
          >
            {`DRAWER 0${CABINET_EXHIBITS.findIndex((e) => e.slug === slug) + 1} · ${exhibit.numeral}`}
          </text>
          <text
            x="22"
            y="179"
            fontSize="13.5"
            fontWeight="600"
            fontFamily="var(--font-inter-tight), sans-serif"
            fill="#242424"
          >
            {exhibit.name}
          </text>

          {/* Interactive Brass Pull Handle */}
          <g className="cab-handle">
            <rect
              x="166"
              y="161"
              width="46"
              height="12"
              rx="6"
              fill={isOpen || isHovered ? "#FF5E1F" : "#B58B4C"}
              stroke="#242424"
              strokeWidth="1"
            />
            <circle cx="173" cy="167" r="1.5" fill="#242424" />
            <circle cx="205" cy="167" r="1.5" fill="#242424" />
          </g>
        </g>

        {/* Subtle active highlight halo */}
        {isOpen && (
          <rect
            x="-3"
            y="-3"
            width="244"
            height="202"
            rx="4"
            fill="none"
            stroke="#FF5E1F"
            strokeWidth="1"
            strokeDasharray="4 4"
            opacity="0.8"
            pointerEvents="none"
          />
        )}
      </g>
    );
  };

  return (
    <svg
      id="CuriosityCabinet"
      viewBox="0 0 980 690"
      className="h-auto w-full select-none"
      role="group"
      aria-label="Interactive Victorian Curiosity Cabinet housing six software engineering exhibits"
    >
      <defs>
        <pattern id="cabPaperGrain" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="0.55" fill="#38342F" fillOpacity="0.06" />
          <path d="M 0 16 L 16 0" stroke="#38342F" strokeWidth="0.25" strokeOpacity="0.05" />
        </pattern>
        <linearGradient id="cabBodyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#F4EFE5" />
        </linearGradient>
        <linearGradient id="cabCorniceGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F7F6F3" />
          <stop offset="100%" stopColor="#E7E5E1" />
        </linearGradient>
      </defs>

      {/* Canvas backdrop */}
      <rect width="980" height="690" fill="#F7F6F3" />
      <rect width="980" height="690" fill="url(#cabPaperGrain)" />

      {/* Ground shadow beneath turned feet */}
      <ellipse cx="490" cy="664" rx="408" ry="11" fill="#242424" opacity="0.09" />

      {/* Architectural Annotation Layer (subtle scientific engraving ticks) */}
      <g id="AnnotationLayer" stroke="#8C8780" strokeWidth="0.6" opacity="0.5">
        <line x1="22" y1="146" x2="48" y2="146" />
        <line x1="22" y1="628" x2="48" y2="628" />
        <line x1="30" y1="146" x2="30" y2="628" strokeDasharray="3 4" />
        <text
          x="22"
          y="390"
          fontSize="7"
          fontFamily="var(--font-ibm-plex-mono), monospace"
          fill="#8C8780"
          transform="rotate(-90 22 390)"
          textAnchor="middle"
          letterSpacing="1.2"
        >
          ELEVATION · PLATE I
        </text>
        <line x1="932" y1="174" x2="958" y2="174" />
        <line x1="932" y1="600" x2="958" y2="600" />
        <line x1="950" y1="174" x2="950" y2="600" strokeDasharray="3 4" />
        <text
          x="958"
          y="390"
          fontSize="7"
          fontFamily="var(--font-ibm-plex-mono), monospace"
          fill="#8C8780"
          transform="rotate(90 958 390)"
          textAnchor="middle"
          letterSpacing="1.2"
        >
          SCALE 1 : 1 · MMXXVI
        </text>
      </g>

      {/* Top Cornice & Stepped Pediment */}
      <g id="TopCornice">
        {/* Central pediment arch */}
        <path
          d="M 330 88 Q 490 8 650 88 Z"
          fill="url(#cabCorniceGrad)"
          stroke="#242424"
          strokeWidth="1.5"
        />
        <path
          d="M 358 84 Q 490 24 622 84"
          fill="none"
          stroke="#B58B4C"
          strokeWidth="1"
        />
        {/* Crown horizontal mouldings */}
        <rect x="64" y="88" width="852" height="16" fill="#FFFFFF" stroke="#242424" strokeWidth="1.5" />
        <rect x="74" y="104" width="832" height="10" fill="#E7E5E1" stroke="#242424" strokeWidth="1.1" />
        <rect x="82" y="114" width="816" height="32" fill="#F4EFE5" stroke="#242424" strokeWidth="1.3" />
      </g>

      {/* Engraved Header Plaque */}
      <g id="EngravedHeader">
        <rect x="278" y="119" width="424" height="22" fill="#FFFFFF" stroke="#242424" strokeWidth="0.9" />
        <text
          x="490"
          y="133.5"
          textAnchor="middle"
          fontSize="10"
          letterSpacing="2.2"
          fontFamily="var(--font-eb-garamond), Georgia, serif"
          fill="#242424"
          fontWeight="600"
        >
          CABINET OF CURIOSITIES · SIX APPARATUS
        </text>
      </g>

      {/* Main Cabinet Frame */}
      <g id="CabinetFrame">
        <rect
          x="82"
          y="146"
          width="816"
          height="482"
          fill="url(#cabBodyGrad)"
          stroke="#242424"
          strokeWidth="1.6"
        />
        {/* Lower plinth base */}
        <rect x="66" y="628" width="848" height="20" fill="#E7E5E1" stroke="#242424" strokeWidth="1.5" />
        <rect x="76" y="633" width="828" height="10" fill="none" stroke="#8C8780" strokeWidth="0.7" />
        {/* Turned bun feet */}
        <rect x="108" y="648" width="44" height="14" rx="4" fill="#38342F" stroke="#242424" strokeWidth="1" />
        <rect x="828" y="648" width="44" height="14" rx="4" fill="#38342F" stroke="#242424" strokeWidth="1" />
        <rect x="468" y="648" width="44" height="14" rx="4" fill="#38342F" stroke="#242424" strokeWidth="1" />
      </g>

      {/* Ornamental Details (Pilasters, Mouldings, Corner Rosettes) */}
      <g id="OrnamentalDetails">
        {/* Left & Right fluted pilasters */}
        <rect x="86" y="146" width="16" height="482" fill="#F4EFE5" stroke="#242424" strokeWidth="0.9" />
        <line x1="92" y1="154" x2="92" y2="620" stroke="#8C8780" strokeWidth="0.6" />
        <line x1="96" y1="154" x2="96" y2="620" stroke="#8C8780" strokeWidth="0.6" />

        <rect x="878" y="146" width="16" height="482" fill="#F4EFE5" stroke="#242424" strokeWidth="0.9" />
        <line x1="884" y1="154" x2="884" y2="620" stroke="#8C8780" strokeWidth="0.6" />
        <line x1="888" y1="154" x2="888" y2="620" stroke="#8C8780" strokeWidth="0.6" />

        {/* Vertical divider stiles between compartments */}
        <rect x="352" y="146" width="12" height="482" fill="#E7E5E1" stroke="#242424" strokeWidth="0.8" />
        <rect x="614" y="146" width="12" height="482" fill="#E7E5E1" stroke="#242424" strokeWidth="0.8" />

        {/* Mid-shelf carved horizontal rail */}
        <rect x="82" y="380" width="816" height="14" fill="#E7E5E1" stroke="#242424" strokeWidth="1.2" />
        <line x1="82" y1="387" x2="898" y2="387" stroke="#B58B4C" strokeWidth="1" />

        {/* Decorative diamond escutcheons along mid-rail */}
        {[227, 490, 751].map((cx) => (
          <polygon
            key={cx}
            points={`${cx},382 ${cx + 5},387 ${cx},392 ${cx - 5},387`}
            fill="#FF5E1F"
            stroke="#242424"
            strokeWidth="0.8"
          />
        ))}
      </g>

      {/* Mechanical Elements (Rotating Pediment Astrolabe + Hidden Secret Keyhole) */}
      <g id="MechanicalElements">
        {/* Rotating brass astrolabe compass in the pediment */}
        <g transform="translate(490, 56)">
          <circle r="21" fill="#FFFFFF" stroke="#242424" strokeWidth="1.3" />
          <circle r="17" fill="none" stroke="#B58B4C" strokeWidth="1" strokeDasharray="3 2.5" className="cab-spin-slow" />
          <circle r="11" fill="none" stroke="#242424" strokeWidth="0.7" />
          <polygon points="0,-16 3,0 0,16 -3,0" fill="#FF5E1F" opacity="0.9" className="cab-spin-slow" />
          <circle r="2.8" fill="#242424" />
        </g>

        {/* Tiny discoverable secret keyhole in the plinth */}
        <g
          transform="translate(490, 638)"
          role="button"
          tabIndex={0}
          aria-label="Inspect hidden keyhole in cabinet plinth"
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
            x="-12"
            y="-6"
            width="24"
            height="12"
            rx="2"
            fill={secretFound ? "#FF5E1F" : "#B58B4C"}
            stroke="#242424"
            strokeWidth="0.9"
          />
          <circle cx="0" cy="-1.2" r="2.2" fill="#242424" />
          <polygon points="-1.2,-1 1.2,-1 2,3.5 -2,3.5" fill="#242424" />
        </g>
      </g>

      {/* Upper Compartments (Exhibits I, II, III) */}
      <g id="UpperCompartments">
        {UPPER_POSITIONS.map((p) => renderCompartment(p.slug, p.x, p.y))}
      </g>

      {/* Lower Compartments (Exhibits IV, V, VI) */}
      <g id="LowerCompartments">
        {LOWER_POSITIONS.map((p) => renderCompartment(p.slug, p.x, p.y))}
      </g>

      {/* Interaction Layer hint marker */}
      <g id="InteractionLayer" pointerEvents="none">
        <text
          x="490"
          y="679"
          textAnchor="middle"
          fontSize="7.5"
          fontFamily="var(--font-ibm-plex-mono), monospace"
          fill="#8C8780"
          letterSpacing="0.9"
        >
          {openSlug
            ? "EXHIBIT OPEN · SELECT ANOTHER DRAWER OR PRESS ESCAPE TO RETURN"
            : "CLICK OR TAB + ENTER ANY DRAWER TO OPEN · LOOK CLOSELY AT THE PLINTH"}
        </text>
      </g>
    </svg>
  );
}
