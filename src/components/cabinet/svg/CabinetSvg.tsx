"use client";

import { useState } from "react";
import { CABINET_EXHIBITS } from "@/data/cabinetData";
import { ExhibitArtwork } from "@/components/cabinet/svg/ExhibitArtwork";

interface CabinetSvgProps {
  openSlug: string | null;
  hoveredSlug: string | null;
  secretFound: boolean;
  lensActive: boolean;
  blueprintOpen: boolean;
  onSelect: (slug: string) => void;
  onHover: (slug: string | null) => void;
  onToggleSecret: () => void;
  onToggleLens: () => void;
  onToggleBlueprint: () => void;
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
  lensActive,
  blueprintOpen,
  onSelect,
  onHover,
  onToggleSecret,
  onToggleLens,
  onToggleBlueprint,
}: CabinetSvgProps) {
  const [compassAngle, setCompassAngle] = useState(24);

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const svgX = ((e.clientX - rect.left) / rect.width) * 1160;
    const svgY = ((e.clientY - rect.top) / rect.height) * 764;
    const rad = Math.atan2(svgY - 560, svgX - 78);
    const deg = (rad * 180) / Math.PI + 90;
    setCompassAngle(deg);
  };

  const renderCompartment = (slug: string, x: number, y: number, idx: number) => {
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
            stroke={isOpen || isHovered ? "#FF5E1F" : "#B58B4C"}
            strokeWidth="0.75"
            opacity="0.92"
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

          {/* Subtle animated glass shimmer reflection (clipped to window) */}
          <g clipPath="url(#vitrineClip)" pointerEvents="none">
            <rect
              x="0"
              y="0"
              width="34"
              height="150"
              fill="#FFFFFF"
              transform="skewX(-22)"
              className="cab-glass-sheen"
              style={{ animationDelay: `${idx * 1.9}s` }}
            />
          </g>

          {/* Static corner glass highlight */}
          <path
            d="M 18 14 L 46 14 L 18 42 Z"
            fill="#FFFFFF"
            opacity="0.52"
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
            {`DRAWER 0${idx + 1} · ${exhibit.numeral}`}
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

        {/* Active dashed inspection frame */}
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
            opacity="0.85"
            pointerEvents="none"
          />
        )}
      </g>
    );
  };

  return (
    <svg
      id="CuriosityCabinet"
      viewBox="0 0 1160 764"
      className="h-auto w-full select-none"
      role="group"
      aria-label="Interactive Victorian Curiosity Cabinet exhibition housing six software engineering exhibits and workshop instruments"
      onPointerMove={handlePointerMove}
    >
      <defs>
        <pattern id="cabPaperGrain" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="0.55" fill="#38342F" fillOpacity="0.06" />
          <path d="M 0 18 L 18 0" stroke="#38342F" strokeWidth="0.22" strokeOpacity="0.045" />
        </pattern>
        <linearGradient id="cabBodyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#F4EFE5" />
        </linearGradient>
        <linearGradient id="cabCorniceGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F7F6F3" />
          <stop offset="100%" stopColor="#E7E5E1" />
        </linearGradient>
        <clipPath id="vitrineClip">
          <rect x="9" y="9" width="220" height="132" />
        </clipPath>
      </defs>

      {/* Exhibition Paper Backdrop */}
      <rect width="1160" height="764" fill="#F7F6F3" />
      <rect width="1160" height="764" fill="url(#cabPaperGrain)" />

      {/* Faint radial scientific engraving arcs behind cabinet */}
      <g stroke="#8C8780" fill="none" strokeWidth="0.5" opacity="0.22" pointerEvents="none">
        <circle cx="580" cy="390" r="340" strokeDasharray="3 7" />
        <circle cx="580" cy="390" r="415" />
      </g>

      {/* Ornamental Outer Architectural Exhibition Frame */}
      <g id="ExhibitionFrame" pointerEvents="none">
        <rect x="14" y="14" width="1132" height="736" fill="none" stroke="#38342F" strokeWidth="1.2" />
        <rect x="20" y="20" width="1120" height="724" fill="none" stroke="#B58B4C" strokeWidth="0.7" opacity="0.75" />
        {/* Delicate corner bracket flourishes */}
        {[
          "M 20 44 V 20 H 44 M 26 26 L 36 36",
          "M 1116 20 H 1140 V 44 M 1134 26 L 1124 36",
          "M 20 720 V 744 H 44 M 26 738 L 36 728",
          "M 1116 744 H 1140 V 720 M 1134 738 L 1124 728",
        ].map((d, i) => (
          <path key={i} d={d} fill="none" stroke="#38342F" strokeWidth="1.1" />
        ))}
      </g>

      {/* Formal Museum Title Plaque (above cabinet) */}
      <g id="MuseumTitlePlaque">
        <rect x="372" y="29" width="416" height="44" fill="#FFFFFF" stroke="#38342F" strokeWidth="1" />
        <rect x="376" y="33" width="408" height="36" fill="none" stroke="#B58B4C" strokeWidth="0.6" />
        <text
          x="580"
          y="48"
          textAnchor="middle"
          fontSize="13.5"
          fontWeight="600"
          letterSpacing="2.6"
          fontFamily="var(--font-eb-garamond), Georgia, serif"
          fill="#242424"
        >
          THE CURIOSITY CABINET
        </text>
        <text
          x="580"
          y="63"
          textAnchor="middle"
          fontSize="7"
          letterSpacing="1.3"
          fontFamily="var(--font-ibm-plex-mono), monospace"
          fill="#8C8780"
        >
          PLATE I · A COLLECTION OF ENGINEERING APPARATUS · EST. MMXXVII
        </text>
      </g>

      {/* LEFT MARGIN — Scientific Annotations + Two Interactive Instruments */}
      <g id="LeftWorkshopMargin">
        {/* Leader line annotations */}
        <g stroke="#8C8780" strokeWidth="0.6" fill="none" opacity="0.65" pointerEvents="none">
          <path d="M 140 312 H 198" strokeDasharray="2 3" />
          <circle cx="198" cy="312" r="2" fill="#FF5E1F" stroke="none" />
          <path d="M 140 520 H 198" strokeDasharray="2 3" />
          <circle cx="198" cy="520" r="2" fill="#287A58" stroke="none" />
        </g>
        <text x="134" y="309" textAnchor="end" fontSize="6.8" fontFamily="var(--font-ibm-plex-mono), monospace" fill="#505050">
          EXHIBIT I
        </text>
        <text x="134" y="319" textAnchor="end" fontSize="6.2" fontFamily="var(--font-ibm-plex-mono), monospace" fill="#8C8780">
          VERIFICATION
        </text>
        <text x="134" y="517" textAnchor="end" fontSize="6.8" fontFamily="var(--font-ibm-plex-mono), monospace" fill="#505050">
          EXHIBIT IV
        </text>
        <text x="134" y="527" textAnchor="end" fontSize="6.2" fontFamily="var(--font-ibm-plex-mono), monospace" fill="#8C8780">
          DATA &amp; RECORDS
        </text>

        {/* Interactive Instrument 1: Hanging Magnifying Glass */}
        <g
          transform="translate(78, 198)"
          role="button"
          tabIndex={0}
          aria-label="Inspect hanging magnifying glass"
          onClick={onToggleLens}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onToggleLens();
            }
          }}
          style={{ cursor: "pointer", outline: "none" }}
        >
          <line x1="0" y1="-58" x2="0" y2="-28" stroke="#38342F" strokeWidth="0.9" strokeDasharray="2 2" />
          <circle cx="0" cy="-26" r="2.5" fill="#B58B4C" stroke="#242424" strokeWidth="0.7" />
          <circle
            cx="0"
            cy="0"
            r="26"
            fill={lensActive ? "#FFF1E9" : "#FFFFFF"}
            fillOpacity={lensActive ? 0.92 : 0.72}
            stroke={lensActive ? "#FF5E1F" : "#38342F"}
            strokeWidth="2.2"
          />
          <circle cx="0" cy="0" r="21" fill="none" stroke="#B58B4C" strokeWidth="0.9" />
          <path d="M -11 -10 A 15 15 0 0 1 6 -14" fill="none" stroke="#FFFFFF" strokeWidth="2" />
          <line x1="0" y1="26" x2="0" y2="54" stroke="#38342F" strokeWidth="5" strokeLinecap="round" />
          <line x1="0" y1="26" x2="0" y2="54" stroke="#B58B4C" strokeWidth="1.6" strokeLinecap="round" />
          <text x="0" y="70" textAnchor="middle" fontSize="6.5" fontFamily="var(--font-ibm-plex-mono), monospace" fill={lensActive ? "#FF5E1F" : "#8C8780"}>
            {lensActive ? "LENS ACTIVE" : "MAGNIFIER"}
          </text>
        </g>

        {/* Interactive Instrument 2: Pointer-Tracking Scientific Compass */}
        <g transform="translate(78, 594)">
          <circle r="30" fill="#FFFFFF" stroke="#38342F" strokeWidth="1.4" />
          <circle r="25" fill="none" stroke="#B58B4C" strokeWidth="0.9" strokeDasharray="2 3" />
          <text x="0" y="-17" textAnchor="middle" fontSize="6" fontFamily="var(--font-ibm-plex-mono), monospace" fill="#38342F">N</text>
          <text x="0" y="21" textAnchor="middle" fontSize="6" fontFamily="var(--font-ibm-plex-mono), monospace" fill="#8C8780">S</text>
          <text x="19" y="2" textAnchor="middle" fontSize="6" fontFamily="var(--font-ibm-plex-mono), monospace" fill="#8C8780">E</text>
          <text x="-19" y="2" textAnchor="middle" fontSize="6" fontFamily="var(--font-ibm-plex-mono), monospace" fill="#8C8780">W</text>
          <g style={{ transform: `rotate(${compassAngle}deg)`, transition: "transform 160ms ease-out" }}>
            <polygon points="0,-19 3.2,0 0,3 -3.2,0" fill="#FF5E1F" stroke="#242424" strokeWidth="0.6" />
            <polygon points="0,19 3.2,0 0,-3 -3.2,0" fill="#38342F" stroke="#242424" strokeWidth="0.6" />
          </g>
          <circle r="2.5" fill="#B58B4C" stroke="#242424" strokeWidth="0.6" />
          <text x="0" y="45" textAnchor="middle" fontSize="6.5" fontFamily="var(--font-ibm-plex-mono), monospace" fill="#8C8780">
            COMPASS
          </text>
        </g>
      </g>

      {/* RIGHT MARGIN — Scientific Annotations + Interactive Rolled Blueprint */}
      <g id="RightWorkshopMargin">
        <g stroke="#8C8780" strokeWidth="0.6" fill="none" opacity="0.65" pointerEvents="none">
          <path d="M 962 312 H 1020" strokeDasharray="2 3" />
          <circle cx="962" cy="312" r="2" fill="#287A58" stroke="none" />
          <path d="M 962 520 H 1020" strokeDasharray="2 3" />
          <circle cx="962" cy="520" r="2" fill="#FF5E1F" stroke="none" />
        </g>
        <text x="1026" y="309" fontSize="6.8" fontFamily="var(--font-ibm-plex-mono), monospace" fill="#505050">
          EXHIBIT III
        </text>
        <text x="1026" y="319" fontSize="6.2" fontFamily="var(--font-ibm-plex-mono), monospace" fill="#8C8780">
          SIGNALS
        </text>
        <text x="1026" y="517" fontSize="6.8" fontFamily="var(--font-ibm-plex-mono), monospace" fill="#505050">
          EXHIBIT VI
        </text>
        <text x="1026" y="527" fontSize="6.2" fontFamily="var(--font-ibm-plex-mono), monospace" fill="#8C8780">
          COMMERCE
        </text>

        {/* Interactive Instrument 3: Rolled Engineering Blueprint */}
        <g
          transform="translate(1082, 412)"
          role="button"
          tabIndex={0}
          aria-label="Open architectural blueprint schematic"
          onClick={onToggleBlueprint}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onToggleBlueprint();
            }
          }}
          style={{ cursor: "pointer", outline: "none" }}
        >
          <rect
            x="-22"
            y="-64"
            width="44"
            height="128"
            rx="4"
            fill={blueprintOpen ? "#FFF1E9" : "#F4EFE5"}
            stroke={blueprintOpen ? "#FF5E1F" : "#38342F"}
            strokeWidth="1.5"
          />
          <ellipse cx="0" cy="-64" rx="22" ry="7" fill="#FFFFFF" stroke="#38342F" strokeWidth="1.2" />
          <ellipse cx="0" cy="-64" rx="9" ry="3" fill="#E7E5E1" stroke="#38342F" strokeWidth="0.8" />
          {/* Ribbon band tying the scroll */}
          <rect x="-24" y="-8" width="48" height="14" fill="#FF5E1F" stroke="#242424" strokeWidth="0.9" />
          <circle cx="0" cy="-1" r="4" fill="#B58B4C" stroke="#242424" strokeWidth="0.8" />
          <line x1="-12" y1="-42" x2="12" y2="-42" stroke="#8C8780" strokeWidth="0.7" />
          <line x1="-12" y1="-34" x2="8" y2="-34" stroke="#8C8780" strokeWidth="0.7" />
          <line x1="-12" y1="26" x2="12" y2="26" stroke="#8C8780" strokeWidth="0.7" />
          <line x1="-12" y1="34" x2="6" y2="34" stroke="#8C8780" strokeWidth="0.7" />
          <text x="0" y="82" textAnchor="middle" fontSize="6.5" fontFamily="var(--font-ibm-plex-mono), monospace" fill={blueprintOpen ? "#FF5E1F" : "#8C8780"}>
            {blueprintOpen ? "CLOSE PLAN" : "BLUEPRINT"}
          </text>
        </g>

        {/* Small engraved brass plumb/caliper ornament above blueprint */}
        <g transform="translate(1082, 200)" pointerEvents="none" opacity="0.85">
          <line x1="0" y1="-26" x2="-16" y2="22" stroke="#38342F" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="0" y1="-26" x2="16" y2="22" stroke="#38342F" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="0" cy="-26" r="4.5" fill="#B58B4C" stroke="#242424" strokeWidth="0.9" />
          <path d="M -11 6 A 18 18 0 0 0 11 6" fill="none" stroke="#B58B4C" strokeWidth="1" />
        </g>
      </g>

      {/* PRESERVED MAIN CABINET (Centered cleanly inside exhibition frame) */}
      <g transform="translate(90, 56)">
        {/* Ground shadow beneath turned feet */}
        <ellipse cx="490" cy="664" rx="408" ry="11" fill="#242424" opacity="0.09" />

        {/* Subtle idle brass pendulum swinging beneath cabinet center */}
        <g transform="translate(490, 646)" pointerEvents="none">
          <g className="cab-pendulum">
            <line x1="0" y1="0" x2="0" y2="20" stroke="#B58B4C" strokeWidth="1.2" />
            <circle cx="0" cy="21" r="4.2" fill="#B58B4C" stroke="#242424" strokeWidth="0.8" />
          </g>
        </g>

        {/* Architectural Elevation Marks */}
        <g id="AnnotationLayer" stroke="#8C8780" strokeWidth="0.6" opacity="0.45" pointerEvents="none">
          <text
            x="64"
            y="390"
            fontSize="6.5"
            fontFamily="var(--font-ibm-plex-mono), monospace"
            fill="#8C8780"
            transform="rotate(-90 64 390)"
            textAnchor="middle"
            letterSpacing="1.1"
          >
            ELEVATION · FRONT
          </text>
          <text
            x="916"
            y="390"
            fontSize="6.5"
            fontFamily="var(--font-ibm-plex-mono), monospace"
            fill="#8C8780"
            transform="rotate(90 916 390)"
            textAnchor="middle"
            letterSpacing="1.1"
          >
            SCALE 1 : 1 · MMXXVII
          </text>
        </g>

        {/* Top Cornice & Stepped Pediment */}
        <g id="TopCornice">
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
            fontSize="9.5"
            letterSpacing="2"
            fontFamily="var(--font-eb-garamond), Georgia, serif"
            fill="#242424"
            fontWeight="600"
          >
            SIX APPARATUS · VERIFIED ENGINEERING ARCHIVE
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
          <rect x="66" y="628" width="848" height="20" fill="#E7E5E1" stroke="#242424" strokeWidth="1.5" />
          <rect x="76" y="633" width="828" height="10" fill="none" stroke="#8C8780" strokeWidth="0.7" />
          <rect x="108" y="648" width="44" height="14" rx="4" fill="#38342F" stroke="#242424" strokeWidth="1" />
          <rect x="828" y="648" width="44" height="14" rx="4" fill="#38342F" stroke="#242424" strokeWidth="1" />
          <rect x="468" y="648" width="44" height="14" rx="4" fill="#38342F" stroke="#242424" strokeWidth="1" />
        </g>

        {/* Ornamental Details */}
        <g id="OrnamentalDetails">
          <rect x="86" y="146" width="16" height="482" fill="#F4EFE5" stroke="#242424" strokeWidth="0.9" />
          <line x1="92" y1="154" x2="92" y2="620" stroke="#8C8780" strokeWidth="0.6" />
          <line x1="96" y1="154" x2="96" y2="620" stroke="#8C8780" strokeWidth="0.6" />

          <rect x="878" y="146" width="16" height="482" fill="#F4EFE5" stroke="#242424" strokeWidth="0.9" />
          <line x1="884" y1="154" x2="884" y2="620" stroke="#8C8780" strokeWidth="0.6" />
          <line x1="888" y1="154" x2="888" y2="620" stroke="#8C8780" strokeWidth="0.6" />

          <rect x="352" y="146" width="12" height="482" fill="#E7E5E1" stroke="#242424" strokeWidth="0.8" />
          <rect x="614" y="146" width="12" height="482" fill="#E7E5E1" stroke="#242424" strokeWidth="0.8" />

          <rect x="82" y="380" width="816" height="14" fill="#E7E5E1" stroke="#242424" strokeWidth="1.2" />
          <line x1="82" y1="387" x2="898" y2="387" stroke="#B58B4C" strokeWidth="1" />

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

        {/* Mechanical Elements */}
        <g id="MechanicalElements">
          {/* Rotating brass astrolabe compass in pediment */}
          <g transform="translate(490, 56)">
            <circle r="21" fill="#FFFFFF" stroke="#242424" strokeWidth="1.3" />
            <circle r="17" fill="none" stroke="#B58B4C" strokeWidth="1" strokeDasharray="3 2.5" className="cab-spin-slow" />
            <circle r="11" fill="none" stroke="#242424" strokeWidth="0.7" />
            <polygon points="0,-16 3,0 0,16 -3,0" fill="#FF5E1F" opacity="0.9" className="cab-spin-slow" />
            <circle r="2.8" fill="#242424" />
          </g>

          {/* Secret Brass Keyhole in Plinth */}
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
          {UPPER_POSITIONS.map((p, i) => renderCompartment(p.slug, p.x, p.y, i))}
        </g>

        {/* Lower Compartments (Exhibits IV, V, VI) */}
        <g id="LowerCompartments">
          {LOWER_POSITIONS.map((p, i) => renderCompartment(p.slug, p.x, p.y, i + 3))}
        </g>
      </g>

      {/* Bottom Caption Hint */}
      <g id="InteractionLayer" pointerEvents="none">
        <text
          x="580"
          y="736"
          textAnchor="middle"
          fontSize="7.2"
          fontFamily="var(--font-ibm-plex-mono), monospace"
          fill="#8C8780"
          letterSpacing="1"
        >
          {openSlug
            ? "EXHIBIT OPEN · SELECT ANOTHER DRAWER OR PRESS ESCAPE TO RETURN"
            : "PULL ANY DRAWER · TRY THE MAGNIFIER, COMPASS, ROLLED BLUEPRINT & PLINTH KEYHOLE"}
        </text>
      </g>
    </svg>
  );
}
