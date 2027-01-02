"use client";

import { useState } from "react";
import { Check, AlertTriangle, ArrowRight } from "lucide-react";

interface Props {
  slug: string;
}

export function ExhibitInteractiveDemo({ slug }: Props) {
  switch (slug) {
    case "mediguard-ai":
      return <MediGuardDemo />;
    case "admind":
      return <AdMindDemo />;
    case "voiceops":
      return <VoiceOPSDemo />;
    case "data-harbour":
      return <DataHarbourDemo />;
    case "clientforge":
      return <ClientForgeDemo />;
    case "omnios":
      return <OmniOSDemo />;
    default:
      return null;
  }
}

function MediGuardDemo() {
  const [sample, setSample] = useState<"valid" | "reused" | "unknown">("valid");
  const states = {
    valid: {
      badge: "VERIFIED RECORD",
      color: "#287A58",
      bg: "#EDF6F1",
      steps: [
        "QR batch & serial bound to buyer phone number (first scan).",
        "Matched in DGDA / openFDA PostgreSQL registry.",
        "FastMCP + Corrective RAG passes verified facts to Gemini.",
      ],
      note: "Simulation only — demonstrates the deterministic gate before AI generation.",
    },
    reused: {
      badge: "SUSPECTED COUNTERFEIT",
      color: "#B33A32",
      bg: "#FDF2F1",
      steps: [
        "Batch/serial already bound to a different phone number.",
        "Verification halts immediately with duplicate-scan warning.",
        "Language model is NOT called to improvise reassurance.",
      ],
      note: "2-step phone-bound QR logic prevents cloned box labels from passing.",
    },
    unknown: {
      badge: "NOT FOUND · HALTED",
      color: "#B33A32",
      bg: "#FDF2F1",
      steps: [
        "Query checked against ~50,000 DGDA & live openFDA records.",
        "No exact relational match returned.",
        "Explicit Not Found returned — AI never runs on unverified drugs.",
      ],
      note: "Strict refusal is a deliberate safety trade-off against hallucination.",
    },
  };
  const s = states[sample];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {(
          [
            ["valid", "Valid First Scan"],
            ["reused", "Duplicate Serial"],
            ["unknown", "Unrecognized Drug"],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setSample(key)}
            className="border px-3 py-1.5 text-[12px] font-medium transition-colors"
            style={{
              borderRadius: "var(--radius-small)",
              borderColor: sample === key ? "#FF5E1F" : "var(--color-border-strong)",
              background: sample === key ? "#FFF1E9" : "var(--color-background)",
              color: "var(--color-ink)",
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <div
        className="border p-4"
        style={{
          background: s.bg,
          borderColor: s.color,
          borderRadius: "var(--radius-small)",
        }}
      >
        <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.06em]" style={{ color: s.color }}>
          {sample === "valid" ? <Check className="h-3.5 w-3.5" /> : <AlertTriangle className="h-3.5 w-3.5" />}
          {s.badge}
        </div>
        <ol className="mt-2.5 space-y-1.5 text-[13px]" style={{ color: "var(--color-ink)" }}>
          {s.steps.map((line, i) => (
            <li key={i} className="flex gap-2">
              <span className="font-mono text-[11px]" style={{ color: s.color }}>
                0{i + 1}
              </span>
              <span>{line}</span>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-[12px] italic" style={{ color: "var(--color-muted)" }}>
          {s.note}
        </p>
      </div>
    </div>
  );
}

function AdMindDemo() {
  const crates = [
    {
      name: "admind-core",
      role: "Domain models, validation & repository traits",
      dep: "Zero HTTP or SQL dependencies",
    },
    {
      name: "admind-config",
      role: "Centralized env validation & SecretString",
      dep: "Prevents accidental credential leaks in logs",
    },
    {
      name: "admind-db",
      role: "SQLite (WAL + foreign keys), migrations 0001–0002",
      dep: "Implements admind-core repository traits",
    },
    {
      name: "admind-api",
      role: "Axum routes, Argon2id auth, API keys, JobWorker",
      dep: "Reports unconfigured external providers honestly",
    },
    {
      name: "admind-server",
      role: "Binary entrypoint & graceful shutdown",
      dep: "Runs HTTP server + background job worker",
    },
  ];
  const [selected, setSelected] = useState(0);
  const c = crates[selected];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1.5">
        {crates.map((item, i) => (
          <button
            key={item.name}
            type="button"
            onClick={() => setSelected(i)}
            className="border px-2.5 py-1 font-mono text-[11.5px] transition-colors"
            style={{
              borderRadius: "var(--radius-small)",
              borderColor: selected === i ? "#38342F" : "var(--color-border-strong)",
              background: selected === i ? "#38342F" : "var(--color-background)",
              color: selected === i ? "#FFFFFF" : "var(--color-ink)",
            }}
          >
            {item.name}
          </button>
        ))}
      </div>
      <div
        className="border p-4"
        style={{
          background: "#F4EFE5",
          borderColor: "#D7D4CE",
          borderRadius: "var(--radius-small)",
        }}
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.08em]" style={{ color: "#FF5E1F" }}>
          Crate {selected + 1} of 5 · Pure Rust Workspace
        </p>
        <p className="mt-1.5 text-[14px] font-semibold" style={{ color: "#242424" }}>
          {c.role}
        </p>
        <p className="mt-1 text-[13px]" style={{ color: "#505050" }}>
          Boundary rule: {c.dep}
        </p>
      </div>
    </div>
  );
}

function VoiceOPSDemo() {
  const [adapter, setAdapter] = useState<"Twilio" | "Vapi" | "Retell">("Twilio");
  const [tenant, setTenant] = useState<"org_alpha" | "org_beta">("org_alpha");

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="technical-label mr-1" style={{ color: "var(--color-muted)" }}>
            Relay:
          </span>
          {(["Twilio", "Vapi", "Retell"] as const).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setAdapter(p)}
              className="border px-2.5 py-1 text-[12px] font-medium"
              style={{
                borderRadius: "var(--radius-small)",
                borderColor: adapter === p ? "#287A58" : "var(--color-border-strong)",
                background: adapter === p ? "#EDF6F1" : "var(--color-background)",
                color: "var(--color-ink)",
              }}
            >
              {p}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="technical-label mr-1" style={{ color: "var(--color-muted)" }}>
            Workspace:
          </span>
          {(["org_alpha", "org_beta"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTenant(t)}
              className="border px-2.5 py-1 font-mono text-[11px]"
              style={{
                borderRadius: "var(--radius-small)",
                borderColor: tenant === t ? "#38342F" : "var(--color-border-strong)",
                background: tenant === t ? "#38342F" : "var(--color-background)",
                color: tenant === t ? "#FFFFFF" : "var(--color-ink)",
              }}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div
        className="flex flex-wrap items-center gap-2 border p-4 text-[12.5px]"
        style={{
          background: "#F4EFE5",
          borderColor: "#D7D4CE",
          borderRadius: "var(--radius-small)",
          color: "#242424",
        }}
      >
        <span className="border bg-white px-2.5 py-1 font-medium" style={{ borderColor: "#D7D4CE" }}>
          {adapter} webhook
        </span>
        <ArrowRight className="h-3.5 w-3.5" style={{ color: "#287A58" }} />
        <span className="border bg-white px-2.5 py-1 font-medium" style={{ borderColor: "#D7D4CE" }}>
          FastAPI RBAC
        </span>
        <ArrowRight className="h-3.5 w-3.5" style={{ color: "#287A58" }} />
        <span className="border bg-white px-2.5 py-1 font-mono text-[11px]" style={{ borderColor: "#287A58", color: "#287A58" }}>
          RLS: {tenant}
        </span>
        <ArrowRight className="h-3.5 w-3.5" style={{ color: "#FF5E1F" }} />
        <span className="border bg-white px-2.5 py-1 font-medium" style={{ borderColor: "#D7D4CE" }}>
          Redis / ARQ flow
        </span>
      </div>
    </div>
  );
}

function DataHarbourDemo() {
  const [source, setSource] = useState<"html" | "js" | "docs">("html");
  const cfg = {
    html: {
      engine: "BeautifulSoup / lxml",
      note: "Static HTML & REST JSON bypass headless Chromium completely to keep memory and CPU lean.",
    },
    js: {
      engine: "Playwright",
      note: "Reserved strictly for JavaScript-rendered DOM targets, guarded by SSRF checks and pagination loop detection.",
    },
    docs: {
      engine: "Document Parsers",
      note: "Extracts structured tables & text from PDF, DOCX, XLSX, CSV, TXT, XML with streaming deduplication.",
    },
  }[source];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {(
          [
            ["html", "Static HTML / API"],
            ["js", "JS-Rendered Site"],
            ["docs", "PDF / DOCX / XLSX"],
          ] as const
        ).map(([k, l]) => (
          <button
            key={k}
            type="button"
            onClick={() => setSource(k)}
            className="border px-3 py-1.5 text-[12px] font-medium"
            style={{
              borderRadius: "var(--radius-small)",
              borderColor: source === k ? "#287A58" : "var(--color-border-strong)",
              background: source === k ? "#EDF6F1" : "var(--color-background)",
              color: "var(--color-ink)",
            }}
          >
            {l}
          </button>
        ))}
      </div>
      <div className="border p-4" style={{ background: "#F4EFE5", borderColor: "#D7D4CE", borderRadius: "var(--radius-small)" }}>
        <p className="font-mono text-[11px] uppercase tracking-[0.08em]" style={{ color: "#287A58" }}>
          Selected Adapter: {cfg.engine}
        </p>
        <p className="mt-1.5 text-[13px]" style={{ color: "#242424" }}>
          {cfg.note}
        </p>
      </div>
    </div>
  );
}

function ClientForgeDemo() {
  const [mode, setMode] = useState<"decimal" | "float">("decimal");
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setMode("decimal")}
          className="border px-3 py-1.5 text-[12px] font-medium"
          style={{
            borderRadius: "var(--radius-small)",
            borderColor: mode === "decimal" ? "#287A58" : "var(--color-border-strong)",
            background: mode === "decimal" ? "#EDF6F1" : "var(--color-background)",
          }}
        >
          Decimal + Row Lock (ClientForge)
        </button>
        <button
          type="button"
          onClick={() => setMode("float")}
          className="border px-3 py-1.5 text-[12px] font-medium"
          style={{
            borderRadius: "var(--radius-small)",
            borderColor: mode === "float" ? "#B33A32" : "var(--color-border-strong)",
            background: mode === "float" ? "#FDF2F1" : "var(--color-background)",
          }}
        >
          IEEE Float (Avoided)
        </button>
      </div>
      <div className="border p-4 font-mono text-[12.5px]" style={{ background: "#F4EFE5", borderColor: "#D7D4CE", borderRadius: "var(--radius-small)", color: "#242424" }}>
        {mode === "decimal"
          ? "Decimal('0.10') + Decimal('0.20') == Decimal('0.30')  // Exact ledger balance"
          : "0.1 + 0.2 == 0.30000000000000004  // Floating-point rounding drift"}
      </div>
    </div>
  );
}

function OmniOSDemo() {
  const stages = [
    "Social Inbox",
    "Unified Order Queue",
    "Courier Dispatch",
    "Reconciled Status",
  ];
  const [step, setStep] = useState(0);
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1.5">
        {stages.map((st, idx) => (
          <button
            key={st}
            type="button"
            onClick={() => setStep(idx)}
            className="border px-2.5 py-1 text-[12px] font-medium"
            style={{
              borderRadius: "var(--radius-small)",
              borderColor: step === idx ? "#FF5E1F" : "var(--color-border-strong)",
              background: step === idx ? "#FFF1E9" : "var(--color-background)",
              color: "var(--color-ink)",
            }}
          >
            {idx + 1}. {st}
          </button>
        ))}
      </div>
      <div className="border p-4 text-[13px]" style={{ background: "#F4EFE5", borderColor: "#D7D4CE", borderRadius: "var(--radius-small)", color: "#242424" }}>
        {step === 0 && "Incoming messages from multiple social channels are normalized into one Express.js event model."}
        {step === 1 && "Confirmed orders enter a single Next.js 14 operations queue with shared TypeScript state transitions."}
        {step === 2 && "Fulfillment packets dispatch via courier integrations (including verified RedX integration work)."}
        {step === 3 && "External delivery updates map back onto one canonical internal lifecycle."}
      </div>
    </div>
  );
}
