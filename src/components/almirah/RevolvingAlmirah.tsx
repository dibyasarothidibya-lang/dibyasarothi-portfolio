"use client";

import { useState, useRef, useEffect } from "react";
import { ArrowUpRight, RotateCcw, RotateCw, X, ChevronLeft, ChevronRight } from "lucide-react";
import { WORK_ITEMS, type WorkItem } from "@/lib/portfolioData";
import { CABINET_EXHIBITS } from "@/data/cabinetData";
import { ExhibitArtwork } from "@/components/cabinet/svg/ExhibitArtwork";
import { ExhibitInteractiveDemo } from "@/components/exhibits/ExhibitInteractiveDemo";
import { StatusBadge } from "@/components/StatusBadge";
import { AlmirahCrown, AlmirahPlinth } from "@/components/almirah/AlmirahOrnament";
import { MICROCOPY } from "@/data/sectionCopy";

interface FaceDef {
  id: number;
  numeral: string;
  name: string;
  subtitle: string;
  description: string;
  slugs: string[];
  kind: "exhibits" | "artwork" | "pythagoras";
}

const FACES: FaceDef[] = [
  {
    id: 0,
    numeral: "I",
    name: "Stella",
    subtitle: "Flagships",
    description: "Core flagship engineering systems built with deterministic verification and tenant isolation.",
    slugs: ["mediguard-ai", "admind", "voiceops"],
    kind: "exhibits",
  },
  {
    id: 1,
    numeral: "II",
    name: "Shaka",
    subtitle: "Main Systems",
    description: "Multi-tenant extraction pipelines, Django 5.1 financial ledgers, and commerce dispatch.",
    slugs: ["data-harbour", "clientforge", "omnios"],
    kind: "exhibits",
  },
  {
    id: 2,
    numeral: "III",
    name: "Lilith",
    subtitle: "Automation & Bots",
    description: "Automated trackers, booking bots, data entry automation, and reliability reconciliation.",
    slugs: ["flight-deal-finder", "data-entry-automation", "gym-booking-bot", "primus"],
    kind: "artwork",
  },
  {
    id: 3,
    numeral: "IV",
    name: "Pythagoras",
    subtitle: "Archive & The Rest",
    description: "Civic transit mapping, game engineering, editorial apps, and the complete 16-project ledger.",
    slugs: ["bhara-koto", "ashenfall", "quizzler", "clean-blog", "personal-site", "french-cards"],
    kind: "pythagoras",
  },
];

export function RevolvingAlmirah() {
  // angle rotates continuously in 90deg increments: 0=Stella, -90=Shaka, -180=Lilith, -270=Pythagoras
  const [angle, setAngle] = useState(0);
  const [isTurning, setIsTurning] = useState(false);
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [secretFound, setSecretFound] = useState(false);
  const [showFullLedger, setShowFullLedger] = useState(false);
  const [ledgerFilter, setLedgerFilter] = useState<"All" | "Public" | "Private">("All");

  const swipeStartX = useRef<number | null>(null);
  const detailRef = useRef<HTMLDivElement | null>(null);

  // Normalize active face index from current angle
  const faceIdx = ((-Math.round(angle / 90)) % 4 + 4) % 4;
  const activeFace = FACES[faceIdx];

  const selectedWork: WorkItem | null = selectedSlug
    ? WORK_ITEMS.find((w) => w.slug === selectedSlug) ?? null
    : null;
  const selectedExhibit = selectedSlug
    ? CABINET_EXHIBITS.find((e) => e.slug === selectedSlug) ?? null
    : null;

  const rotateBy = (deltaSteps: number) => {
    if (isTurning || deltaSteps === 0) return;
    setIsTurning(true);
    setAngle((a) => a + deltaSteps * 90);
    setTimeout(() => setIsTurning(false), 940);
  };

  // Turn Right = clockwise around Y (next face moves from right to front -> -90deg)
  const turnRight = () => rotateBy(-1);
  // Turn Left = counterclockwise (+90deg)
  const turnLeft = () => rotateBy(1);

  const rotateToFace = (targetIdx: number) => {
    if (isTurning || targetIdx === faceIdx) return;
    let diff = targetIdx - faceIdx;
    if (diff > 2) diff -= 4;
    if (diff < -2) diff += 4;
    rotateBy(-diff);
  };

  const openProject = (slug: string) => {
    setSelectedSlug(slug);
    setTimeout(() => {
      detailRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 80);
  };

  const stepProject = (dir: -1 | 1) => {
    const idx = WORK_ITEMS.findIndex((w) => w.slug === (selectedSlug ?? WORK_ITEMS[0].slug));
    setSelectedSlug(WORK_ITEMS[(idx + dir + WORK_ITEMS.length) % WORK_ITEMS.length].slug);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && selectedSlug) setSelectedSlug(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedSlug]);

  const handleTouchStart = (e: React.TouchEvent) => {
    swipeStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (swipeStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - swipeStartX.current;
    swipeStartX.current = null;
    if (Math.abs(dx) > 48) {
      if (dx < 0) turnRight();
      else turnLeft();
    }
  };

  const ledgerItems =
    ledgerFilter === "All"
      ? WORK_ITEMS
      : WORK_ITEMS.filter((w) => w.visibility === ledgerFilter);

  return (
    <div id="almirah" className="scroll-mt-20">
      {/* Turn Controls & Four Face Indicators */}
      <div className="mb-5 flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
        <div
          className="flex flex-wrap items-center justify-center gap-1.5"
          role="tablist"
          aria-label="Vegapunk's Drawers faces"
        >
          {FACES.map((f) => {
            const active = f.id === faceIdx;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => rotateToFace(f.id)}
                className="border px-3 py-1.5 text-[12px] font-medium transition-colors"
                style={{
                  borderRadius: "var(--radius-small)",
                  borderColor: active ? "#3A261A" : "var(--color-border-strong)",
                  background: active ? "#3A261A" : "#FFFFFF",
                  color: active ? "#F4EFE5" : "var(--color-body)",
                }}
              >
                {f.numeral} · {f.name}
              </button>
            );
          })}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={turnLeft}
            disabled={isTurning}
            aria-label="Turn almirah left"
            className="btn-secondary !h-9 !px-3.5 !text-[12.5px] disabled:opacity-60"
          >
            <RotateCcw className="h-3.5 w-3.5" style={{ color: "#FF5E1F" }} />
            Turn Left
          </button>
          <button
            type="button"
            onClick={turnRight}
            disabled={isTurning}
            aria-label="Turn almirah right"
            className="btn-primary !h-9 !px-3.5 !text-[12.5px] disabled:opacity-60"
          >
            Turn Right
            <RotateCw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Ornate Indo-Victorian Crown Crest */}
      <AlmirahCrown
        activeFaceName={activeFace.name}
        activeFaceSubtitle={activeFace.subtitle}
        rotationAngle={angle}
      />

      {/* True Physical 3D Four-Sided Revolving Almirah Stage */}
      <div
        className="almirah-stage relative mx-auto overflow-x-clip py-2"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") turnRight();
          if (e.key === "ArrowLeft") turnLeft();
        }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        aria-label="Revolving four-sided almirah — use left and right arrows or buttons to turn"
        style={{ outline: "none" }}
      >
        <div
          className="almirah-prism"
          style={{
            transform: `translateZ(calc(var(--almirah-z) * -1)) rotateY(${angle}deg)`,
          }}
        >
          {FACES.map((face) => (
            <div
              key={face.id}
              className={`almirah-face almirah-face-${face.id} flex flex-col justify-between p-4 sm:p-6`}
              aria-hidden={face.id !== faceIdx}
              style={{ pointerEvents: face.id === faceIdx ? "auto" : "none" }}
            >
              {/* Carved Face Header */}
              <div
                className="mb-3 flex flex-wrap items-baseline justify-between gap-2 border-b pb-2.5"
                style={{ borderColor: "rgba(196, 154, 77, 0.45)" }}
              >
                <div>
                  <span
                    className="font-mono text-[10px] uppercase tracking-[0.1em]"
                    style={{ color: "#C49A4D" }}
                  >
                    Face {face.numeral} of IV · {face.subtitle}
                  </span>
                  <h3
                    className="font-serif text-[26px] font-medium leading-tight"
                    style={{ color: "#F4EFE5" }}
                  >
                    {face.name}
                  </h3>
                </div>
                <p
                  className="max-w-xs text-[12px] leading-snug"
                  style={{ color: "#D9CEC0" }}
                >
                  {face.description}
                </p>
              </div>

              {/* Face Contents */}
              {face.kind === "exhibits" && (
                <div className="grid flex-1 gap-3.5 sm:grid-cols-3">
                  {face.slugs.map((slug, idx) => {
                    const exhibit = CABINET_EXHIBITS.find((e) => e.slug === slug)!;
                    const work = WORK_ITEMS.find((w) => w.slug === slug)!;
                    const isSelected = selectedSlug === slug;
                    const isHovered = hoveredSlug === slug;

                    return (
                      <button
                        key={slug}
                        type="button"
                        onClick={() => openProject(slug)}
                        onMouseEnter={() => setHoveredSlug(slug)}
                        onMouseLeave={() => setHoveredSlug(null)}
                        className="almirah-bay flex flex-col overflow-hidden border text-left"
                        style={{
                          background: "#F4EFE5",
                          borderColor: isSelected ? "#FF5E1F" : "#C49A4D",
                          borderWidth: isSelected ? "2px" : "1px",
                          borderRadius: "2px",
                        }}
                      >
                        <div className="w-full flex-1 border-b p-2" style={{ background: "#FAF7F1", borderColor: "#D7D4CE" }}>
                          <svg viewBox="0 0 220 136" className="h-full max-h-[165px] w-full" role="img" aria-label={exhibit.plateCaption}>
                            <ExhibitArtwork slug={slug} active={isSelected || isHovered} />
                          </svg>
                        </div>
                        <div className="px-3 py-2.5" style={{ background: isSelected ? "#FFF1E9" : "#F4EFE5" }}>
                          <span className="font-mono text-[9.5px] uppercase tracking-[0.06em]" style={{ color: isSelected ? "#FF5E1F" : "#777777" }}>
                            Drawer {face.numeral}.{idx + 1}
                          </span>
                          <p className="mt-0.5 text-[14.5px] font-semibold leading-tight" style={{ color: "#24160E" }}>
                            {work.name}
                          </p>
                          <div className="mt-2 flex items-center justify-between">
                            <span className="font-mono text-[9px] uppercase" style={{ color: "#505050" }}>
                              {isSelected ? "Opened" : "Open"}
                            </span>
                            <span
                              className="inline-block h-2 w-8 rounded-full border"
                              style={{
                                borderColor: "#24160E",
                                background: isSelected || isHovered ? "#FF5E1F" : "#C49A4D",
                              }}
                              aria-hidden="true"
                            />
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              {face.kind === "artwork" && (
                <div className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-4">
                  {face.slugs.map((slug) => {
                    const work = WORK_ITEMS.find((w) => w.slug === slug);
                    if (!work) return null;
                    const isSelected = selectedSlug === slug;
                    return (
                      <button
                        key={slug}
                        type="button"
                        onClick={() => openProject(slug)}
                        className="almirah-bay flex flex-col overflow-hidden border text-left"
                        style={{
                          background: "#F4EFE5",
                          borderColor: isSelected ? "#FF5E1F" : "#C49A4D",
                          borderRadius: "2px",
                        }}
                      >
                        {work.artwork && (
                          <div className="w-full flex-1 border-b bg-[#FAF7F1] p-2" style={{ borderColor: "#D7D4CE" }}>
                            <img src={work.artwork} alt={work.name} className="h-full max-h-[120px] w-full object-contain" />
                          </div>
                        )}
                        <div className="p-2.5" style={{ background: isSelected ? "#FFF1E9" : "#F4EFE5" }}>
                          <p className="text-[13px] font-semibold leading-tight" style={{ color: "#24160E" }}>
                            {work.name}
                          </p>
                          <p className="mt-1 font-mono text-[9px] uppercase" style={{ color: "#FF5E1F" }}>
                            Inspect →
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              {face.kind === "pythagoras" && (
                <div className="flex flex-1 flex-col gap-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setShowFullLedger((v) => !v)}
                      className="border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.06em]"
                      style={{
                        borderColor: "#C49A4D",
                        background: showFullLedger ? "#FF5E1F" : "#24160E",
                        color: "#F4EFE5",
                      }}
                    >
                      {showFullLedger ? "Show Pythagoras Shelves (6)" : `Open Complete Ledger (${WORK_ITEMS.length})`}
                    </button>
                    {showFullLedger && (
                      <div className="flex gap-1.5">
                        {(["All", "Public", "Private"] as const).map((f) => (
                          <button
                            key={f}
                            type="button"
                            onClick={() => setLedgerFilter(f)}
                            className="border px-2 py-0.5 font-mono text-[9.5px] uppercase"
                            style={{
                              borderColor: ledgerFilter === f ? "#FF5E1F" : "#C49A4D",
                              background: ledgerFilter === f ? "#FF5E1F" : "#24160E",
                              color: "#F4EFE5",
                            }}
                          >
                            {f}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {!showFullLedger ? (
                    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                      {face.slugs.map((slug) => {
                        const work = WORK_ITEMS.find((w) => w.slug === slug);
                        if (!work) return null;
                        const isSelected = selectedSlug === slug;
                        return (
                          <button
                            key={slug}
                            type="button"
                            onClick={() => openProject(slug)}
                            className="almirah-bay flex flex-col justify-between gap-1.5 border p-3 text-left"
                            style={{
                              background: isSelected ? "#FFF1E9" : "#F4EFE5",
                              borderColor: isSelected ? "#FF5E1F" : "#C49A4D",
                              borderRadius: "2px",
                            }}
                          >
                            <div>
                              <p className="text-[13px] font-semibold leading-snug" style={{ color: "#24160E" }}>
                                {work.name}
                              </p>
                              <p className="mt-1 line-clamp-2 text-[11px]" style={{ color: "#505050" }}>
                                {work.shortDescription}
                              </p>
                            </div>
                            <span className="font-mono text-[9px] uppercase" style={{ color: "#FF5E1F" }}>
                              {work.visibility} · Inspect →
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {ledgerItems.map((work) => (
                        <button
                          key={work.slug}
                          type="button"
                          onClick={() => openProject(work.slug)}
                          className="border p-2.5 text-left transition-colors hover:border-[#FF5E1F]"
                          style={{
                            background: selectedSlug === work.slug ? "#FFF1E9" : "#F4EFE5",
                            borderColor: selectedSlug === work.slug ? "#FF5E1F" : "#C49A4D",
                            borderRadius: "2px",
                          }}
                        >
                          <p className="text-[12px] font-semibold leading-tight" style={{ color: "#24160E" }}>
                            {work.name}
                          </p>
                          <p className="mt-0.5 font-mono text-[8.5px] uppercase" style={{ color: "#777777" }}>
                            {work.visibility} · {work.status}
                          </p>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Bottom Walnut Shelf Caption */}
              <div
                className="mt-3 flex items-center justify-between border-t pt-2 font-mono text-[9.5px] uppercase tracking-[0.08em]"
                style={{ borderColor: "rgba(196, 154, 77, 0.35)", color: "#C49A4D" }}
              >
                <span>Click any compartment to open</span>
                <span>Swipe / Arrow Keys to turn</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Ornate Carved Walnut Plinth Pedestal + Hidden Keyhole */}
      <AlmirahPlinth
        secretFound={secretFound}
        onToggleSecret={() => setSecretFound((v) => !v)}
      />

      {secretFound && (
        <div
          className="almirah-panel-open mt-3 flex flex-wrap items-center justify-between gap-3 border px-5 py-3.5"
          style={{ background: "#FFF1E9", borderColor: "#FF5E1F", borderRadius: "3px" }}
        >
          <p className="font-serif text-[15px] italic" style={{ color: "#242424" }}>
            <span className="mr-2 font-mono text-[10px] not-italic uppercase tracking-[0.08em]" style={{ color: "#FF5E1F" }}>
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

      {/* Opened Project Compartment Detail Panel (Remains on the Same Face!) */}
      {selectedWork && (
        <div
          ref={detailRef}
          className="almirah-panel-open mt-6 border-2 bg-white"
          style={{ borderColor: "#3A261A", borderRadius: "3px" }}
          role="region"
          aria-label={`Opened compartment: ${selectedWork.name}`}
        >
          <div
            className="flex flex-wrap items-center justify-between gap-4 border-b px-5 py-4 sm:px-7"
            style={{ borderColor: "#E7E5E1", background: "#FAF8F4" }}
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em]" style={{ color: "#FF5E1F" }}>
                  {selectedExhibit ? `Exhibit ${selectedExhibit.numeral} · ${selectedExhibit.exhibitTitle}` : selectedWork.category}
                </span>
                <StatusBadge status={selectedWork.status} />
                {selectedWork.visibility === "Private" && <span className="ds-tag">Private Repository</span>}
              </div>
              <h4 className="type-editorial-heading !text-[30px] mt-1">{selectedWork.name}</h4>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => stepProject(-1)}
                aria-label="Previous project"
                className="inline-flex h-9 w-9 items-center justify-center border hover:border-[#242424]"
                style={{ borderColor: "#D7D4CE", background: "#FFFFFF", borderRadius: "3px" }}
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => stepProject(1)}
                aria-label="Next project"
                className="inline-flex h-9 w-9 items-center justify-center border hover:border-[#242424]"
                style={{ borderColor: "#D7D4CE", background: "#FFFFFF", borderRadius: "3px" }}
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setSelectedSlug(null)}
                aria-label="Close compartment"
                className="inline-flex h-9 items-center gap-1.5 border px-3 text-[12px] font-semibold hover:border-[#242424]"
                style={{ borderColor: "#D7D4CE", background: "#FFFFFF", color: "#242424", borderRadius: "3px" }}
              >
                <X className="h-3.5 w-3.5" /> Close drawer
              </button>
            </div>
          </div>

          <div className="grid gap-8 p-5 sm:p-7 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <div className="overflow-hidden border p-4" style={{ borderColor: "#D7D4CE", background: "#F4EFE5" }}>
                {selectedExhibit ? (
                  <svg viewBox="0 0 220 136" className="h-auto w-full" role="img" aria-label={selectedExhibit.plateCaption}>
                    <ExhibitArtwork slug={selectedExhibit.slug} active={true} />
                  </svg>
                ) : selectedWork.artwork ? (
                  <img src={selectedWork.artwork} alt={selectedWork.name} className="aspect-[3/2] w-full object-contain" />
                ) : null}
              </div>

              {selectedExhibit?.screenshotPath && (
                <figure className="overflow-hidden border" style={{ borderColor: "#E7E5E1", background: "#FFFFFF" }}>
                  <img
                    src={selectedExhibit.screenshotPath}
                    alt={selectedExhibit.screenshotCaption ?? selectedWork.name}
                    className="max-h-[210px] w-full bg-[#FAF8F4] object-contain p-3"
                  />
                  <figcaption className="border-t px-4 py-2 text-[12px]" style={{ borderColor: "#E7E5E1", color: "#777777" }}>
                    {selectedExhibit.screenshotCaption}
                  </figcaption>
                </figure>
              )}
            </div>

            <div className="flex flex-col justify-between gap-6 lg:col-span-7">
              <div className="space-y-5">
                <p className="type-body !text-[15.5px]">{selectedWork.shortDescription}</p>

                {selectedExhibit && (
                  <div className="border-t pt-4" style={{ borderColor: "#E7E5E1" }}>
                    <p className="technical-label mb-3" style={{ color: "#FF5E1F" }}>
                      Interactive Demonstration · {selectedExhibit.interactiveHint}
                    </p>
                    <ExhibitInteractiveDemo slug={selectedExhibit.slug} />
                  </div>
                )}

                {selectedWork.caseStudy?.decisions?.length ? (
                  <div className="border-t pt-4" style={{ borderColor: "#E7E5E1" }}>
                    <p className="technical-label mb-2" style={{ color: "#777777" }}>
                      Key Engineering Decisions
                    </p>
                    <ul className="space-y-2 text-[13.5px]" style={{ color: "#505050" }}>
                      {selectedWork.caseStudy.decisions.slice(0, 3).map((d) => (
                        <li key={d.decision} className="flex gap-2">
                          <span style={{ color: "#FF5E1F" }}>—</span>
                          <span>
                            <strong style={{ color: "#242424" }}>{d.decision}:</strong> {d.rationale}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                <div className="flex flex-wrap gap-1.5">
                  {selectedWork.technologies.map((t) => (
                    <span key={t} className="ds-tag">{t}</span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6 border-t pt-4" style={{ borderColor: "#E7E5E1" }}>
                {selectedWork.liveUrl && (
                  <a href={selectedWork.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-text">
                    Live Demonstration <ArrowUpRight className="btn-arrow h-3.5 w-3.5" />
                  </a>
                )}
                {selectedWork.repoUrl && (
                  <a href={selectedWork.repoUrl} target="_blank" rel="noopener noreferrer" className="btn-text">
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
