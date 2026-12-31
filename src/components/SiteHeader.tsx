"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";

const ANCHORS = [
  { href: "#work", label: "Work" },
  { href: "#expertise", label: "Expertise" },
  { href: "#about", label: "About" },
  { href: "#recognition", label: "Recognition" },
  { href: "#contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-40 border-b"
      style={{
        height: "var(--header-height)",
        background: "var(--color-background)",
        borderColor: "var(--color-border)",
      }}
    >
      <div className="ds-container flex h-full items-center justify-between">
        <a
          href="#top"
          className="flex items-center gap-2.5 text-[15px] font-semibold"
          style={{ color: "var(--color-ink)", letterSpacing: "-0.02em" }}
        >
          <span
            className="inline-block h-2.5 w-2.5"
            style={{
              background: "var(--color-accent)",
              borderRadius: "var(--radius-small)",
            }}
            aria-hidden="true"
          />
          <span>Dibya Sarothi</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {ANCHORS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="technical-label transition-colors hover:text-[var(--color-accent)]"
              style={{ color: "var(--color-body)" }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center border md:hidden"
          style={{
            borderColor: "var(--color-border-strong)",
            borderRadius: "var(--radius-medium)",
            color: "var(--color-ink)",
          }}
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {open && (
        <nav
          className="border-t px-5 py-4 md:hidden"
          style={{
            background: "var(--color-background)",
            borderColor: "var(--color-border)",
          }}
          aria-label="Mobile"
        >
          <ul className="flex flex-col gap-3">
            {ANCHORS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="technical-label block py-1"
                  style={{ color: "var(--color-ink)" }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
