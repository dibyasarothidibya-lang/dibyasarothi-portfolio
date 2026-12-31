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
    <header className="sticky top-0 z-40 border-b border-[#e5e2dc] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a
          href="#top"
          className="flex items-center gap-2.5 text-[15px] font-semibold tracking-tight text-[#111110]"
        >
          <span
            className="inline-block h-2.5 w-2.5 bg-[#e56a17]"
            aria-hidden="true"
          />
          <span>Dibya Sarothi</span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {ANCHORS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono-tech text-[11.5px] uppercase tracking-[0.12em] text-[#5e5c56] transition-colors hover:text-[#111110]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="inline-flex h-9 w-9 items-center justify-center border border-[#e5e2dc] text-[#111110] md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {open && (
        <nav
          className="border-t border-[#e5e2dc] bg-white px-6 py-4 md:hidden"
          aria-label="Mobile"
        >
          <ul className="flex flex-col gap-3">
            {ANCHORS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="font-mono-tech block py-1 text-[12.5px] uppercase tracking-[0.12em] text-[#4a4945] hover:text-[#e56a17]"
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
