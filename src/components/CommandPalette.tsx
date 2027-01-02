"use client";

import { useEffect, useState, useMemo } from "react";
import { Search, X, ArrowRight } from "lucide-react";
import { WORK_ITEMS } from "@/lib/portfolioData";

interface PaletteItem {
  id: string;
  group: "Projects" | "Sections" | "Certificates";
  label: string;
  meta: string;
  href: string;
}

const STATIC_ITEMS: PaletteItem[] = [
  { id: "sec-work", group: "Sections", label: "Engineering Work", meta: "#work", href: "#work" },
  { id: "sec-mg", group: "Sections", label: "MediGuard AI Interactive Flow", meta: "#mediguard", href: "#mediguard" },
  { id: "sec-principles", group: "Sections", label: "Engineering Principles", meta: "#principles", href: "#principles" },
  { id: "sec-recognition", group: "Sections", label: "Recognition & Credentials", meta: "#recognition", href: "#recognition" },
  { id: "sec-contact", group: "Sections", label: "Contact (Scraper-Free)", meta: "#contact", href: "#contact" },
  { id: "cert-cc", group: "Certificates", label: "CloudCamp 2026 Certificate", meta: "Idea to Unicorn", href: "#recognition" },
  { id: "cert-bncc", group: "Certificates", label: "BNCC Senior Sergeant Certificate", meta: "Dhaka Collegiate School", href: "#recognition" },
  { id: "cert-udemy", group: "Certificates", label: "Udemy · 100 Days of Code", meta: "Sept. 20, 2026", href: "#recognition" },
  { id: "cert-ml", group: "Certificates", label: "Coursera · Supervised Machine Learning", meta: "Oct 1, 2026", href: "#recognition" },
];

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const items = useMemo<PaletteItem[]>(() => {
    const proj: PaletteItem[] = WORK_ITEMS.map((w) => ({
      id: `proj-${w.slug}`,
      group: "Projects",
      label: w.name,
      meta: `${w.visibility} · ${w.status}`,
      href: w.slug === "mediguard-ai" ? "#mediguard" : "#work",
    }));
    const all = [...proj, ...STATIC_ITEMS];
    if (!query.trim()) return all;
    const q = query.toLowerCase();
    return all.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        i.meta.toLowerCase().includes(q) ||
        i.group.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="hidden items-center gap-2 border px-2.5 py-1.5 text-[12px] font-medium transition-colors hover:border-[var(--color-ink)] sm:inline-flex"
        style={{
          borderColor: "var(--color-border-strong)",
          borderRadius: "var(--radius-small)",
          color: "var(--color-muted)",
          background: "var(--color-surface)",
        }}
        aria-label="Open command palette"
      >
        <Search className="h-3.5 w-3.5" />
        <span>Jump</span>
        <kbd className="text-[10.5px] font-semibold">⌘K</kbd>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 p-4 pt-20"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-lg overflow-hidden border"
            style={{
              background: "var(--color-background)",
              borderColor: "var(--color-border-strong)",
              borderRadius: "var(--radius-medium)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="flex items-center gap-3 border-b px-4 py-3"
              style={{ borderColor: "var(--color-border)" }}
            >
              <Search className="h-4 w-4 shrink-0" style={{ color: "var(--color-muted)" }} />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a project, section, or certificate..."
                className="w-full bg-transparent text-[14.5px] outline-none"
                style={{ color: "var(--color-ink)" }}
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close command palette"
                style={{ color: "var(--color-muted)" }}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <ul className="max-h-80 overflow-y-auto divide-y" style={{ borderColor: "var(--color-border)" }}>
              {items.length === 0 ? (
                <li className="px-4 py-6 text-center text-[13.5px]" style={{ color: "var(--color-muted)" }}>
                  No matching items.
                </li>
              ) : (
                items.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={() => {
                        setOpen(false);
                        setQuery("");
                      }}
                      className="flex items-center justify-between px-4 py-3 text-[14px] transition-colors hover:bg-[var(--color-surface)]"
                    >
                      <div>
                        <span className="font-medium" style={{ color: "var(--color-ink)" }}>
                          {item.label}
                        </span>
                        <span className="ml-2 text-[12px]" style={{ color: "var(--color-muted)" }}>
                          {item.group} · {item.meta}
                        </span>
                      </div>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0" style={{ color: "var(--color-accent)" }} />
                    </a>
                  </li>
                ))
              )}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
