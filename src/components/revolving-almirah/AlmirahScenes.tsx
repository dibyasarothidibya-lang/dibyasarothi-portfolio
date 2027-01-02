"use client";

import type { AlmirahSceneKey } from "@/data/grandAlmirahData";
import { ExhibitArtwork } from "@/components/cabinet/svg/ExhibitArtwork";

/**
 * 24 distinct animated pure-vector SVG scenes for the Grand Revolving Victorian Almirah.
 * Reuses the 6 flagship mechanical engravings + 18 newly crafted miniature scenes.
 * Local viewBox: 0 0 220 136
 */
export function AlmirahScene({
  scene,
  active,
}: {
  scene: AlmirahSceneKey;
  active: boolean;
}) {
  // Reuse the 6 rich flagship SVG scenes on Face I
  if (scene === "mediguard") return <ExhibitArtwork slug="mediguard-ai" active={active} />;
  if (scene === "admind") return <ExhibitArtwork slug="admind" active={active} />;
  if (scene === "voiceops") return <ExhibitArtwork slug="voiceops" active={active} />;
  if (scene === "data-harbour") return <ExhibitArtwork slug="data-harbour" active={active} />;
  if (scene === "clientforge") return <ExhibitArtwork slug="clientforge" active={active} />;
  if (scene === "omnios") return <ExhibitArtwork slug="omnios" active={active} />;

  switch (scene) {
    /* Face II — Shaka */
    case "primus":
      return (
        <g>
          <rect x="28" y="34" width="46" height="62" fill="#FFFFFF" stroke="#242424" strokeWidth="1" />
          <rect x="146" y="34" width="46" height="62" fill="#FFFFFF" stroke="#242424" strokeWidth="1" />
          <line x1="36" y1="50" x2="66" y2="50" stroke="#C49A4D" strokeWidth="1.5" />
          <line x1="154" y1="50" x2="184" y2="50" stroke="#287A58" strokeWidth="1.5" />
          <path d="M 74 58 H 146" stroke="#242424" strokeWidth="1" strokeDasharray="3 3" />
          <path d="M 74 74 H 146" stroke="#242424" strokeWidth="1" />
          <circle cx="110" cy="66" r="14" fill={active ? "#FFF1E9" : "#FAF6EE"} stroke={active ? "#FF5E1F" : "#C49A4D"} strokeWidth="1.6" />
          <path d="M 103 66 L 108 71 L 117 61" fill="none" stroke="#287A58" strokeWidth="1.8" className={active ? "cab-active-wave" : ""} />
          <circle cx="88" cy="58" r="3" fill="#FF5E1F" className={active ? "cab-active-token" : ""} />
          <text x="110" y="114" textAnchor="middle" fontSize="6.5" fontFamily="var(--font-ibm-plex-mono), monospace" fill="#8C8780">7-STATE SYNC</text>
        </g>
      );
    case "bhara-koto":
      return (
        <g>
          <path d="M 24 96 Q 76 32 126 70 T 196 36" fill="none" stroke="#287A58" strokeWidth="2" />
          <path d="M 24 106 Q 90 88 196 92" fill="none" stroke="#C49A4D" strokeWidth="1.3" strokeDasharray="4 3" />
          {[38, 76, 114, 152, 186].map((x, i) => (
            <circle key={x} cx={x} cy={[74, 48, 63, 56, 40][i]} r="4" fill={active && i === 2 ? "#FF5E1F" : "#FFFFFF"} stroke="#242424" strokeWidth="1" />
          ))}
          <g transform="translate(114, 34)">
            <circle r="10" fill={active ? "#FFF1E9" : "#FFFFFF"} stroke="#FF5E1F" strokeWidth="1.4" className={active ? "cab-active-wave" : ""} />
            <circle r="3" fill="#FF5E1F" />
          </g>
          <text x="110" y="118" textAnchor="middle" fontSize="6.5" fontFamily="var(--font-ibm-plex-mono), monospace" fill="#8C8780">METRO · CNG FARES</text>
        </g>
      );
    case "ashenfall":
      return (
        <g>
          <polygon points="110,20 132,48 122,48 126,96 94,96 98,48 88,48" fill="#FAF6EE" stroke="#242424" strokeWidth="1.2" />
          {/* Crown emblem */}
          <polygon points="94,30 100,18 110,27 120,18 126,30" fill={active ? "#FF5E1F" : "#C49A4D"} stroke="#242424" strokeWidth="0.9" />
          {/* Crossed sword */}
          <line x1="68" y1="92" x2="152" y2="38" stroke="#242424" strokeWidth="1.8" />
          <circle cx="110" cy="66" r="18" fill="none" stroke="#C49A4D" strokeWidth="0.9" strokeDasharray="3 3" className={active ? "cab-spin-slow" : ""} />
          <rect x="40" y="96" width="140" height="8" fill="#38342F" />
          <text x="110" y="119" textAnchor="middle" fontSize="6.5" fontFamily="var(--font-ibm-plex-mono), monospace" fill="#8C8780">C# · INDIE GAME</text>
        </g>
      );
    case "clean-blog":
      return (
        <g>
          <rect x="44" y="24" width="132" height="86" fill="#FFFFFF" stroke="#242424" strokeWidth="1.1" />
          <rect x="56" y="34" width="108" height="12" fill="#FAF6EE" stroke="#C49A4D" strokeWidth="0.9" />
          <rect x="56" y="54" width="48" height="44" fill="#F4EFE5" stroke="#242424" strokeWidth="0.8" />
          <line x1="112" y1="58" x2="162" y2="58" stroke="#242424" strokeWidth="1.4" />
          <line x1="112" y1="68" x2="158" y2="68" stroke="#8C8780" strokeWidth="1" />
          <line x1="112" y1="77" x2="160" y2="77" stroke="#8C8780" strokeWidth="1" />
          <line x1="112" y1="86" x2="148" y2="86" stroke={active ? "#FF5E1F" : "#C49A4D"} strokeWidth="1.2" />
        </g>
      );
    case "flask-jinja":
      return (
        <g>
          <rect x="34" y="32" width="60" height="72" fill="#FAF6EE" stroke="#242424" strokeWidth="1" />
          <rect x="126" y="32" width="60" height="72" fill="#FFFFFF" stroke="#242424" strokeWidth="1" />
          <text x="64" y="72" textAnchor="middle" fontSize="14" fontFamily="var(--font-ibm-plex-mono), monospace" fill="#C49A4D">{"{% %}"}</text>
          <path d="M 96 68 H 124" stroke="#FF5E1F" strokeWidth="1.6" />
          <circle cx="110" cy="68" r="3" fill="#FF5E1F" className={active ? "cab-active-wave" : ""} />
          <line x1="138" y1="50" x2="174" y2="50" stroke="#242424" strokeWidth="1.2" />
          <line x1="138" y1="62" x2="170" y2="62" stroke="#8C8780" strokeWidth="1" />
          <line x1="138" y1="74" x2="166" y2="74" stroke="#287A58" strokeWidth="1.2" />
        </g>
      );
    case "personal-card":
      return (
        <g>
          <rect x="46" y="30" width="128" height="74" rx="3" fill="#FFFFFF" stroke="#242424" strokeWidth="1.2" />
          <rect x="52" y="36" width="116" height="62" fill="none" stroke="#C49A4D" strokeWidth="0.9" />
          <circle cx="80" cy="67" r="14" fill="#FAF6EE" stroke="#242424" strokeWidth="1" />
          <line x1="104" y1="58" x2="154" y2="58" stroke="#242424" strokeWidth="1.6" />
          <line x1="104" y1="68" x2="144" y2="68" stroke="#FF5E1F" strokeWidth="1.1" />
          <line x1="104" y1="78" x2="136" y2="78" stroke="#8C8780" strokeWidth="0.9" />
        </g>
      );

    /* Face III — Lilith */
    case "flight-deal":
      return (
        <g>
          <circle cx="110" cy="68" r="40" fill="#FAF6EE" stroke="#C49A4D" strokeWidth="1" strokeDasharray="3 3" />
          <path d="M 38 92 Q 110 18 182 54" fill="none" stroke="#FF5E1F" strokeWidth="1.6" strokeDasharray="5 3" />
          <g transform="translate(116, 44) rotate(12)" className={active ? "cab-active-lens" : ""}>
            <polygon points="0,-6 16,0 0,6 4,0" fill="#242424" />
          </g>
          <rect x="42" y="96" width="46" height="16" fill="#FFFFFF" stroke="#242424" strokeWidth="0.9" />
          <text x="65" y="106.5" textAnchor="middle" fontSize="6.5" fontFamily="var(--font-ibm-plex-mono), monospace" fill="#287A58">ALERT!</text>
        </g>
      );
    case "data-entry":
      return (
        <g>
          <rect x="28" y="34" width="52" height="68" fill="#FAF6EE" stroke="#242424" strokeWidth="1" />
          <rect x="140" y="34" width="52" height="68" fill="#FFFFFF" stroke="#242424" strokeWidth="1" />
          {[48, 62, 76, 90].map((y) => (
            <g key={y}>
              <line x1="36" y1={y} x2="72" y2={y} stroke="#8C8780" strokeWidth="0.9" />
              <line x1="148" y1={y} x2="184" y2={y} stroke="#287A58" strokeWidth="1.2" />
            </g>
          ))}
          <rect x="86" y="60" width="12" height="12" fill="#FF5E1F" className={active ? "cab-active-token" : ""} />
          <path d="M 80 66 H 140" stroke="#C49A4D" strokeWidth="1" strokeDasharray="3 3" />
        </g>
      );
    case "gym-bot":
      return (
        <g>
          <circle cx="110" cy="64" r="34" fill="#FFFFFF" stroke="#242424" strokeWidth="1.4" />
          <circle cx="110" cy="64" r="28" fill="none" stroke="#C49A4D" strokeWidth="1" strokeDasharray="3 4" />
          <line x1="110" y1="64" x2="110" y2="42" stroke="#242424" strokeWidth="2" className={active ? "cab-spin-fast" : ""} style={{ transformOrigin: "110px 64px" }} />
          <line x1="110" y1="64" x2="128" y2="64" stroke="#FF5E1F" strokeWidth="1.6" />
          <circle cx="110" cy="64" r="3.5" fill="#242424" />
          <rect x="82" y="104" width="56" height="12" fill={active ? "#EDF6F1" : "#FAF6EE"} stroke="#287A58" strokeWidth="0.9" />
          <text x="110" y="112.5" textAnchor="middle" fontSize="6" fontFamily="var(--font-ibm-plex-mono), monospace" fill="#287A58">BOOKED</text>
        </g>
      );
    case "speed-bot":
      return (
        <g>
          <path d="M 52 94 A 58 58 0 0 1 168 94" fill="none" stroke="#E7E5E1" strokeWidth="10" />
          <path d="M 52 94 A 58 58 0 0 1 148 50" fill="none" stroke="#FF5E1F" strokeWidth="6" />
          <line x1="110" y1="94" x2={active ? "148" : "126"} y2={active ? "54" : "60"} stroke="#242424" strokeWidth="2.4" strokeLinecap="round" style={{ transition: "all 450ms ease" }} />
          <circle cx="110" cy="94" r="5" fill="#C49A4D" stroke="#242424" strokeWidth="1" />
          <text x="110" y="116" textAnchor="middle" fontSize="6.5" fontFamily="var(--font-ibm-plex-mono), monospace" fill="#8C8780">SPEEDTEST SLA</text>
        </g>
      );
    case "insta-bot":
      return (
        <g>
          {[68, 110, 152].map((cx, i) => (
            <g key={cx} transform={`translate(${cx}, 64)`}>
              <circle r="16" fill={i === 1 && active ? "#FFF1E9" : "#FAF6EE"} stroke={i === 1 ? "#FF5E1F" : "#242424"} strokeWidth="1.2" />
              <circle cy="-3" r="4.5" fill="#C49A4D" />
              <path d="M -8 9 Q 0 2 8 9" fill="none" stroke="#242424" strokeWidth="1.2" />
            </g>
          ))}
          <text x="110" y="108" textAnchor="middle" fontSize="6.5" fontFamily="var(--font-ibm-plex-mono), monospace" fill="#8C8780">DOM · LAZY SCROLL</text>
        </g>
      );
    case "selenium-suite":
      return (
        <g>
          <rect x="34" y="28" width="152" height="78" rx="3" fill="#FFFFFF" stroke="#242424" strokeWidth="1.2" />
          <rect x="34" y="28" width="152" height="16" fill="#FAF6EE" stroke="#242424" strokeWidth="1" />
          <circle cx="46" cy="36" r="2.5" fill="#FF5E1F" />
          <circle cx="55" cy="36" r="2.5" fill="#C49A4D" />
          <circle cx="64" cy="36" r="2.5" fill="#287A58" />
          <polygon points="102,64 114,90 119,78 132,74" fill="#242424" className={active ? "cab-active-lens" : ""} />
          <rect x="52" y="58" width="44" height="10" fill="#F4EFE5" stroke="#8C8780" strokeWidth="0.8" />
          <rect x="52" y="76" width="44" height="10" fill="#EDF6F1" stroke="#287A58" strokeWidth="0.8" />
        </g>
      );

    /* Face IV — Pythagoras */
    case "quizzler":
      return (
        <g>
          <rect x="52" y="24" width="116" height="84" rx="4" fill="#FFFFFF" stroke="#242424" strokeWidth="1.2" />
          <rect x="60" y="32" width="100" height="50" fill="#FAF6EE" stroke="#C49A4D" strokeWidth="0.9" />
          <text x="110" y="64" textAnchor="middle" fontSize="22" fontWeight="700" fontFamily="var(--font-eb-garamond), Georgia, serif" fill="#FF5E1F">?</text>
          <circle cx="82" cy="96" r="7" fill="#287A58" />
          <circle cx="138" cy="96" r="7" fill="#B33A32" />
        </g>
      );
    case "french-cards":
      return (
        <g>
          <rect x="44" y="32" width="110" height="72" rx="3" fill="#FAF6EE" stroke="#C49A4D" strokeWidth="1" transform="rotate(-5 99 68)" />
          <rect x="64" y="28" width="110" height="72" rx="3" fill="#FFFFFF" stroke="#242424" strokeWidth="1.2" />
          <text x="119" y="66" textAnchor="middle" fontSize="13" fontStyle="italic" fontFamily="var(--font-eb-garamond), Georgia, serif" fill="#242424">Bonjour</text>
          <line x1="88" y1="80" x2="150" y2="80" stroke="#FF5E1F" strokeWidth="1.2" />
        </g>
      );
    case "higher-lower":
      return (
        <g>
          <polygon points="110,24 134,58 86,58" fill={active ? "#FF5E1F" : "#287A58"} stroke="#242424" strokeWidth="1" />
          <polygon points="110,112 134,78 86,78" fill="#FAF6EE" stroke="#242424" strokeWidth="1" />
          <text x="110" y="72" textAnchor="middle" fontSize="11" fontFamily="var(--font-ibm-plex-mono), monospace" fill="#242424">0–9</text>
        </g>
      );
    case "snake":
      return (
        <g>
          <rect x="30" y="24" width="160" height="88" fill="#FAF6EE" stroke="#242424" strokeWidth="1.2" />
          <path d="M 52 84 H 108 V 52 H 148" fill="none" stroke="#287A58" strokeWidth="8" strokeLinecap="square" />
          <circle cx="164" cy="52" r="5" fill="#FF5E1F" className={active ? "cab-active-wave" : ""} />
        </g>
      );
    case "ping-pong":
      return (
        <g>
          <rect x="30" y="24" width="160" height="88" fill="#FAF6EE" stroke="#242424" strokeWidth="1.2" />
          <line x1="110" y1="24" x2="110" y2="112" stroke="#C49A4D" strokeWidth="1.2" strokeDasharray="4 4" />
          <rect x="44" y="48" width="6" height="36" fill="#242424" />
          <rect x="170" y="54" width="6" height="36" fill="#242424" />
          <circle cx="110" cy="68" r="5" fill="#FF5E1F" className={active ? "cab-active-lens" : ""} />
        </g>
      );
    case "tindog":
      return (
        <g>
          <rect x="48" y="34" width="84" height="62" rx="3" fill="#FAF6EE" stroke="#C49A4D" strokeWidth="1" />
          <rect x="88" y="44" width="84" height="62" rx="3" fill="#FFFFFF" stroke="#242424" strokeWidth="1.2" />
          <circle cx="130" cy="75" r="10" fill={active ? "#FFF1E9" : "#FAF6EE"} stroke="#FF5E1F" strokeWidth="1.3" />
          <path d="M 125 75 L 129 79 L 136 71" fill="none" stroke="#FF5E1F" strokeWidth="1.5" />
        </g>
      );
  }
}
