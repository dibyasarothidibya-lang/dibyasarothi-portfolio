"use client";

import { ArrowUpRight, ShieldCheck } from "lucide-react";

/**
 * Raw email & WhatsApp are intentionally NOT stored in client JS.
 * They are served strictly from /api/protected after Cloudflare Turnstile verification.
 */
export function ScraperFreeContact() {
  return (
    <div className="border-t" style={{ borderColor: "var(--color-border-strong)" }}>
      <a
        href="#verification-gate"
        className="flex items-center justify-between border-b py-4 text-[15px] font-medium transition-colors hover:text-[var(--color-accent)]"
        style={{
          borderColor: "var(--color-border-strong)",
          color: "var(--color-ink)",
        }}
      >
        <span className="flex items-center gap-2.5">
          <ShieldCheck className="h-4 w-4" style={{ color: "var(--color-accent)" }} />
          Email, WhatsApp &amp; Resume PDF (verify to unlock)
        </span>
        <ArrowUpRight className="h-4 w-4" style={{ color: "var(--color-accent)" }} />
      </a>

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
