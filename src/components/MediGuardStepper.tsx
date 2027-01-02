"use client";

import { useState, useEffect } from "react";
import { Play, Pause, RotateCcw } from "lucide-react";

const STEPS = [
  {
    id: 1,
    short: "User Input",
    title: "1. Client-side barcode scan or medicine query",
    plain: "A visitor scans a medicine box QR code or types a brand name.",
    technical:
      "Next.js decodes the QR / GS1 DataMatrix code in the browser (html5-qrcode) and sends a lightweight JSON request over HTTPS. Malformed scans fail fast before hitting the server.",
    failure: "Malformed or empty scans are rejected client-side.",
  },
  {
    id: 2,
    short: "Verification",
    title: "2. 2-step phone-bound QR & record verification",
    plain: "The package code is checked against batch and serial records to spot duplicates.",
    technical:
      "The buyer's phone number binds to the specific batch and serial number before returning data. Previously scanned or forged serials are flagged immediately as suspected counterfeits.",
    failure: "Forged or reused batch/serial scans trigger a counterfeit warning.",
  },
  {
    id: 3,
    short: "Safety Checks",
    title: "3. Deterministic PostgreSQL / DGDA + openFDA lookup",
    plain: "Nearly 50,000 official medicine records are checked before any AI runs.",
    technical:
      "Django REST queries DGDA-aligned records in PostgreSQL + pgvector and fetches labeling/safety context from live openFDA. Missing records return Not Found and halt the pipeline.",
    failure: "Unrecognized medicines stop here with Not Found — AI never runs.",
    highlight: true,
  },
  {
    id: 4,
    short: "Generation",
    title: "4. Five custom FastMCP servers & Corrective RAG",
    plain: "Verified facts are filtered so only relevant, supported information moves forward.",
    technical:
      "Five FastMCP tool servers feed retrieved context through Corrective RAG relevance checks. Unsupported fragments are discarded before invoking tiered Gemini models.",
    failure: "If context fails validation, raw structured registry data is shown instead.",
  },
  {
    id: 5,
    short: "Final Answer",
    title: "5. Plain-language, guardrail-checked explanation",
    plain: "The user sees clear guidance backed strictly by verified records.",
    technical:
      "Tiered Gemini models format retrieved clinical data into readable, schema-checked guidance. The system never overrides doctors or invents dosages.",
    failure: "All claims remain anchored to retrieved database records.",
  },
];

export function MediGuardStepper() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [showTech, setShowTech] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => {
        if (prev >= STEPS.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1800);
    return () => clearInterval(timer);
  }, [playing]);

  const step = STEPS[activeIndex];
  const progress = ((activeIndex + 1) / STEPS.length) * 100;

  const restart = () => {
    setActiveIndex(0);
    setPlaying(true);
  };

  return (
    <div
      className="border p-5 sm:p-7"
      style={{
        background: "var(--color-surface)",
        borderColor: "var(--color-border)",
        borderRadius: "var(--radius-medium)",
      }}
    >
      <div
        className="flex flex-wrap items-center justify-between gap-3 border-b pb-4"
        style={{ borderColor: "var(--color-border)" }}
      >
        <div>
          <p className="technical-label" style={{ color: "var(--color-accent)" }}>
            Follow a Request · Educational Simulation
          </p>
          <p className="mt-0.5 text-[13px]" style={{ color: "var(--color-muted)" }}>
            Simulated walkthrough of MediGuard AI&apos;s request pipeline — not connected to a live medical backend.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              if (activeIndex === STEPS.length - 1 && !playing) {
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
                <Play className="h-3.5 w-3.5" /> {activeIndex === STEPS.length - 1 ? "Replay" : "Run simulation"}
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setActiveIndex(0);
            }}
            aria-label="Restart simulation"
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

      {/* Animated progress conduit */}
      <div className="mt-4 h-1 w-full overflow-hidden" style={{ background: "var(--color-border)" }}>
        <div
          className="h-full transition-all duration-300"
          style={{ width: `${progress}%`, background: "var(--color-accent)" }}
        />
      </div>

      {/* Step selector strip */}
      <div
        className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-5"
        role="tablist"
        aria-label="MediGuard AI verification pipeline steps"
      >
        {STEPS.map((s, idx) => {
          const isActive = idx === activeIndex;
          const isDone = idx < activeIndex;
          return (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setPlaying(false);
                setActiveIndex(idx);
              }}
              className="border px-3 py-2.5 text-left transition-colors"
              style={{
                borderRadius: "var(--radius-small)",
                background: isActive
                  ? s.highlight
                    ? "var(--color-accent-tint)"
                    : "var(--color-ink)"
                  : isDone
                  ? "var(--color-surface-alt)"
                  : "var(--color-background)",
                borderColor: isActive
                  ? s.highlight
                    ? "var(--color-accent)"
                    : "var(--color-ink)"
                  : "var(--color-border)",
                color: isActive
                  ? s.highlight
                    ? "var(--color-ink)"
                    : "#FFFFFF"
                  : "var(--color-body)",
              }}
            >
              <span
                className="block text-[11px] font-semibold"
                style={{
                  color: isActive
                    ? s.highlight
                      ? "var(--color-accent)"
                      : "#D7D4CE"
                    : "var(--color-muted)",
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                0{s.id}
              </span>
              <span className="mt-0.5 block text-[12.5px] font-semibold leading-snug">
                {s.short}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active step detail */}
      <div
        className="mt-4 grid gap-5 border p-5 md:grid-cols-12"
        style={{
          background: "var(--color-background)",
          borderColor: "var(--color-border)",
          borderRadius: "var(--radius-small)",
        }}
        role="tabpanel"
      >
        <div className="md:col-span-7">
          <h3 className="text-[18px] font-semibold" style={{ color: "var(--color-ink)" }}>
            {step.title}
          </h3>
          <p className="type-support mt-2">{showTech ? step.technical : step.plain}</p>
        </div>
        <div
          className="border-t pt-4 md:col-span-5 md:border-l md:border-t-0 md:pl-5 md:pt-0"
          style={{ borderColor: "var(--color-border)" }}
        >
          <p className="technical-label" style={{ color: "var(--color-error)" }}>
            On Failure / Unverified
          </p>
          <p className="type-support mt-2">{step.failure}</p>
        </div>
      </div>
    </div>
  );
}
