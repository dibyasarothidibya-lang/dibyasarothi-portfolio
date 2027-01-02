"use client";

import { useState, useRef, useEffect } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { CABINET_EXHIBITS } from "@/data/cabinetData";
import { WORK_ITEMS } from "@/lib/portfolioData";
import { StatusBadge } from "@/components/StatusBadge";
import { ExhibitInteractiveDemo } from "@/components/exhibits/ExhibitInteractiveDemo";
import { CabinetSvg } from "@/components/cabinet/svg/CabinetSvg";
import { ExhibitArtwork } from "@/components/cabinet/svg/ExhibitArtwork";
import { MICROCOPY } from "@/data/sectionCopy";

export function CuriosityCabinet() {
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [secretFound, setSecretFound] = useState(false);
  const [lensActive, setLensActive] = useState(false);
  const [blueprintOpen, setBlueprintOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement | null>(null);

  const activeExhibit = openSlug
    ? CABINET_EXHIBITS.find((e) => e.slug === openSlug) ?? null
    : null;
  const activeWork = activeExhibit
    ? WORK_ITEMS.find((w) => w.slug === activeExhibit.slug)
    : null;

  const hoveredExhibit = hoveredSlug
    ? CABINET_EXHIBITS.find((e) => e.slug === hoveredSlug)
    : null;

  const openExhibit = (slug: string) => {
    setOpenSlug(slug);
    setTimeout(() => {
      panelRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 60);
  };

  const navigateExhibit = (dir: -1 | 1) => {
    const idx = CABINET_EXHIBITS.findIndex((e) => e.slug === (openSlug ?? "mediguard-ai"));
    const nextIdx = (idx + dir + CABINET_EXHIBITS.length) % CABINET_EXHIBITS.length;
    setOpenSlug(CABINET_EXHIBITS[nextIdx].slug);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && openSlug) setOpenSlug(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openSlug]);

  return (
    <div
      className="relative overflow-hidden border"
      style={{
        background: "#F7F6F3",
        borderColor: "#38342F",
        borderRadius: "4px",
      }}
    >
      {/* Top Status & Literary Caption Strip */}
      <div
        className="flex flex-wrap items-center justify-between gap-4 border-b px-5 py-3.5 sm:px-7"
        style={{ background: "#FFFFFF", borderColor: "#E7E5E1" }}
      >
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span
              className="inline-block h-2 w-2 rounded-full"
              style={{ background: "#B89A5E" }}
              aria-hidden="true"
            />
            <p className="technical-label" style={{ color: "#242424" }}>
              {hoveredExhibit
                ? `Drawer ${hoveredExhibit.numeral} · ${hoveredExhibit.exhibitTitle}`
                : "Hand-Crafted Interactive SVG · Six Exhibits"}
            </p>
          </div>
          <p className="mt-0.5 text-[13px]" style={{ color: "var(--color-body)" }}>
            {hoveredExhibit
              ? hoveredExhibit.literaryNote
              : "Hover any drawer to awaken its mechanism. Click to open its compartment."}
          </p>
        </div>

        <span
          className="shrink-0 border px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.08em]"
          style={{
            background: "#F4EFE5",
            borderColor: "#D7D4CE",
            color: "#242424",
            borderRadius: "2px",
          }}
        >
          {openSlug ? `Opened: ${activeExhibit?.name}` : "Cabinet Closed"}
        </span>
      </div>

      {/* Desktop / Tablet: ONE Cohesive Hand-Coded Victorian SVG Cabinet */}
      <div className="hidden md:block">
        <CabinetSvg
          openSlug={openSlug}
          hoveredSlug={hoveredSlug}
          secretFound={secretFound}
          lensActive={lensActive}
          blueprintOpen={blueprintOpen}
          onSelect={openExhibit}
          onHover={setHoveredSlug}
          onToggleSecret={() => setSecretFound((v) => !v)}
          onToggleLens={() => setLensActive((v) => !v)}
          onToggleBlueprint={() => setBlueprintOpen((v) => !v)}
        />
      </div>

      {/* Mobile: Intentionally Redesigned Touch-Friendly Vector Drawer Stack */}
      <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-2 md:hidden">
        {CABINET_EXHIBITS.map((exhibit, idx) => {
          const isOpen = openSlug === exhibit.slug;
          return (
            <button
              key={exhibit.slug}
              type="button"
              onClick={() => openExhibit(exhibit.slug)}
              aria-expanded={isOpen}
              className="flex flex-col overflow-hidden border text-left transition-colors"
              style={{
                background: "#FFFFFF",
                borderColor: isOpen ? "#B89A5E" : "#38342F",
                borderRadius: "3px",
              }}
            >
              <div
                className="w-full border-b p-2"
                style={{ background: "#F4EFE5", borderColor: "#E7E5E1" }}
              >
                <svg
                  viewBox="0 0 220 136"
                  className="h-auto w-full"
                  role="img"
                  aria-label={exhibit.plateCaption}
                >
                  <ExhibitArtwork slug={exhibit.slug} active={isOpen} />
                </svg>
              </div>
              <div
                className="flex items-center justify-between gap-2 px-3.5 py-3"
                style={{ background: isOpen ? "#F7F1E5" : "#F7F6F3" }}
              >
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.06em]" style={{ color: isOpen ? "#B89A5E" : "#8C8780" }}>
                    Drawer 0{idx + 1} · {exhibit.numeral}
                  </span>
                  <p className="text-[15px] font-semibold" style={{ color: "#242424" }}>
                    {exhibit.name}
                  </p>
                </div>
                <span
                  className="inline-flex h-2.5 w-8 shrink-0 rounded-full border"
                  style={{
                    borderColor: "#242424",
                    background: isOpen ? "#B89A5E" : "#B58B4C",
                  }}
                  aria-hidden="true"
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* Magnifying Glass Annotation Reveal */}
      {lensActive && (
        <div
          className="cab-panel-reveal flex flex-wrap items-center justify-between gap-3 border-t px-5 py-3.5 sm:px-7"
          style={{ background: "#FAF8F4", borderColor: "#D7D4CE" }}
        >
          <p className="text-[13px]" style={{ color: "#242424" }}>
            <span className="mr-2 font-mono text-[10px] uppercase tracking-[0.08em]" style={{ color: "#B89A5E" }}>
              Inspector&apos;s Note
            </span>
            Every apparatus in this cabinet shares one engineering principle: validate state deterministically before trusting downstream output.
          </p>
          <button
            type="button"
            onClick={() => setLensActive(false)}
            className="font-mono text-[11px] uppercase tracking-[0.06em] underline"
            style={{ color: "#242424" }}
          >
            Set down
          </button>
        </div>
      )}

      {/* Rolled Blueprint Architectural Schematic Reveal */}
      {blueprintOpen && (
        <div
          className="cab-panel-reveal border-t px-5 py-5 sm:px-7"
          style={{ background: "#FFFFFF", borderColor: "#38342F" }}
        >
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3">
            <p className="technical-label" style={{ color: "#B89A5E" }}>
              Unrolled Blueprint · Recurring Three-Layer Architecture Pattern
            </p>
            <button
              type="button"
              onClick={() => setBlueprintOpen(false)}
              className="font-mono text-[11px] uppercase tracking-[0.06em] underline"
              style={{ color: "#242424" }}
            >
              Roll up
            </button>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="border p-3.5" style={{ background: "#F4EFE5", borderColor: "#D7D4CE" }}>
              <p className="font-mono text-[10px] uppercase tracking-[0.08em]" style={{ color: "#8C8780" }}>Layer 01</p>
              <p className="mt-1 text-[14px] font-semibold" style={{ color: "#242424" }}>Strict Intake &amp; Auth</p>
              <p className="mt-1 text-[12.5px]" style={{ color: "#505050" }}>
                Schema validation, Argon2id / JWT / Firebase auth, rate limits, and client-side checks.
              </p>
            </div>
            <div className="border p-3.5" style={{ background: "#F7F1E5", borderColor: "#B89A5E" }}>
              <p className="font-mono text-[10px] uppercase tracking-[0.08em]" style={{ color: "#B89A5E" }}>Layer 02</p>
              <p className="mt-1 text-[14px] font-semibold" style={{ color: "#242424" }}>Deterministic Boundary</p>
              <p className="mt-1 text-[12.5px]" style={{ color: "#505050" }}>
                PostgreSQL RLS, DGDA/openFDA lookup, Decimal ledger locks, and explicit unconfigured states.
              </p>
            </div>
            <div className="border p-3.5" style={{ background: "#F4EFE5", borderColor: "#D7D4CE" }}>
              <p className="font-mono text-[10px] uppercase tracking-[0.08em]" style={{ color: "#8C8780" }}>Layer 03</p>
              <p className="mt-1 text-[14px] font-semibold" style={{ color: "#242424" }}>Async &amp; Guarded Output</p>
              <p className="mt-1 text-[12.5px]" style={{ color: "#505050" }}>
                ARQ/JobWorker background execution, Corrective RAG, and schema-checked responses.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Secret Plinth Keyhole Discovery Reveal */}
      {secretFound && (
        <div
          className="flex flex-wrap items-center justify-between gap-3 border-t px-5 py-3.5 sm:px-7"
          style={{ background: "#F7F1E5", borderColor: "#B89A5E" }}
        >
          <p className="font-serif text-[15px] italic" style={{ color: "#242424" }}>
            <span className="mr-2 font-mono text-[10px] not-italic uppercase tracking-[0.08em]" style={{ color: "#B89A5E" }}>
              Hidden Plinth Compartment
            </span>
            &ldquo;{MICROCOPY.easterEgg}&rdquo;
          </p>
          <button
            type="button"
            onClick={() => setSecretFound(false)}
            className="font-mono text-[11px] uppercase tracking-[0.06em] underline"
            style={{ color: "#242424" }}
          >
            Re-seal
          </button>
        </div>
      )}

      {/* Opened Exhibit Inspection Drawer Panel */}
      {activeExhibit && activeWork && (
        <div
          ref={panelRef}
          className="cab-panel-reveal border-t-2 bg-white"
          style={{ borderColor: "#38342F" }}
          role="region"
          aria-label={`Opened exhibit: ${activeExhibit.name}`}
        >
          <div
            className="flex flex-wrap items-center justify-between gap-4 border-b px-5 py-4 sm:px-7"
            style={{ borderColor: "var(--color-border)", background: "#FAF8F4" }}
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em]"
                  style={{ color: activeExhibit.accentHex }}
                >
                  Exhibit {activeExhibit.numeral} · {activeExhibit.exhibitTitle}
                </span>
                <StatusBadge status={activeWork.status} />
                {activeWork.visibility === "Private" && (
                  <span className="ds-tag">Private Repository</span>
                )}
              </div>
              <h3 className="type-editorial-heading !text-[30px] mt-1">
                {activeExhibit.name}
              </h3>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => navigateExhibit(-1)}
                aria-label="Previous exhibit"
                className="inline-flex h-9 w-9 items-center justify-center border hover:border-[#242424]"
                style={{
                  borderColor: "var(--color-border-strong)",
                  borderRadius: "var(--radius-small)",
                  background: "#FFFFFF",
                }}
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => navigateExhibit(1)}
                aria-label="Next exhibit"
                className="inline-flex h-9 w-9 items-center justify-center border hover:border-[#242424]"
                style={{
                  borderColor: "var(--color-border-strong)",
                  borderRadius: "var(--radius-small)",
                  background: "#FFFFFF",
                }}
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setOpenSlug(null)}
                aria-label="Close exhibit and return to cabinet"
                className="inline-flex h-9 items-center gap-1.5 border px-3 text-[12px] font-semibold hover:border-[#242424]"
                style={{
                  borderColor: "var(--color-border-strong)",
                  borderRadius: "var(--radius-small)",
                  background: "#FFFFFF",
                  color: "#242424",
                }}
              >
                <X className="h-3.5 w-3.5" /> Close drawer
              </button>
            </div>
          </div>

          <div className="grid gap-8 p-5 sm:p-7 lg:grid-cols-12">
            {/* Left: Crisp Enlarged Vector Plate + Genuine Product Screenshot Evidence */}
            <div className="space-y-4 lg:col-span-6">
              <figure
                className="overflow-hidden border"
                style={{ borderColor: "#D7D4CE", background: "#F4EFE5" }}
              >
                <div className="p-4">
                  <svg
                    viewBox="0 0 220 136"
                    className="h-auto w-full"
                    role="img"
                    aria-label={activeExhibit.plateCaption}
                  >
                    <ExhibitArtwork slug={activeExhibit.slug} active={true} />
                  </svg>
                </div>
                <figcaption
                  className="border-t px-4 py-2.5 font-serif text-[13px] italic"
                  style={{ borderColor: "#D7D4CE", color: "#505050", background: "#FAF8F4" }}
                >
                  {activeExhibit.plateCaption}
                </figcaption>
              </figure>

              {activeExhibit.screenshotPath && (
                <figure
                  className="overflow-hidden border"
                  style={{ borderColor: "var(--color-border)", background: "#FFFFFF" }}
                >
                  <img
                    src={activeExhibit.screenshotPath}
                    alt={activeExhibit.screenshotCaption ?? activeExhibit.name}
                    className="max-h-[220px] w-full bg-[#FAF8F4] object-contain p-3"
                  />
                  <figcaption
                    className="border-t px-4 py-2 text-[12px]"
                    style={{ borderColor: "var(--color-border)", color: "var(--color-muted)" }}
                  >
                    {activeExhibit.screenshotCaption}
                  </figcaption>
                </figure>
              )}
            </div>

            {/* Right: Literary Note + Interactive Demonstration + Verified Technical Details */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-6">
              <div className="space-y-5">
                <p className="type-editorial-intro !text-[18px]">
                  &ldquo;{activeExhibit.literaryNote}&rdquo;
                </p>

                <p className="type-support" style={{ color: "var(--color-body)" }}>
                  {activeWork.shortDescription}
                </p>

                <div className="border-t pt-4" style={{ borderColor: "var(--color-border)" }}>
                  <p className="technical-label mb-3" style={{ color: "#B89A5E" }}>
                    Interactive Demonstration · {activeExhibit.interactiveHint}
                  </p>
                  <ExhibitInteractiveDemo slug={activeExhibit.slug} />
                </div>

                {activeWork.caseStudy?.decisions?.length ? (
                  <div className="border-t pt-4" style={{ borderColor: "var(--color-border)" }}>
                    <p className="technical-label mb-2" style={{ color: "var(--color-muted)" }}>
                      Verified Engineering Choices
                    </p>
                    <ul className="space-y-1.5 text-[13px]" style={{ color: "var(--color-body)" }}>
                      {activeWork.caseStudy.decisions.slice(0, 2).map((d) => (
                        <li key={d.decision} className="flex gap-2">
                          <span style={{ color: "#B89A5E" }}>—</span>
                          <span>
                            <strong style={{ color: "var(--color-ink)" }}>{d.decision}:</strong>{" "}
                            {d.rationale}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                <div className="flex flex-wrap gap-1.5">
                  {activeWork.technologies.map((tech) => (
                    <span key={tech} className="ds-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div
                className="flex flex-wrap items-center gap-6 border-t pt-4"
                style={{ borderColor: "var(--color-border)" }}
              >
                <a href="#work" onClick={() => setOpenSlug(null)} className="btn-text">
                  Full archive dossier <ArrowUpRight className="btn-arrow h-3.5 w-3.5" />
                </a>
                {activeWork.liveUrl && (
                  <a
                    href={activeWork.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-text"
                  >
                    Live Demonstration <ArrowUpRight className="btn-arrow h-3.5 w-3.5" />
                  </a>
                )}
                {activeWork.repoUrl && (
                  <a
                    href={activeWork.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-text"
                  >
                    Examine Blueprints (GitHub) <ArrowUpRight className="btn-arrow h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
