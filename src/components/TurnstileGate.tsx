"use client";

import { useState, useEffect, useRef, createContext, useContext } from "react";
import { ShieldCheck, Loader2, AlertCircle, ArrowUpRight, FileText, Copy, Check, Mail } from "lucide-react";

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          theme?: "light" | "dark" | "auto";
          callback: (token: string) => void;
          "error-callback"?: () => void;
          "expired-callback"?: () => void;
        }
      ) => string;
      reset: (widgetId: string) => void;
    };
  }
}

export interface ProtectedData {
  email: string;
  whatsapp: string;
  whatsappDigits: string;
  academics: { label: string; score: string; detail: string }[];
  resumeUrl: string;
  documents: { url: string; caption: string }[];
}

interface GateContextValue {
  data: ProtectedData | null;
  status: "checking" | "locked" | "verifying" | "verified" | "error";
  error: string | null;
  requestUnlock: () => void;
}

const GateContext = createContext<GateContextValue>({
  data: null,
  status: "locked",
  error: null,
  requestUnlock: () => {},
});

export function useProtectedGate() {
  return useContext(GateContext);
}

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "";

export function ProtectedDataProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<ProtectedData | null>(null);
  const [status, setStatus] = useState<GateContextValue["status"]>("checking");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch(`${API_BASE}/api/protected`, { credentials: "include" })
      .then(async (res) => {
        if (!active) return;
        if (res.ok) {
          const json = (await res.json()) as ProtectedData;
          setData(json);
          setStatus("verified");
        } else {
          setStatus("locked");
        }
      })
      .catch(() => {
        if (active) setStatus("locked");
      });
    return () => {
      active = false;
    };
  }, []);

  const requestUnlock = () => {
    const el = document.getElementById("verification-gate");
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
    el?.focus();
  };

  return (
    <GateContext.Provider value={{ data, status, error, requestUnlock }}>
      {children}
      <span className="sr-only" aria-live="polite">
        {status === "verified" ? "Protected records unlocked." : ""}
      </span>
    </GateContext.Provider>
  );
}

export function TurnstileVerificationCard() {
  const { data, status } = useProtectedGate();
  const [localStatus, setLocalStatus] = useState<"idle" | "verifying" | "error">("idle");
  const [localError, setLocalError] = useState<string | null>(null);
  const [verifiedData, setVerifiedData] = useState<ProtectedData | null>(null);
  const widgetRef = useRef<HTMLDivElement | null>(null);
  const widgetIdRef = useRef<string | null>(null);
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";

  const activeData = data ?? verifiedData;

  useEffect(() => {
    if (activeData || !siteKey || !widgetRef.current) return;

    const renderWidget = () => {
      if (!window.turnstile || !widgetRef.current || widgetIdRef.current) return;
      widgetIdRef.current = window.turnstile.render(widgetRef.current, {
        sitekey: siteKey,
        theme: "light",
        callback: async (token: string) => {
          setLocalStatus("verifying");
          setLocalError(null);
          try {
            const res = await fetch(`${API_BASE}/api/verify`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              credentials: "include",
              body: JSON.stringify({ token }),
            });
            const body = await res.json();
            if (!res.ok) {
              setLocalStatus("error");
              setLocalError(body.error || "Verification failed. Please try again.");
              if (widgetIdRef.current) window.turnstile?.reset(widgetIdRef.current);
              return;
            }
            setVerifiedData(body.data as ProtectedData);
            setLocalStatus("idle");
          } catch {
            setLocalStatus("error");
            setLocalError("Network error while verifying. Please retry.");
          }
        },
        "error-callback": () => {
          setLocalStatus("error");
          setLocalError("Verification widget failed to load. Please refresh and retry.");
        },
      });
    };

    if (window.turnstile) {
      renderWidget();
      return;
    }

    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.async = true;
    script.defer = true;
    script.onload = renderWidget;
    document.head.appendChild(script);
  }, [activeData, siteKey]);

  if (activeData) {
    return (
      <div className="space-y-8" aria-live="polite">
        <div
          className="flex flex-wrap items-center justify-between gap-3 border px-5 py-3.5"
          style={{ background: "#F7F1E5", borderColor: "#B89A5E", borderRadius: "4px" }}
        >
          <span className="flex items-center gap-2 text-[14px] font-medium" style={{ color: "#202124" }}>
            <ShieldCheck className="h-4 w-4" style={{ color: "#287A58" }} />
            Human verification complete — protected records unlocked for 30 minutes.
          </span>
          <a
            href={activeData.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary !h-9 !px-4 !text-[12.5px]"
          >
            <FileText className="h-3.5 w-3.5" /> Open Resume (PDF)
          </a>
        </div>

        {/* Academics */}
        <div className="grid gap-5 sm:grid-cols-3">
          {activeData.academics.map((a) => (
            <div
              key={a.label}
              className="border p-6"
              style={{ background: "var(--color-surface)", borderColor: "var(--color-border)", borderRadius: "var(--radius-medium)" }}
            >
              <p className="technical-label" style={{ color: "var(--color-accent)" }}>{a.label}</p>
              <p className="mt-3 text-[40px] leading-none font-semibold" style={{ fontFamily: "var(--font-inter-tight), sans-serif", color: "var(--color-ink)", fontVariantNumeric: "tabular-nums" }}>
                {a.score}
              </p>
              <p className="type-support mt-2" style={{ color: "var(--color-muted)" }}>{a.detail}</p>
            </div>
          ))}
        </div>

        {/* Certificates */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {activeData.documents.map((doc) => (
            <a
              key={doc.url}
              href={doc.url}
              target="_blank"
              rel="noopener noreferrer"
              className="overflow-hidden border bg-white transition-colors hover:border-[#B89A5E]"
              style={{ borderColor: "#E8E6E1", borderRadius: "4px" }}
            >
              <img src={doc.url} alt={doc.caption} className="aspect-[16/10] w-full object-cover" />
              <div className="flex items-center justify-between px-4 py-2.5 text-[13px] font-medium" style={{ color: "#202124" }}>
                <span>{doc.caption}</span>
                <ArrowUpRight className="h-3.5 w-3.5" style={{ color: "#B89A5E" }} />
              </div>
            </a>
          ))}
        </div>

        {/* Contact */}
        <ProtectedContactRows data={activeData} />
      </div>
    );
  }

  return (
    <div
      id="verification-gate"
      tabIndex={-1}
      className="border p-6 sm:p-8"
      style={{ background: "#FAFAF8", borderColor: "#D6C19A", borderRadius: "4px" }}
      aria-live="polite"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-xl">
          <p className="technical-label" style={{ color: "#967542" }}>
            Bot &amp; Scraper Protection
          </p>
          <h3 className="type-subheading mt-2">
            Verify once to unlock contact details, academics, certificates &amp; resume
          </h3>
          <p className="type-support mt-2">
            To prevent automated scraping and AI crawler harvesting, email, WhatsApp, academic results, certificate scans, and the resume PDF are served only after server-side Cloudflare Turnstile verification.
          </p>
        </div>
        <ShieldCheck className="h-6 w-6 shrink-0" style={{ color: "#B89A5E" }} aria-hidden="true" />
      </div>

      <div className="mt-5 min-h-[68px]">
        {!siteKey ? (
          <p className="text-[13.5px]" style={{ color: "#626262" }}>
            Verification is awaiting server configuration (<code>NEXT_PUBLIC_TURNSTILE_SITE_KEY</code> &amp; Firebase Functions secrets).
          </p>
        ) : (
          <div ref={widgetRef} />
        )}
      </div>

      {(status === "checking" || localStatus === "verifying") && (
        <p className="mt-3 flex items-center gap-2 text-[13px]" style={{ color: "#626262" }}>
          <Loader2 className="h-4 w-4 animate-spin" style={{ color: "#B89A5E" }} />
          Verifying with Cloudflare Turnstile…
        </p>
      )}

      {localStatus === "error" && localError && (
        <p role="alert" className="mt-3 flex items-center gap-2 text-[13px]" style={{ color: "#B33A32" }}>
          <AlertCircle className="h-4 w-4" />
          {localError}
        </p>
      )}
    </div>
  );
}

function ProtectedContactRows({ data }: { data: ProtectedData }) {
  const [copied, setCopied] = useState<"email" | "wa" | null>(null);
  const copyText = (text: string, type: "email" | "wa") => {
    navigator.clipboard?.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 1800);
  };

  return (
    <div className="border-t" style={{ borderColor: "#E8E6E1" }}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b py-4" style={{ borderColor: "#E8E6E1" }}>
        <div className="flex items-center gap-2.5 text-[15px] font-medium" style={{ color: "#202124" }}>
          <Mail className="h-4 w-4" style={{ color: "#B89A5E" }} />
          <a href={`mailto:${data.email}`} className="hover:text-[#967542]">{data.email}</a>
        </div>
        <button type="button" onClick={() => copyText(data.email, "email")} className="btn-text">
          {copied === "email" ? <>Copied <Check className="btn-arrow h-3.5 w-3.5" /></> : <>Copy <Copy className="btn-arrow h-3.5 w-3.5" /></>}
        </button>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b py-4" style={{ borderColor: "#E8E6E1" }}>
        <div className="flex items-center gap-2.5 text-[15px] font-medium" style={{ color: "#202124" }}>
          <span className="technical-label" style={{ color: "#B89A5E" }}>WA</span>
          <a href={`https://wa.me/${data.whatsappDigits}`} target="_blank" rel="noopener noreferrer" className="hover:text-[#967542]">
            {data.whatsapp}
          </a>
        </div>
        <button type="button" onClick={() => copyText(`+${data.whatsappDigits}`, "wa")} className="btn-text">
          {copied === "wa" ? <>Copied <Check className="btn-arrow h-3.5 w-3.5" /></> : <>Copy <Copy className="btn-arrow h-3.5 w-3.5" /></>}
        </button>
      </div>
    </div>
  );
}
