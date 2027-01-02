"use client";

import { useState, useRef, useEffect } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { CABINET_EXHIBITS } from "@/data/cabinetData";
import { WORK_ITEMS } from "@/lib/portfolioData";
import { StatusBadge } from "@/components/StatusBadge";
import { ExhibitInteractiveDemo } from "@/components/exhibits/ExhibitInteractiveDemo";

export function CuriosityCabinet() {
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);

  const activeExhibit = openSlug
    ? CABINET_EXHIBITS.find((e) => e.slug === openSlug) ?? null
    : null;
  const activeWork = activeExhibit
    ? WORK_ITEMS.find((w) => w.slug === activeExhibit.slug)
    : null;

  const upperExhibits = CABINET_EXHIBITS.filter((e) => e.bay === "upper");
  const lowerExhibits = CABINET_EXHIBITS.filter((e) => e.bay === "lower");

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

  const hoveredExhibit = hoveredSlug
    ? CABINET_EXHIBITS.find((e) => e.slug === hoveredSlug)
    : null;

  return (
    <div
      className="relative overflow-hidden border"
      style={{
        background: "#F4EFE5",
        borderColor: "#38342F",
        borderRadius: "4px",
        boxShadow: "inset 0 0 0 5px #F4EFE5, inset 0 0 0 6px rgba(56,52,47,0.22)",
      }}
    >
      {/* Cabinet Crown / Cornice Header */}
      <div
        className="flex flex-wrap items-center justify-between gap-4 border-b px-5 py-4 sm:px-8"
        style={{
          background: "#FFFFFF",
          borderColor: "#38342F",
        }}
      >
        <div className="min-w-0">
          <div className="flex items-center gap-2.5">
            <span
              className="inline-block h-2 w-2 rounded-full"
              style={{ background: "#FF5E1F" }}
              aria-hidden="true"
            />
            <p className="technical-label" style={{ color: "#38342F" }}>
              The Curiosity Cabinet · Six Glass Display Bays
            </p>
          </div>
          <p className="mt-1 text-[13.5px]" style={{ color: "var(--color-body)" }}>
            {hoveredExhibit
              ? `${hoveredExhibit.numeral}. ${hoveredExhibit.exhibitTitle} — ${hoveredExhibit.literaryNote}`
              : "Pull any brass drawer below to inspect the apparatus, its architecture, and a working demonstration."}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <span
            className="border px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.08em]"
            style={{
              background: "#F4EFE5",
              borderColor: "#D7D4CE",
              color: "#38342F",
              borderRadius: "2px",
            }}
          >
            {openSlug ? `Inspecting Bay ${activeExhibit?.numeral}` : "Select an Exhibit"}
          </span>
        </div>
      </div>

      {/* Architectural Cabinet Bays — Upper Tier */}
      <div className="space-y-4 p-4 sm:space-y-5 sm:p-7">
        <div className="grid gap-4 md:grid-cols-12 md:gap-5">
          {upperExhibits.map((exhibit) => (
            <CabinetBay
              key={exhibit.slug}
              exhibit={exhibit}
              isOpen={openSlug === exhibit.slug}
              isHovered={hoveredSlug === exhibit.slug}
              spanClass={exhibit.baySpan === "wide" ? "md:col-span-6" : "md:col-span-3"}
              onHover={(s) => setHoveredSlug(s)}
              onOpen={() => openExhibit(exhibit.slug)}
            />
          ))}
        </div>

        {/* Carved Mid-Shelf Brass Moulding Rule */}
        <div className="relative flex items-center gap-3 py-1" aria-hidden="true">
          <div className="h-[2px] flex-1" style={{ background: "#38342F", opacity: 0.7 }} />
          <div
            className="border px-3 py-0.5 font-serif text-[12px] italic"
            style={{
              background: "#F4EFE5",
              borderColor: "#B58B4C",
              color: "#38342F",
            }}
          >
            Collection II · Archival &amp; Exchange Apparatus
          </div>
          <div className="h-[2px] flex-1" style={{ background: "#38342F", opacity: 0.7 }} />
        </div>

        {/* Architectural Cabinet Bays — Lower Tier */}
        <div className="grid gap-4 md:grid-cols-12 md:gap-5">
          {lowerExhibits.map((exhibit) => (
            <CabinetBay
              key={exhibit.slug}
              exhibit={exhibit}
              isOpen={openSlug === exhibit.slug}
              isHovered={hoveredSlug === exhibit.slug}
              spanClass={exhibit.baySpan === "wide" ? "md:col-span-6" : "md:col-span-3"}
              onHover={(s) => setHoveredSlug(s)}
              onOpen={() => openExhibit(exhibit.slug)}
            />
          ))}
        </div>
      </div>

      {/* Opened Exhibit Inspection Stage (Seamless Drawer Reveal) */}
      {activeExhibit && activeWork && (
        <div
          ref={panelRef}
          className="border-t-2 bg-white"
          style={{ borderColor: "#38342F" }}
          role="region"
          aria-label={`Opened exhibit: ${activeExhibit.name}`}
        >
          {/* Exhibit Drawer Header */}
          <div
            className="flex flex-wrap items-center justify-between gap-4 border-b px-5 py-4 sm:px-8"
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
                className="inline-flex h-9 w-9 items-center justify-center border hover:border-[#38342F]"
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
                className="inline-flex h-9 w-9 items-center justify-center border hover:border-[#38342F]"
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
                className="inline-flex h-9 items-center gap-1.5 border px-3 text-[12px] font-semibold hover:border-[#38342F]"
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

          {/* Exhibit Contents Grid */}
          <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-12">
            {/* Left: Large Museum Plate + Optional Real Screenshot */}
            <div className="space-y-4 lg:col-span-6">
              <figure
                className="overflow-hidden border"
                style={{ borderColor: "#D7D4CE", background: "#F4EFE5" }}
              >
                <img
                  src={activeExhibit.imagePath}
                  alt={activeExhibit.plateCaption}
                  className="aspect-[3/2] w-full object-cover"
                />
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
                    className="max-h-[220px] w-full object-contain bg-[#FAF8F4] p-3"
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

            {/* Right: Literary Note + Interactive Apparatus + Real Technical Specs */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-6">
              <div className="space-y-5">
                <p className="type-editorial-intro !text-[18px]">
                  &ldquo;{activeExhibit.literaryNote}&rdquo;
                </p>

                <p className="type-support" style={{ color: "var(--color-body)" }}>
                  {activeWork.shortDescription}
                </p>

                {/* Distinct Interactive Demonstration per Exhibit */}
                <div
                  className="border-t pt-4"
                  style={{ borderColor: "var(--color-border)" }}
                >
                  <p className="technical-label mb-3" style={{ color: "#FF5E1F" }}>
                    Interactive Demonstration · {activeExhibit.interactiveHint}
                  </p>
                  <ExhibitInteractiveDemo slug={activeExhibit.slug} />
                </div>

                {/* Key Engineering Decisions */}
                {activeWork.caseStudy?.decisions?.length ? (
                  <div className="border-t pt-4" style={{ borderColor: "var(--color-border)" }}>
                    <p className="technical-label mb-2" style={{ color: "var(--color-muted)" }}>
                      Verified Engineering Choices
                    </p>
                    <ul className="space-y-1.5 text-[13px]" style={{ color: "var(--color-body)" }}>
                      {activeWork.caseStudy.decisions.slice(0, 2).map((d) => (
                        <li key={d.decision} className="flex gap-2">
                          <span style={{ color: "#FF5E1F" }}>—</span>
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

              <div className="flex flex-wrap items-center gap-6 border-t pt-4" style={{ borderColor: "var(--color-border)" }}>
                <a
                  href="#work"
                  onClick={() => setOpenSlug(null)}
                  className="btn-text"
                >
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

function CabinetBay({
  exhibit,
  isOpen,
  isHovered,
  spanClass,
  onHover,
  onOpen,
}: {
  exhibit: (typeof CABINET_EXHIBITS)[number];
  isOpen: boolean;
  isHovered: boolean;
  spanClass: string;
  onHover: (slug: string | null) => void;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      onMouseEnter={() => onHover(exhibit.slug)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onHover(exhibit.slug)}
      onBlur={() => onHover(null)}
      aria-expanded={isOpen}
      aria-label={`Open Exhibit ${exhibit.numeral}: ${exhibit.name} — ${exhibit.exhibitTitle}`}
      className={`group relative flex flex-col overflow-hidden border text-left transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5E1F] ${spanClass}`}
      style={{
        background: "#FFFFFF",
        borderColor: isOpen ? "#FF5E1F" : isHovered ? "#38342F" : "#D7D4CE",
        borderRadius: "3px",
        boxShadow: isOpen
          ? "0 8px 22px -12px rgba(255,94,31,0.35)"
          : isHovered
          ? "0 10px 24px -14px rgba(56,52,47,0.32)"
          : "0 2px 6px -4px rgba(56,52,47,0.12)",
      }}
    >
      {/* Glass Display Window with Engraved Museum Plate */}
      <div
        className="relative w-full overflow-hidden border-b"
        style={{ borderColor: "#D7D4CE", background: "#F4EFE5" }}
      >
        {/* Subtle inset vitrine frame corners */}
        <span
          className="pointer-events-none absolute top-2 left-2 z-10 h-2.5 w-2.5 border-t border-l"
          style={{ borderColor: isOpen || isHovered ? "#FF5E1F" : "#38342F", opacity: 0.6 }}
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute top-2 right-2 z-10 h-2.5 w-2.5 border-t border-r"
          style={{ borderColor: isOpen || isHovered ? "#FF5E1F" : "#38342F", opacity: 0.6 }}
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute bottom-2 left-2 z-10 h-2.5 w-2.5 border-b border-l"
          style={{ borderColor: isOpen || isHovered ? "#FF5E1F" : "#38342F", opacity: 0.6 }}
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute right-2 bottom-2 z-10 h-2.5 w-2.5 border-r border-b"
          style={{ borderColor: isOpen || isHovered ? "#FF5E1F" : "#38342F", opacity: 0.6 }}
          aria-hidden="true"
        />

        {/* Plate Numeral Tag */}
        <span
          className="absolute top-2.5 left-3.5 z-10 border px-1.5 py-0.5 font-serif text-[11px] font-semibold"
          style={{
            background: "rgba(255,255,255,0.92)",
            borderColor: isOpen ? "#FF5E1F" : "#D7D4CE",
            color: isOpen ? "#FF5E1F" : "#38342F",
          }}
        >
          Exhibit {exhibit.numeral}
        </span>

        <img
          src={exhibit.imagePath}
          alt={exhibit.plateCaption}
          className="aspect-[3/2] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>

      {/* Physical Drawer Front + Brass Label Plate & Pull Handle */}
      <div
        className="flex flex-1 flex-col justify-between gap-2.5 px-4 py-3.5 transition-colors"
        style={{
          background: isOpen ? "#FFF1E9" : "#FAF8F4",
        }}
      >
        <div>
          <p
            className="font-serif text-[12px] italic leading-tight"
            style={{ color: isOpen ? "#FF5E1F" : "#777777" }}
          >
            {exhibit.exhibitTitle}
          </p>
          <p
            className="mt-0.5 text-[16px] font-semibold tracking-[-0.02em]"
            style={{ fontFamily: "var(--font-inter-tight), sans-serif", color: "#242424" }}
          >
            {exhibit.name}
          </p>
        </div>

        {/* Drawer Pull Handle (subtle mechanical response on hover/open) */}
        <div className="flex items-center justify-between pt-1">
          <span
            className="font-mono text-[10px] uppercase tracking-[0.06em]"
            style={{ color: isOpen ? "#FF5E1F" : "#777777" }}
          >
            {isOpen ? "Drawer Open" : "Open Drawer"}
          </span>
          <span
            className="inline-flex h-2.5 w-10 items-center justify-center rounded-full border transition-transform duration-200 group-hover:translate-y-[1px]"
            style={{
              borderColor: "#38342F",
              background: isOpen || isHovered ? "#FF5E1F" : "#B58B4C",
            }}
            aria-hidden="true"
          />
        </div>
      </div>
    </button>
  );
}
