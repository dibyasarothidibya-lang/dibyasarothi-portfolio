"use client";

import { useState } from "react";
import { Mail, ArrowUpRight, Copy, Check } from "lucide-react";

// Assembled only on user click so raw email & phone never appear in static HTML
const EMAIL_PARTS = ["dibyasarothidibya", "@", "gmail", ".", "com"];
const WA_PARTS = ["880", "1704", "909232"];

export function ScraperFreeContact() {
  const [email, setEmail] = useState<string | null>(null);
  const [wa, setWa] = useState<string | null>(null);
  const [copied, setCopied] = useState<"email" | "wa" | null>(null);

  const revealEmail = () => setEmail(EMAIL_PARTS.join(""));
  const revealWa = () => setWa(WA_PARTS.join(""));

  const copyText = (text: string, type: "email" | "wa") => {
    navigator.clipboard?.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 1800);
  };

  return (
    <div className="border-t" style={{ borderColor: "var(--color-border-strong)" }}>
      {/* Email row */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 border-b py-4"
        style={{ borderColor: "var(--color-border-strong)" }}
      >
        <div className="flex items-center gap-2.5 text-[15px] font-medium" style={{ color: "var(--color-ink)" }}>
          <Mail className="h-4 w-4" style={{ color: "var(--color-accent)" }} />
          {email ? (
            <a href={`mailto:${email}`} className="hover:text-[var(--color-accent)]">
              {email}
            </a>
          ) : (
            <span style={{ color: "var(--color-muted)" }}>Email hidden from scrapers</span>
          )}
        </div>
        <div className="flex items-center gap-3">
          {email ? (
            <button
              type="button"
              onClick={() => copyText(email, "email")}
              className="btn-text"
            >
              {copied === "email" ? (
                <>
                  Copied <Check className="btn-arrow h-3.5 w-3.5" />
                </>
              ) : (
                <>
                  Copy <Copy className="btn-arrow h-3.5 w-3.5" />
                </>
              )}
            </button>
          ) : (
            <button type="button" onClick={revealEmail} className="btn-text">
              Reveal email <ArrowUpRight className="btn-arrow h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* WhatsApp row */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 border-b py-4"
        style={{ borderColor: "var(--color-border-strong)" }}
      >
        <div className="flex items-center gap-2.5 text-[15px] font-medium" style={{ color: "var(--color-ink)" }}>
          <span className="technical-label" style={{ color: "var(--color-accent)" }}>WA</span>
          {wa ? (
            <a
              href={`https://wa.me/${wa}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--color-accent)]"
              style={{ fontVariantNumeric: "tabular-nums" }}
            >
              +880 1704 909232
            </a>
          ) : (
            <span style={{ color: "var(--color-muted)" }}>WhatsApp hidden from scrapers</span>
          )}
        </div>
        <div className="flex items-center gap-3">
          {wa ? (
            <button
              type="button"
              onClick={() => copyText(`+${wa}`, "wa")}
              className="btn-text"
            >
              {copied === "wa" ? (
                <>
                  Copied <Check className="btn-arrow h-3.5 w-3.5" />
                </>
              ) : (
                <>
                  Copy <Copy className="btn-arrow h-3.5 w-3.5" />
                </>
              )}
            </button>
          ) : (
            <button type="button" onClick={revealWa} className="btn-text">
              Reveal WhatsApp <ArrowUpRight className="btn-arrow h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      <a
        href="https://www.linkedin.com/in/dibya-sarothi-simanta-b1a82235a/"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-between border-b py-4 text-[15px] font-medium transition-colors hover:text-[var(--color-accent)]"
        style={{
          borderColor: "var(--color-border-strong)",
          color: "var(--color-ink)",
        }}
      >
        <span>LinkedIn</span>
        <ArrowUpRight className="h-4 w-4" style={{ color: "var(--color-accent)" }} />
      </a>
      <a
        href="https://github.com/dibyasarothidibya-lang"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-between border-b py-4 text-[15px] font-medium transition-colors hover:text-[var(--color-accent)]"
        style={{
          borderColor: "var(--color-border-strong)",
          color: "var(--color-ink)",
        }}
      >
        <span>GitHub</span>
        <ArrowUpRight className="h-4 w-4" style={{ color: "var(--color-accent)" }} />
      </a>
    </div>
  );
}
