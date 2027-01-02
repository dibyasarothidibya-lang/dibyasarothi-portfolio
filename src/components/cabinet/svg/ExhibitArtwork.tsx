"use client";

/**
 * Six bespoke miniature Victorian scientific-engraving scenes.
 * Pure vector SVG markup (zero raster/base64/AI images).
 * Local viewBox coordinate space: 0 0 220 136
 */

export function ExhibitArtwork({
  slug,
  active,
}: {
  slug: string;
  active: boolean;
}) {
  switch (slug) {
    case "mediguard-ai":
      return <MediGuardScene active={active} />;
    case "admind":
      return <AdMindScene active={active} />;
    case "voiceops":
      return <VoiceOPSScene active={active} />;
    case "data-harbour":
      return <DataHarbourScene active={active} />;
    case "clientforge":
      return <ClientForgeScene active={active} />;
    case "omnios":
      return <OmniOSScene active={active} />;
    default:
      return null;
  }
}

/* I. MediGuard AI — The Verification Laboratory */
function MediGuardScene({ active }: { active: boolean }) {
  return (
    <g>
      {/* Background engraving ticks */}
      <g stroke="#8C8780" strokeWidth="0.5" opacity="0.35">
        <line x1="16" y1="24" x2="204" y2="24" strokeDasharray="2 4" />
        <line x1="16" y1="108" x2="204" y2="108" />
        <line x1="110" y1="14" x2="110" y2="118" strokeDasharray="2 4" />
      </g>

      {/* Workbench shelf */}
      <rect x="20" y="106" width="180" height="8" fill="#E7E5E1" stroke="#242424" strokeWidth="1" />
      <rect x="24" y="114" width="172" height="4" fill="#38342F" opacity="0.14" />

      {/* Precision balance scale (right) */}
      <g stroke="#242424" strokeWidth="1" fill="none">
        <line x1="166" y1="106" x2="166" y2="48" stroke="#9A7843" strokeWidth="1.8" />
        <rect x="156" y="101" width="20" height="5" fill="#B58B4C" stroke="#242424" strokeWidth="0.9" />
        <line x1="144" y1="54" x2="188" y2="54" stroke="#9A7843" strokeWidth="1.6" />
        <circle cx="166" cy="54" r="2.2" fill="#242424" />
        {/* Left pan */}
        <line x1="146" y1="54" x2="140" y2="76" strokeWidth="0.7" />
        <line x1="146" y1="54" x2="152" y2="76" strokeWidth="0.7" />
        <path d="M 137 76 Q 146 82 155 76" fill="#F4EFE5" stroke="#242424" strokeWidth="0.9" />
        {/* Right pan */}
        <line x1="186" y1="54" x2="180" y2="76" strokeWidth="0.7" />
        <line x1="186" y1="54" x2="192" y2="76" strokeWidth="0.7" />
        <path d="M 177 76 Q 186 82 195 76" fill="#F4EFE5" stroke="#242424" strokeWidth="0.9" />
      </g>

      {/* Stacked registry ledger (left) */}
      <g>
        <rect x="26" y="88" width="38" height="18" fill="#FFFFFF" stroke="#242424" strokeWidth="1" />
        <line x1="31" y1="93" x2="58" y2="93" stroke="#8C8780" strokeWidth="0.7" />
        <line x1="31" y1="97" x2="55" y2="97" stroke="#8C8780" strokeWidth="0.7" />
        <line x1="31" y1="101" x2="50" y2="101" stroke="#FF5E1F" strokeWidth="0.9" />
        {/* Wax verification seal */}
        <circle cx="52" cy="83" r="5" fill="#FF5E1F" stroke="#242424" strokeWidth="0.8" />
        <path d="M 50 83 L 51.5 84.5 L 54.5 81.5" stroke="#FFFFFF" strokeWidth="1.1" fill="none" />
      </g>

      {/* Central glass bell jar housing medicine vial */}
      <g>
        <rect x="74" y="99" width="58" height="7" fill="#38342F" stroke="#242424" strokeWidth="0.9" />
        <path
          d="M 80 99 V 60 A 23 23 0 0 1 126 60 V 99 Z"
          fill="#FFFFFF"
          fillOpacity="0.88"
          stroke="#242424"
          strokeWidth="1.1"
        />
        {/* Specular engraving line */}
        <path d="M 86 64 A 17 17 0 0 1 97 44" fill="none" stroke="#8C8780" strokeWidth="0.7" opacity="0.55" />
        <circle cx="103" cy="34" r="3" fill={active ? "#FF5E1F" : "#B58B4C"} stroke="#242424" strokeWidth="0.8" />
        {/* Medicine bottle inside */}
        <rect x="93" y="68" width="20" height="29" rx="2" fill="#F4EFE5" stroke="#242424" strokeWidth="1" />
        <rect x="97" y="63" width="12" height="5" fill="#B58B4C" stroke="#242424" strokeWidth="0.8" />
        <rect x="93" y="77" width="20" height="10" fill={active ? "#FF5E1F" : "#242424"} opacity="0.88" />
        <line x1="97" y1="82" x2="109" y2="82" stroke="#FFFFFF" strokeWidth="1.1" />
        {/* Tiny apothecary vial beside it */}
        <rect x="116" y="79" width="7" height="18" rx="1" fill="#EDF6F1" stroke="#242424" strokeWidth="0.8" />
        <rect x="117" y="76" width="5" height="3" fill="#B58B4C" stroke="#242424" strokeWidth="0.6" />
      </g>

      {/* Moving brass optical magnifier */}
      <g className={active ? "cab-active-lens" : ""}>
        <line x1="68" y1="68" x2="84" y2="62" stroke="#242424" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="68" y1="68" x2="84" y2="62" stroke="#B58B4C" strokeWidth="1" strokeLinecap="round" />
        <circle cx="94" cy="58" r="11" fill="#FFF1E9" fillOpacity="0.45" stroke="#242424" strokeWidth="1.6" />
        <circle cx="94" cy="58" r="8.5" fill="none" stroke={active ? "#FF5E1F" : "#B58B4C"} strokeWidth="0.9" />
        <path d="M 89 54 A 6 6 0 0 1 94 51" fill="none" stroke="#FFFFFF" strokeWidth="1.4" />
      </g>

      {/* Verification confirmation pip */}
      <circle cx="192" cy="30" r="4" fill={active ? "#287A58" : "#E7E5E1"} stroke="#242424" strokeWidth="0.8" />
      <text x="183" y="33" textAnchor="end" fontSize="6.5" fontFamily="var(--font-ibm-plex-mono), monospace" fill="#8C8780">
        {active ? "OK" : "GATE"}
      </text>
    </g>
  );
}

/* II. AdMind — The Automation Works */
function AdMindScene({ active }: { active: boolean }) {
  return (
    <g>
      <g stroke="#8C8780" strokeWidth="0.5" opacity="0.35">
        <line x1="18" y1="22" x2="202" y2="22" strokeDasharray="3 3" />
        <line x1="18" y1="106" x2="202" y2="106" />
      </g>

      {/* Cast-iron rail bed */}
      <rect x="18" y="102" width="184" height="8" fill="#38342F" stroke="#242424" strokeWidth="0.9" />
      <rect x="18" y="102" width="184" height="2" fill="#B58B4C" opacity="0.7" />

      {/* Left interlocked precision gear pair */}
      <g transform="translate(56, 70)">
        <g className={active ? "cab-spin-slow" : ""}>
          <circle r="19" fill="#F4EFE5" stroke="#242424" strokeWidth="1.2" />
          <circle r="15" fill="none" stroke="#B58B4C" strokeWidth="1.2" strokeDasharray="4 3" />
          <circle r="5" fill="#38342F" />
          {[0, 45, 90, 135].map((a) => (
            <line
              key={a}
              x1="0"
              y1="-19"
              x2="0"
              y2="19"
              stroke="#242424"
              strokeWidth="0.8"
              transform={`rotate(${a})`}
            />
          ))}
        </g>
      </g>
      <g transform="translate(82, 54)">
        <g className={active ? "cab-spin-fast" : ""} style={{ animationDirection: "reverse" }}>
          <circle r="11" fill="#FFFFFF" stroke="#242424" strokeWidth="1.1" />
          <circle r="8" fill="none" stroke="#FF5E1F" strokeWidth="1" strokeDasharray="3 2" />
          <circle r="3" fill="#242424" />
        </g>
      </g>

      {/* Five-crate conveyor chute */}
      <polygon points="94,54 166,78 166,90 94,66" fill="#FFFFFF" stroke="#242424" strokeWidth="1" />
      <line x1="100" y1="68" x2="100" y2="102" stroke="#242424" strokeWidth="1.2" />
      <line x1="158" y1="88" x2="158" y2="102" stroke="#242424" strokeWidth="1.2" />

      {/* Moving task token sliding down the chute */}
      <g className={active ? "cab-active-token" : ""}>
        <rect x="98" y="47" width="12" height="9" rx="1" fill={active ? "#FF5E1F" : "#B58B4C"} stroke="#242424" strokeWidth="0.8" />
        <line x1="100" y1="51.5" x2="108" y2="51.5" stroke="#FFFFFF" strokeWidth="0.9" />
      </g>

      {/* Pressure / readiness gauge */}
      <g transform="translate(184, 70)">
        <line x1="0" y1="16" x2="0" y2="32" stroke="#242424" strokeWidth="1.8" />
        <circle r="15" fill="#FFFFFF" stroke="#242424" strokeWidth="1.2" />
        <circle r="12" fill="none" stroke="#8C8780" strokeWidth="0.7" strokeDasharray="2 2.5" />
        <line
          x1="0"
          y1="0"
          x2={active ? "7" : "-6"}
          y2={active ? "-7" : "-5"}
          stroke="#FF5E1F"
          strokeWidth="1.5"
          style={{ transition: "all 400ms ease" }}
        />
        <circle r="2" fill="#242424" />
      </g>

      {/* Dual crate indicator bars */}
      <g>
        {[0, 1, 2, 3, 4].map((i) => (
          <rect
            key={i}
            x={26 + i * 10}
            y="24"
            width="6"
            height="12"
            fill={active && i === 3 ? "#FF5E1F" : "#E7E5E1"}
            stroke="#242424"
            strokeWidth="0.7"
          />
        ))}
      </g>
      <text x="82" y="33" fontSize="6.5" fontFamily="var(--font-ibm-plex-mono), monospace" fill="#8C8780">
        5 CRATES
      </text>
    </g>
  );
}

/* III. VoiceOPS — The Department of Signals */
function VoiceOPSScene({ active }: { active: boolean }) {
  return (
    <g>
      {/* Plinth base */}
      <rect x="26" y="102" width="168" height="10" fill="#F4EFE5" stroke="#242424" strokeWidth="1.1" />
      <rect x="34" y="96" width="152" height="6" fill="#38342F" stroke="#242424" strokeWidth="0.8" />

      {/* Central lattice signal tower */}
      <g stroke="#242424" strokeWidth="1" fill="none">
        <line x1="94" y1="96" x2="106" y2="26" strokeWidth="1.4" />
        <line x1="126" y1="96" x2="114" y2="26" strokeWidth="1.4" />
        {/* Cross bracing */}
        <path d="M 96 86 L 122 72 M 124 86 L 98 72" strokeWidth="0.7" />
        <path d="M 99 68 L 119 54 M 121 68 L 101 54" strokeWidth="0.7" />
        <path d="M 102 50 L 116 38 M 118 50 L 104 38" strokeWidth="0.7" />
        <line x1="95" y1="78" x2="125" y2="78" strokeWidth="0.8" />
        <line x1="99" y1="60" x2="121" y2="60" strokeWidth="0.8" />
        <line x1="102" y1="42" x2="118" y2="42" strokeWidth="0.8" />
        {/* Antenna spire */}
        <line x1="110" y1="26" x2="110" y2="14" strokeWidth="1.2" />
        <circle cx="110" cy="13" r="3" fill={active ? "#FF5E1F" : "#B58B4C"} stroke="#242424" strokeWidth="0.8" />
      </g>

      {/* Radiating acoustic signal waves */}
      <g stroke={active ? "#FF5E1F" : "#287A58"} fill="none" strokeWidth="1">
        <path
          d="M 94 13 A 18 18 0 0 0 94 31"
          className={active ? "cab-active-wave" : ""}
        />
        <path
          d="M 126 13 A 18 18 0 0 1 126 31"
          className={active ? "cab-active-wave" : ""}
        />
        <path
          d="M 84 8 A 28 28 0 0 0 84 36"
          opacity="0.55"
          className={active ? "cab-active-wave" : ""}
          style={{ animationDelay: "0.4s" }}
        />
        <path
          d="M 136 8 A 28 28 0 0 1 136 36"
          opacity="0.55"
          className={active ? "cab-active-wave" : ""}
          style={{ animationDelay: "0.4s" }}
        />
      </g>

      {/* Parabolic brass horn */}
      <g transform="translate(120, 56)">
        <polygon points="0,4 36,-14 36,22" fill="#F4EFE5" stroke="#242424" strokeWidth="1.1" />
        <ellipse cx="36" cy="4" rx="5" ry="18" fill="#FFFFFF" stroke="#242424" strokeWidth="1.1" />
        <line x1="46" y1="-6" x2="54" y2="-10" stroke="#FF5E1F" strokeWidth="0.9" opacity={active ? 1 : 0.4} />
        <line x1="48" y1="4" x2="58" y2="4" stroke="#FF5E1F" strokeWidth="0.9" opacity={active ? 1 : 0.4} />
        <line x1="46" y1="14" x2="54" y2="18" stroke="#FF5E1F" strokeWidth="0.9" opacity={active ? 1 : 0.4} />
      </g>

      {/* Relay posts & copper coils */}
      <g stroke="#242424" strokeWidth="0.9">
        <rect x="44" y="76" width="8" height="20" fill="#B58B4C" />
        <circle cx="48" cy="74" r="3" fill="#FFFFFF" />
        <rect x="168" y="76" width="8" height="20" fill="#B58B4C" />
        <circle cx="172" cy="74" r="3" fill="#FFFFFF" />
        <path
          d="M 52 78 Q 62 66 72 78 T 94 78"
          fill="none"
          stroke="#9A6B4A"
          strokeWidth="1.2"
        />
        <path
          d="M 126 78 Q 136 66 146 78 T 168 78"
          fill="none"
          stroke="#9A6B4A"
          strokeWidth="1.2"
        />
      </g>

      {/* RLS galvanometer */}
      <circle cx="110" cy="84" r="9" fill="#FFFFFF" stroke="#242424" strokeWidth="1" />
      <line x1="110" y1="84" x2={active ? "115" : "106"} y2="79" stroke="#287A58" strokeWidth="1.3" />
    </g>
  );
}

/* IV. Data Harbour — The Bureau of Data & Records */
function DataHarbourScene({ active }: { active: boolean }) {
  return (
    <g>
      {/* Archival shelves (right) */}
      <g>
        <rect x="148" y="22" width="52" height="86" fill="#F4EFE5" stroke="#242424" strokeWidth="1.1" />
        {[38, 56, 74, 92].map((y) => (
          <g key={y}>
            <line x1="148" y1={y} x2="200" y2={y} stroke="#242424" strokeWidth="0.9" />
            <rect x="154" y={y - 11} width="12" height="11" fill="#FFFFFF" stroke="#242424" strokeWidth="0.7" />
            <rect x="169" y={y - 9} width="12" height="9" fill="#E7E5E1" stroke="#242424" strokeWidth="0.7" />
            <rect x="184" y={y - 12} width="10" height="12" fill={y === 56 ? "#287A58" : "#FFFFFF"} opacity="0.8" stroke="#242424" strokeWidth="0.7" />
          </g>
        ))}
      </g>

      {/* Base dock rail */}
      <rect x="16" y="102" width="132" height="8" fill="#E7E5E1" stroke="#242424" strokeWidth="1" />

      {/* Incoming document crates (left) */}
      <g>
        <rect x="22" y="76" width="24" height="26" fill="#FFFFFF" stroke="#242424" strokeWidth="1" />
        <line x1="22" y1="76" x2="46" y2="102" stroke="#8C8780" strokeWidth="0.6" />
        <rect x="30" y="60" width="18" height="16" fill="#F4EFE5" stroke="#242424" strokeWidth="0.9" />
      </g>

      {/* Sorting & OCR extraction hopper */}
      <g>
        <polygon points="68,36 122,36 112,62 78,62" fill="#FFFFFF" stroke="#242424" strokeWidth="1.1" />
        <rect x="78" y="62" width="34" height="24" fill="#F4EFE5" stroke="#242424" strokeWidth="1" />
        {/* Sieve slats */}
        <line x1="84" y1="68" x2="106" y2="68" stroke="#287A58" strokeWidth="1.2" />
        <line x1="84" y1="74" x2="106" y2="74" stroke="#242424" strokeWidth="0.8" />
        <line x1="84" y1="80" x2="106" y2="80" stroke="#FF5E1F" strokeWidth="0.9" />
        {/* Output chute to shelves */}
        <line x1="112" y1="74" x2="148" y2="74" stroke="#242424" strokeWidth="1.4" />
        <line x1="112" y1="78" x2="148" y2="78" stroke="#242424" strokeWidth="0.8" />
      </g>

      {/* Animated falling document sheets */}
      <g className={active ? "cab-active-drop" : ""}>
        <rect x="86" y="18" width="11" height="14" fill="#FFFFFF" stroke="#242424" strokeWidth="0.8" />
        <line x1="88" y1="22" x2="95" y2="22" stroke="#287A58" strokeWidth="0.8" />
        <line x1="88" y1="26" x2="94" y2="26" stroke="#8C8780" strokeWidth="0.7" />
      </g>

      {/* Deduplicated output badge */}
      <rect x="118" y="90" width="24" height="12" fill={active ? "#EDF6F1" : "#FFFFFF"} stroke="#287A58" strokeWidth="0.9" />
      <text x="130" y="98.5" textAnchor="middle" fontSize="6" fontFamily="var(--font-ibm-plex-mono), monospace" fill="#287A58">
        CLEAN
      </text>
    </g>
  );
}

/* V. ClientForge — The Operations Foundry */
function ClientForgeScene({ active }: { active: boolean }) {
  return (
    <g>
      {/* Drafting desk */}
      <rect x="24" y="94" width="172" height="10" fill="#F4EFE5" stroke="#242424" strokeWidth="1.1" />
      <rect x="34" y="104" width="8" height="14" fill="#38342F" />
      <rect x="178" y="104" width="8" height="14" fill="#38342F" />

      {/* Precision equilibrium balance (Decimal arithmetic) */}
      <g>
        <line x1="110" y1="94" x2="110" y2="30" stroke="#9A7843" strokeWidth="2" />
        <polygon points="100,94 120,94 114,84 106,84" fill="#38342F" stroke="#242424" strokeWidth="0.8" />
        {/* Perfectly level beam = exact Decimal balance */}
        <line x1="66" y1="42" x2="154" y2="42" stroke="#B58B4C" strokeWidth="2" />
        <circle cx="110" cy="42" r="3.5" fill={active ? "#FF5E1F" : "#242424"} />
        {/* Left pan with ledger block */}
        <line x1="68" y1="42" x2="58" y2="68" stroke="#242424" strokeWidth="0.8" />
        <line x1="68" y1="42" x2="78" y2="68" stroke="#242424" strokeWidth="0.8" />
        <path d="M 54 68 Q 68 75 82 68" fill="#FFFFFF" stroke="#242424" strokeWidth="1" />
        <rect x="61" y="59" width="14" height="9" fill="#B58B4C" stroke="#242424" strokeWidth="0.8" />
        {/* Right pan matching exact weight */}
        <line x1="152" y1="42" x2="142" y2="68" stroke="#242424" strokeWidth="0.8" />
        <line x1="152" y1="42" x2="162" y2="68" stroke="#242424" strokeWidth="0.8" />
        <path d="M 138 68 Q 152 75 166 68" fill="#FFFFFF" stroke="#242424" strokeWidth="1" />
        <rect x="145" y="59" width="14" height="9" fill="#287A58" opacity="0.85" stroke="#242424" strokeWidth="0.8" />
      </g>

      {/* Bound ledger books (left side of desk) */}
      <g>
        <rect x="28" y="76" width="10" height="18" fill="#38342F" stroke="#242424" strokeWidth="0.8" />
        <rect x="38" y="72" width="11" height="22" fill="#FFFFFF" stroke="#242424" strokeWidth="0.8" />
        <line x1="40" y1="78" x2="47" y2="78" stroke="#FF5E1F" strokeWidth="0.8" />
      </g>

      {/* Row lock brass padlock indicator (right) */}
      <g transform="translate(174, 72)">
        <rect x="0" y="8" width="16" height="14" rx="1.5" fill={active ? "#FFF1E9" : "#FFFFFF"} stroke="#242424" strokeWidth="1" />
        <path d="M 4 8 V 4 A 4 4 0 0 1 12 4 V 8" fill="none" stroke={active ? "#FF5E1F" : "#38342F"} strokeWidth="1.3" />
        <circle cx="8" cy="15" r="2" fill="#242424" />
      </g>

      <text x="110" y="22" textAnchor="middle" fontSize="6.5" fontFamily="var(--font-ibm-plex-mono), monospace" fill="#8C8780">
        {active ? "0.10 + 0.20 = 0.30" : "EXACT DECIMAL"}
      </text>
    </g>
  );
}

/* VI. OmniOS — The Commercial Exchange */
function OmniOSScene({ active }: { active: boolean }) {
  return (
    <g>
      {/* Pneumatic incoming tubes converging from top */}
      <g fill="none" stroke="#242424" strokeWidth="1.1">
        <path d="M 52 10 V 38 Q 52 54 78 58" stroke="#B58B4C" strokeWidth="5" opacity="0.35" />
        <path d="M 52 10 V 38 Q 52 54 78 58" />
        <path d="M 110 10 V 58" stroke="#B58B4C" strokeWidth="5" opacity="0.35" />
        <path d="M 110 10 V 58" />
        <path d="M 168 10 V 38 Q 168 54 142 58" stroke="#B58B4C" strokeWidth="5" opacity="0.35" />
        <path d="M 168 10 V 38 Q 168 54 142 58" />
      </g>

      {/* Moving pneumatic capsule */}
      <circle
        cx="110"
        cy="28"
        r="3.5"
        fill="#FF5E1F"
        className={active ? "cab-active-drop" : ""}
      />

      {/* Central sorting table */}
      <rect x="26" y="76" width="168" height="8" fill="#FFFFFF" stroke="#242424" strokeWidth="1.1" />
      <rect x="34" y="84" width="152" height="24" fill="#F4EFE5" stroke="#242424" strokeWidth="1" />
      {/* Pigeonhole cubbies */}
      {[56, 86, 116, 146].map((x) => (
        <line key={x} x1={x} y1="84" x2={x} y2="108" stroke="#242424" strokeWidth="0.8" />
      ))}
      <line x1="34" y1="96" x2="186" y2="96" stroke="#242424" strokeWidth="0.8" />

      {/* Sealed dispatch parcels on counter */}
      <g>
        <rect x="52" y="58" width="24" height="18" fill="#F4EFE5" stroke="#242424" strokeWidth="1" />
        <line x1="64" y1="58" x2="64" y2="76" stroke="#8C8780" strokeWidth="0.8" />
        <circle cx="64" cy="67" r="3" fill="#FF5E1F" />

        <rect x="96" y="54" width="28" height="22" fill="#FFFFFF" stroke="#242424" strokeWidth="1.1" />
        <line x1="110" y1="54" x2="110" y2="76" stroke="#8C8780" strokeWidth="0.8" />
        <line x1="96" y1="65" x2="124" y2="65" stroke="#8C8780" strokeWidth="0.8" />
        <circle cx="110" cy="65" r="3.2" fill={active ? "#FF5E1F" : "#B58B4C"} />

        <rect x="142" y="60" width="24" height="16" fill="#F4EFE5" stroke="#242424" strokeWidth="1" />
        <circle cx="154" cy="68" r="2.8" fill="#287A58" />
      </g>
    </g>
  );
}
