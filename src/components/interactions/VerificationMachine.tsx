"use client";

import { useState, useEffect } from "react";
import { Play, Pause, RotateCcw } from "lucide-react";

const STAGES = [
  {
    id: 1,
    numeral: "I",
    name: "The Enquiry",
    short: "Scan / Input",
    cx: 108,
    plain: "A visitor scans a medicine box QR code or enters a brand name into the intake funnel.",
    technical:
      "Next.js decodes the QR / GS1 DataMatrix code in the browser (html5-qrcode) and sends a lightweight JSON request over HTTPS. Malformed scans fail fast before reaching the server.",
    failure: "Malformed or empty scans are rejected at the intake gate.",
  },
  {
    id: 2,
    numeral: "II",
    name: "Verification",
    short: "Phone-Bound QR",
    cx: 274,
    plain: "The package code is checked against batch and serial records to spot duplicates.",
    technical:
      "The buyer's phone number binds to the specific batch and serial number before returning data. Previously scanned or forged serials trigger a counterfeit warning immediately.",
    failure: "Reused or forged batch/serial codes stop here as suspected counterfeits.",
  },
  {
    id: 3,
    numeral: "III",
    name: "Safety Examination",
    short: "DGDA / openFDA",
    cx: 450,
    plain: "Nearly 50,000 official medicine records are examined beneath the glass before any AI speaks.",
    technical:
      "Django REST queries DGDA-aligned records in PostgreSQL + pgvector and fetches labeling/safety context from live openFDA. Missing records return Not Found and halt the apparatus.",
    failure: "Unrecognized medicines halt here — the language model is never invoked.",
    critical: true,
  },
  {
    id: 4,
    numeral: "IV",
    name: "Response Preparation",
    short: "FastMCP & CRAG",
    cx: 626,
    plain: "Verified facts pass through relevance sieves so only supported information moves forward.",
    technical:
      "Five custom FastMCP tool servers route retrieved context through Corrective RAG checks. Unsupported fragments are discarded before invoking tiered Gemini models.",
    failure: "If context fails validation, raw structured registry data is returned instead.",
  },
  {
    id: 5,
    numeral: "V",
    name: "The Result",
    short: "Guarded Answer",
    cx: 792,
    plain: "A plain-language, verified explanation emerges at the reading dial.",
    technical:
      "Tiered Gemini models format retrieved clinical records into readable, schema-checked guidance. The apparatus never overrides doctors or invents dosages.",
    failure: "Every statement remains anchored to verified database records.",
  },
];

export function VerificationMachine() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [showTech, setShowTech] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => {
        if (prev >= STAGES.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1900);
    return () => clearInterval(timer);
  }, [playing]);

  const stage = STAGES[activeIndex];
  const progress = ((activeIndex + 1) / STAGES.length) * 100;
  const ballX = stage.cx;

  const restart = () => {
    setActiveIndex(0);
    setPlaying(true);
  };

  return (
    <div
      className="border"
      style={{
        background: "#F4EFE5",
        borderColor: "#D7D4CE",
        borderRadius: "var(--radius-medium)",
      }}
    >
      {/* Instrument Plate Header */}
      <div
        className="flex flex-wrap items-center justify-between gap-4 border-b px-5 py-4 sm:px-7"
        style={{ borderColor: "#D7D4CE", background: "#FFFFFF" }}
      >
        <div>
          <p className="technical-label" style={{ color: "var(--color-accent)" }}>
            Plate II · The Verification Machine · Educational Simulation
          </p>
          <h3 className="type-editorial-heading !text-[28px] mt-1">
            Follow a Request Through the Apparatus
          </h3>
          <p className="mt-1 text-[13px]" style={{ color: "var(--color-muted)" }}>
            Simulated walkthrough of MediGuard AI&apos;s verification pipeline — not connected to a live medical backend.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              if (activeIndex === STAGES.length - 1 && !playing) {
                restart();
              } else {
                setPlaying((p) => !p);
              }
            }}
            className="btn-primary !h-9 !px-4 !text-[12.5px]"
          >
            {playing ? (
              <>
                <Pause className="h-3.5 w-3.5" /> Pause
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" /> {activeIndex === STAGES.length - 1 ? "Replay" : "Start apparatus"}
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setActiveIndex(0);
            }}
            aria-label="Restart apparatus"
            className="btn-secondary !h-9 !px-3 !text-[12.5px]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setShowTech((v) => !v)}
            className="btn-secondary !h-9 !px-3 !text-[12px]"
          >
            {showTech ? "Plain view" : "Technical view"}
          </button>
        </div>
      </div>

      {/* Illustrated Mechanical Apparatus SVG */}
      <div className="overflow-x-auto px-4 pt-5 pb-3 sm:px-6">
        <svg
          viewBox="0 0 900 250"
          className="h-auto w-full min-w-[640px]"
          role="img"
          aria-label="Mechanical scientific apparatus illustrating MediGuard AI verification stages"
        >
          <defs>
            <pattern id="plateCross" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 0 10 L 10 0" stroke="#38342F" strokeWidth="0.35" strokeOpacity="0.12" />
            </pattern>
          </defs>

          {/* Engraved parchment plate border */}
          <rect x="10" y="10" width="880" height="230" fill="#F4EFE5" stroke="#38342F" strokeWidth="1.2" />
          <rect x="16" y="16" width="868" height="218" fill="none" stroke="#38342F" strokeWidth="0.5" strokeOpacity="0.45" />
          <rect x="16" y="16" width="868" height="218" fill="url(#plateCross)" opacity="0.45" />

          {/* Corner calibration ticks */}
          <g stroke="#38342F" strokeWidth="0.8" opacity="0.5">
            <path d="M 10 26 H 26 M 26 10 V 26" />
            <path d="M 890 26 H 874 M 874 10 V 26" />
            <path d="M 10 224 H 26 M 26 240 V 224" />
            <path d="M 890 224 H 874 M 874 240 V 224" />
          </g>

          {/* Wooden workbench / iron rail bed */}
          <rect x="46" y="176" width="808" height="14" fill="#38342F" />
          <rect x="46" y="176" width="808" height="3" fill="#B58B4C" opacity="0.8" />
          <line x1="46" y1="196" x2="854" y2="196" stroke="#38342F" strokeWidth="0.7" opacity="0.5" />

          {/* Pneumatic brass tube track linking all five chambers */}
          <path d="M 88 126 H 812" stroke="#38342F" strokeWidth="8" fill="none" opacity="0.18" />
          <path d="M 88 126 H 812" stroke="#38342F" strokeWidth="1.5" fill="none" />
          <path
            d={`M 88 126 H ${ballX}`}
            stroke="#FF5E1F"
            strokeWidth="3"
            fill="none"
            style={{ transition: "all 600ms cubic-bezier(0.22, 1, 0.36, 1)" }}
          />

          {/* Stage I — Brass Intake Funnel */}
          <g
            onClick={() => { setPlaying(false); setActiveIndex(0); }}
            style={{ cursor: "pointer" }}
            role="button"
            tabIndex={0}
            aria-label="Stage 1: The Enquiry"
          >
            <polygon points="78,76 138,76 122,126 94,126" fill={activeIndex === 0 ? "#FFF1E9" : "#FFFFFF"} stroke={activeIndex === 0 ? "#FF5E1F" : "#38342F"} strokeWidth={activeIndex === 0 ? 2 : 1.3} />
            <rect x="92" y="126" width="32" height="50" fill="#FFFFFF" stroke="#38342F" strokeWidth="1.2" />
            <line x1="78" y1="76" x2="138" y2="76" stroke="#B58B4C" strokeWidth="3" />
            <text x="108" y="64" textAnchor="middle" fill={activeIndex === 0 ? "#FF5E1F" : "#38342F"} fontSize="11" fontWeight="600" fontFamily="var(--font-eb-garamond), Georgia, serif">
              I. Enquiry
            </text>
          </g>

          {/* Stage II — Dual Seal / Stamp Press */}
          <g
            onClick={() => { setPlaying(false); setActiveIndex(1); }}
            style={{ cursor: "pointer" }}
            role="button"
            tabIndex={0}
            aria-label="Stage 2: Verification"
          >
            <rect x="242" y="92" width="64" height="84" fill={activeIndex === 1 ? "#FFF1E9" : "#FFFFFF"} stroke={activeIndex === 1 ? "#FF5E1F" : "#38342F"} strokeWidth={activeIndex === 1 ? 2 : 1.3} />
            <circle cx="274" cy="112" r="14" fill="#F4EFE5" stroke="#38342F" strokeWidth="1.2" />
            <line x1="274" y1="112" x2={activeIndex >= 1 ? "282" : "266"} y2="104" stroke="#FF5E1F" strokeWidth="1.8" style={{ transition: "all 400ms ease" }} />
            <rect x="256" y="140" width="36" height="6" fill="#38342F" />
            <line x1="274" y1="72" x2="274" y2="92" stroke="#B58B4C" strokeWidth="3" />
            <circle cx="274" cy="68" r="5" fill="#B58B4C" />
            <text x="274" y="56" textAnchor="middle" fill={activeIndex === 1 ? "#FF5E1F" : "#38342F"} fontSize="11" fontWeight="600" fontFamily="var(--font-eb-garamond), Georgia, serif">
              II. Verification
            </text>
          </g>

          {/* Stage III — Central Glass Bell Jar (CRITICAL REGISTRY GATE) */}
          <g
            onClick={() => { setPlaying(false); setActiveIndex(2); }}
            style={{ cursor: "pointer" }}
            role="button"
            tabIndex={0}
            aria-label="Stage 3: Safety Examination"
          >
            {/* Brass pedestal */}
            <rect x="394" y="156" width="112" height="20" fill="#38342F" />
            <rect x="400" y="152" width="100" height="5" fill="#B58B4C" />
            {/* Glass dome */}
            <path
              d="M 404 152 V 104 A 46 46 0 0 1 496 104 V 152 Z"
              fill={activeIndex === 2 ? "#FFF1E9" : "#FFFFFF"}
              fillOpacity="0.92"
              stroke={activeIndex === 2 ? "#FF5E1F" : "#38342F"}
              strokeWidth={activeIndex === 2 ? 2.4 : 1.4}
            />
            {/* Glass reflection line */}
            <path d="M 418 106 A 32 32 0 0 1 436 80" fill="none" stroke="#FFFFFF" strokeWidth="2.5" opacity="0.8" />
            {/* Inside: stacked registry ledger + medicine vial */}
            <rect x="424" y="132" width="52" height="7" fill="#38342F" opacity="0.8" />
            <rect x="428" y="124" width="44" height="6" fill="#287A58" opacity="0.7" />
            <rect x="441" y="96" width="18" height="26" rx="2" fill="#FFFFFF" stroke="#38342F" strokeWidth="1.2" />
            <rect x="441" y="106" width="18" height="9" fill="#FF5E1F" opacity="0.85" />
            <rect x="445" y="91" width="10" height="5" fill="#B58B4C" />
            {/* Brass finial */}
            <circle cx="450" cy="54" r="5" fill={activeIndex === 2 ? "#FF5E1F" : "#B58B4C"} />
            <text x="450" y="40" textAnchor="middle" fill={activeIndex === 2 ? "#FF5E1F" : "#38342F"} fontSize="12" fontWeight="700" fontFamily="var(--font-eb-garamond), Georgia, serif">
              III. Registry Gate (DGDA · openFDA)
            </text>
          </g>

          {/* Stage IV — Relevance Sieve & FastMCP Chambers */}
          <g
            onClick={() => { setPlaying(false); setActiveIndex(3); }}
            style={{ cursor: "pointer" }}
            role="button"
            tabIndex={0}
            aria-label="Stage 4: Response Preparation"
          >
            <rect x="592" y="92" width="68" height="84" fill={activeIndex === 3 ? "#FFF1E9" : "#FFFFFF"} stroke={activeIndex === 3 ? "#FF5E1F" : "#38342F"} strokeWidth={activeIndex === 3 ? 2 : 1.3} />
            {/* Five vertical filter bars = 5 FastMCP servers */}
            {[0, 1, 2, 3, 4].map((b) => (
              <rect
                key={b}
                x={602 + b * 11}
                y="108"
                width="6"
                height="34"
                fill={activeIndex === 3 ? "#FF5E1F" : "#287A58"}
                opacity={activeIndex === 3 ? 0.9 - b * 0.1 : 0.45}
              />
            ))}
            <text x="626" y="76" textAnchor="middle" fill={activeIndex === 3 ? "#FF5E1F" : "#38342F"} fontSize="11" fontWeight="600" fontFamily="var(--font-eb-garamond), Georgia, serif">
              IV. Sieves (5 MCP)
            </text>
          </g>

          {/* Stage V — Output Reading Dial */}
          <g
            onClick={() => { setPlaying(false); setActiveIndex(4); }}
            style={{ cursor: "pointer" }}
            role="button"
            tabIndex={0}
            aria-label="Stage 5: The Result"
          >
            <rect x="760" y="138" width="64" height="38" fill="#FFFFFF" stroke="#38342F" strokeWidth="1.2" />
            <circle cx="792" cy="108" r="30" fill={activeIndex === 4 ? "#EDF6F1" : "#FFFFFF"} stroke={activeIndex === 4 ? "#287A58" : "#38342F"} strokeWidth={activeIndex === 4 ? 2.2 : 1.4} />
            <circle cx="792" cy="108" r="24" fill="none" stroke="#B58B4C" strokeWidth="0.9" strokeDasharray="3 3" />
            <line
              x1="792"
              y1="108"
              x2={activeIndex === 4 ? "808" : "778"}
              y2={activeIndex === 4 ? "92" : "98"}
              stroke={activeIndex === 4 ? "#287A58" : "#38342F"}
              strokeWidth="2"
              style={{ transition: "all 500ms ease" }}
            />
            <circle cx="792" cy="108" r="3.5" fill="#38342F" />
            <text x="792" y="64" textAnchor="middle" fill={activeIndex === 4 ? "#287A58" : "#38342F"} fontSize="11" fontWeight="600" fontFamily="var(--font-eb-garamond), Georgia, serif">
              V. The Result
            </text>
          </g>

          {/* Moving specimen capsule traveling through the pneumatic tube */}
          <g
            style={{
              transform: `translateX(${ballX}px)`,
              transition: "transform 600ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <circle cx="0" cy="126" r="8" fill="#FF5E1F" stroke="#38342F" strokeWidth="1.2" />
            <circle cx="-2.5" cy="123.5" r="2" fill="#FFFFFF" opacity="0.8" />
          </g>

          {/* Bottom plate legend */}
          <text x="450" y="216" textAnchor="middle" fill="#38342F" fontSize="10" letterSpacing="1.2" opacity="0.7" fontFamily="var(--font-ibm-plex-mono), monospace">
            SPECIMEN PROGRESS: {Math.round(progress)}% · STAGE {stage.numeral} OF V · {stage.name.toUpperCase()}
          </text>
        </svg>
      </div>

      {/* Stage selector tabs + readable explanation */}
      <div className="border-t px-5 py-5 sm:px-7" style={{ borderColor: "#D7D4CE", background: "#FFFFFF" }}>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-5" role="tablist" aria-label="Verification Machine stages">
          {STAGES.map((s, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setPlaying(false);
                  setActiveIndex(idx);
                }}
                className="border px-3 py-2 text-left transition-colors"
                style={{
                  borderRadius: "var(--radius-small)",
                  borderColor: active ? (s.critical ? "#FF5E1F" : "#38342F") : "var(--color-border)",
                  background: active ? (s.critical ? "#FFF1E9" : "#F4EFE5") : "#FFFFFF",
                }}
              >
                <span className="font-mono text-[10.5px] font-semibold" style={{ color: active ? "#FF5E1F" : "var(--color-muted)" }}>
                  STAGE {s.numeral}
                </span>
                <span className="mt-0.5 block text-[12.5px] font-semibold" style={{ color: "var(--color-ink)" }}>
                  {s.name}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-4 grid gap-5 border-t pt-4 md:grid-cols-12" style={{ borderColor: "var(--color-border)" }} role="tabpanel">
          <div className="md:col-span-7">
            <h4 className="text-[18px] font-semibold" style={{ color: "var(--color-ink)" }}>
              Stage {stage.numeral} — {stage.name}
            </h4>
            <p className="type-support mt-2">{showTech ? stage.technical : stage.plain}</p>
          </div>
          <div
            className="border-t pt-4 md:col-span-5 md:border-l md:border-t-0 md:pl-5 md:pt-0"
            style={{ borderColor: "var(--color-border)" }}
          >
            <p className="technical-label" style={{ color: "var(--color-error)" }}>
              On Failure / Unverified
            </p>
            <p className="type-support mt-2">{stage.failure}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
