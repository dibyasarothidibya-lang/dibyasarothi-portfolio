"use client";

import { useState } from "react";

const STEPS = [
  {
    id: 1,
    short: "Scan / Query",
    title: "1. Client-side barcode scan or medicine query",
    happens:
      "The Next.js frontend decodes the QR / GS1 DataMatrix code in the browser (or accepts a brand/generic query) and sends a lightweight JSON request over HTTPS.",
    failure:
      "Malformed or empty scans are rejected immediately on the client before touching the backend.",
    tag: "Browser · Next.js",
  },
  {
    id: 2,
    short: "2-Step QR Check",
    title: "2. Phone-bound batch & serial verification",
    happens:
      "For anti-counterfeit package scans, the unique QR binds the buyer's phone number to the specific batch and serial number before revealing verification details.",
    failure:
      "Forged, duplicated, or previously reused batch/serial scans are immediately flagged as suspected counterfeits.",
    tag: "Anti-Counterfeit Gate",
  },
  {
    id: 3,
    short: "DB + openFDA",
    title: "3. Deterministic PostgreSQL / DGDA + openFDA lookup",
    happens:
      "The Django REST API queries nearly 50,000 official DGDA-aligned records in PostgreSQL + pgvector and pulls complementary labeling/safety context from live openFDA.",
    failure:
      "If no verified record exists, the API returns an explicit Not Found response and stops. The AI never runs on unverified drugs.",
    tag: "Source of Truth",
    highlight: true,
  },
  {
    id: 4,
    short: "FastMCP + CRAG",
    title: "4. Five custom FastMCP servers & Corrective RAG",
    happens:
      "Verified records pass through 5 custom FastMCP tool servers and a Corrective RAG gate that checks relevance and strips unsupported context.",
    failure:
      "If retrieved context fails validation checks, the system falls back to raw structured registry data rather than guessing.",
    tag: "Guardrail Layer",
  },
  {
    id: 5,
    short: "Explanation",
    title: "5. Tiered Gemini plain-language summary",
    happens:
      "Only after deterministic verification succeeds do tiered Gemini models turn the retrieved facts into readable, guardrail-checked guidance.",
    failure:
      "Never overrides doctors or invents dosages—every claim stays anchored to the verified database record.",
    tag: "Schema-Gated Output",
  },
];

export function MediGuardStepper() {
  const [activeIndex, setActiveIndex] = useState(2); // Highlight DB lookup by default
  const step = STEPS[activeIndex];

  return (
    <div
      className="border p-5 sm:p-7"
      style={{
        background: "var(--color-surface)",
        borderColor: "var(--color-border)",
        borderRadius: "var(--radius-medium)",
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b" style={{ borderColor: "var(--color-border)" }}>
        <p className="technical-label" style={{ color: "var(--color-accent)" }}>
          Interactive Flow · Database Verification Runs Before AI Answers
        </p>
        <p className="technical-label" style={{ color: "var(--color-muted)" }}>
          Step {step.id} of {STEPS.length}
        </p>
      </div>

      {/* Step selector strip */}
      <div
        className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-5"
        role="tablist"
        aria-label="MediGuard AI verification pipeline steps"
      >
        {STEPS.map((s, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveIndex(idx)}
              className="border px-3 py-2.5 text-left transition-colors"
              style={{
                borderRadius: "var(--radius-small)",
                background: isActive
                  ? s.highlight
                    ? "var(--color-accent-tint)"
                    : "var(--color-ink)"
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
        className="mt-5 grid gap-5 border p-5 md:grid-cols-12"
        style={{
          background: "var(--color-background)",
          borderColor: "var(--color-border)",
          borderRadius: "var(--radius-small)",
        }}
        role="tabpanel"
      >
        <div className="md:col-span-7">
          <span className="ds-tag">{step.tag}</span>
          <h3 className="mt-3 text-[18px] font-semibold" style={{ color: "var(--color-ink)" }}>
            {step.title}
          </h3>
          <p className="type-support mt-2">{step.happens}</p>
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
