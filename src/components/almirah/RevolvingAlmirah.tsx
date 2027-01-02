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
  label: string;
  title: string;
  subtitle: string;
  description: string;
  slugs?: string[];
  kind: "exhibits" | "archive" | "ledger";
}

const FACES: FaceDef[] = [
  {
    id: 0,
    numeral: "I",
    label: "Side I · Flagships",
    title: "Side I — Flagships",
    subtitle: "MediGuard AI · AdMind · VoiceOPS",
    description:
      "Three core systems built around deterministic verification, isolated workspaces, and multi-tenant safety.",
    slugs: ["mediguard-ai", "admind", "voiceops"],
    kind: "exhibits",
  },
  {
    id: 1,
    numeral: "II",
    label: "Side II · Systems",
    title: "Side II — Infrastructure & Commerce",
    subtitle: "Data Harbour · ClientForge · OmniOS",
    description:
      "Extraction pipelines, multi-tenant financial ledgers, and omnichannel dispatch engines.",
    slugs: ["data-harbour", "clientforge", "omnios"],
    kind: "exhibits",
  },
  {
    id: 2,
    numeral: "III",
    label: "Side III · Field Tools",
    title: "Side III — Field Tools & Experiments",
    subtitle: "Primus · Bhara Koto · Ashenfall · Flight Deal Finder",
    description:
      "Data reconciliation concepts, Dhaka civic transit mapping, game engineering, and automated deal tracking.",
    slugs: ["primus", "bhara-koto", "ashenfall", "flight-deal-finder"],
    kind: "archive",
  },
  {
    id: 3,
    numeral: "IV",
    label: "Side IV · Full Ledger",
    title: "Side IV — Complete Archive Ledger",
    subtitle: "All Shipped, Private & Experimental Works",
    description:
      "Every single project in the portfolio, indexed in one drawer for quick inspection.",
    kind: "ledger",
  },
];

export function RevolvingAlmirah() {
  const [faceIdx, setFaceIdx] = useState(0);
  const [turnDir, setTurnDir] = useState<"left" | "right">("right");
  const [turnCount, setTurnCount] = useState(0);
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [secretFound, setSecretFound] = useState(false);
  const [ledgerFilter, setLedgerFilter] = useState<"All" | "Public" | "Private">("All");
  const detailRef = useRef<HTMLDivElement | null>(null);

  const face = FACES[faceIdx];
  const selectedWork: WorkItem | null = selectedSlug
    ? WORK_ITEMS.find((w) => w.slug === selectedSlug) ?? null
    : null;
  const selectedExhibit = selectedSlug
    ? CABINET_EXHIBITS.find((e) => e.slug === selectedSlug) ?? null
    : null;

  const rotateTo = (nextIdx: number, dir?: "left" | "right") => {
    const wrapped = (nextIdx + FACES.length) % FACES.length;
    setTurnDir(dir ?? (wrapped >= faceIdx ? "right" : "left"));
    setFaceIdx(wrapped);
    setTurnCount((c) => c + (dir === "left" ? -1 : 1));
    setSelectedSlug(null);
  };

  const openProject = (slug: string) => {
    setSelectedSlug(slug);
    setTimeout(() => {
      detailRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 60);
  };

  const stepProject = (dir: -1 | 1) => {
    const list = WORK_ITEMS;
    const idx = list.findIndex((w) => w.slug === (selectedSlug ?? list[0].slug));
    const next = list[(idx + dir + list.length) % list.length];
    setSelectedSlug(next.slug);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && selectedSlug) setSelectedSlug(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedSlug]);

  const filteredLedger =
    ledgerFilter === "All"
      ? WORK_ITEMS
      : WORK_ITEMS.filter((w) => w.visibility === ledgerFilter);

  return (
    <div id="almirah" className="scroll-mt-20">
      {/* Controls Bar: Rotate Left / Side Tabs / Rotate Right */}
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Almirah sides">
          {FACES.map((f) => {
            const active = f.id === faceIdx;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => rotateTo(f.id, f.id >= faceIdx ? "right" : "left")}
                className="border px-3 py-1.5 text-[12px] font-medium transition-colors"
                style={{
                  borderRadius: "var(--radius-small)",
                  borderColor: active ? "#242424" : "var(--color-border-strong)",
                  background: active ? "#242424" : "#FFFFFF",
                  color: active ? "#FFFFFF" : "var(--color-body)",
                }}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => rotateTo(faceIdx - 1, "left")}
            aria-label="Rotate almirah to previous side"
            className="btn-secondary !h-9 !px-3.5 !text-[12.5px]"
          >
            <RotateCcw className="h-3.5 w-3.5" style={{ color: "#FF5E1F" }} />
            Turn Left
          </button>
          <button
            type="button"
            onClick={() => rotateTo(faceIdx + 1, "right")}
            aria-label="Rotate almirah to next side"
            className="btn-primary !h-9 !px-3.5 !text-[12.5px]"
          >
            Turn Right
            <RotateCw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Ornate Bengal-Victorian Crown Crest */}
      <AlmirahCrown
        activeFaceTitle={face.title}
        activeFaceSubtitle={`${face.numeral} of IV`}
        rotationAngle={turnCount * 90}
      />

      {/* Main Carved Almirah Body with Side Pilasters & Rotating Face */}
      <div
        className="relative overflow-hidden border-x"
        style={{
          background: "#F4EFE5",
          borderColor: "#242424",
          borderLeftWidth: "2px",
          borderRightWidth: "2px",
        }}
      >
        {/* Subtle decorative fluted side strips (desktop) */}
        <div
          className="pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-4 border-r"
          style={{ background: "#EAE3D5", borderColor: "#B58B4C" }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-4 border-l"
          style={{ background: "#EAE3D5", borderColor: "#B58B4C" }}
          aria-hidden="true"
        />

        {/* Active Rotating Face */}
        <div
          key={faceIdx}
          className={`px-4 py-6 sm:px-10 sm:py-8 ${
            turnDir === "right" ? "almirah-face-right" : "almirah-face-left"
          }`}
          role="tabpanel"
          aria-label={face.title}
        >
          {/* Face Header */}
          <div
            className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b pb-4"
            style={{ borderColor: "#D7D4CE" }}
          >
            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.08em]" style={{ color: "#FF5E1F" }}>
                Almirah Face {face.numeral} of IV
              </p>
              <h3 className="type-editorial-heading !text-[28px] mt-1">
                {face.title}
              </h3>
            </div>
            <p className="type-support max-w-md" style={{ color: "#505050" }}>
              {face.description}
            </p>
          </div>

          {/* Faces I & II: Animated Pure-Vector SVG Vitrines */}
          {face.kind === "exhibits" && face.slugs && (
            <div className="grid gap-5 md:grid-cols-3">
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
                    onFocus={() => setHoveredSlug(slug)}
                    onBlur={() => setHoveredSlug(null)}
                    aria-expanded={isSelected}
                    className="almirah-bay group flex flex-col overflow-hidden border text-left"
                    style={{
                      background: "#FFFFFF",
                      borderColor: isSelected ? "#FF5E1F" : "#38342F",
                      borderRadius: "3px",
                    }}
                  >
                    {/* Carved Brass-Cornered Vitrine Window */}
                    <div
                      className="relative w-full border-b p-3"
                      style={{ background: "#FAF7F1", borderColor: "#D7D4CE" }}
                    >
                      <span
                        className="pointer-events-none absolute top-2 left-2 h-2.5 w-2.5 border-t border-l"
                        style={{ borderColor: isSelected || isHovered ? "#FF5E1F" : "#B58B4C" }}
                        aria-hidden="true"
                      />
                      <span
                        className="pointer-events-none absolute top-2 right-2 h-2.5 w-2.5 border-t border-r"
                        style={{ borderColor: isSelected || isHovered ? "#FF5E1F" : "#B58B4C" }}
                        aria-hidden="true"
                      />
                      <svg
                        viewBox="0 0 220 136"
                        className="h-auto w-full"
                        role="img"
                        aria-label={exhibit.plateCaption}
                      >
                        <ExhibitArtwork slug={slug} active={isSelected || isHovered} />
                      </svg>
                    </div>

                    {/* Drawer Front Plate + Pull Handle */}
                    <div
                      className="flex flex-1 flex-col justify-between gap-3 px-4 py-3.5"
                      style={{ background: isSelected ? "#FFF1E9" : "#F7F6F3" }}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="font-mono text-[10px] uppercase tracking-[0.06em]"
                            style={{ color: isSelected ? "#FF5E1F" : "#8C8780" }}
                          >
                            Compartment {face.numeral}.{idx + 1}
                          </span>
                          <StatusBadge status={work.status} />
                        </div>
                        <p
                          className="mt-1.5 text-[18px] font-semibold tracking-[-0.02em]"
                          style={{ fontFamily: "var(--font-inter-tight), sans-serif", color: "#242424" }}
                        >
                          {work.name}
                        </p>
                        <p className="mt-0.5 font-serif text-[13px] italic" style={{ color: "#505050" }}>
                          {exhibit.exhibitTitle}
                        </p>
                      </div>

                      <div className="flex items-center justify-between border-t pt-2.5" style={{ borderColor: "#E7E5E1" }}>
                        <span className="font-mono text-[10px] uppercase tracking-[0.06em]" style={{ color: isSelected ? "#FF5E1F" : "#505050" }}>
                          {isSelected ? "Opened" : "Open Door"}
                        </span>
                        <span
                          className="inline-flex h-2.5 w-10 rounded-full border transition-colors"
                          style={{
                            borderColor: "#242424",
                            background: isSelected || isHovered ? "#FF5E1F" : "#B58B4C",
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

          {/* Face III: Field Tools & Experiments (Bespoke SVG Artwork Shelves) */}
          {face.kind === "archive" && face.slugs && (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {face.slugs.map((slug) => {
                const work = WORK_ITEMS.find((w) => w.slug === slug);
                if (!work) return null;
                const isSelected = selectedSlug === slug;
                return (
                  <button
                    key={slug}
                    type="button"
                    onClick={() => openProject(slug)}
                    aria-expanded={isSelected}
                    className="almirah-bay flex flex-col overflow-hidden border text-left"
                    style={{
                      background: "#FFFFFF",
                      borderColor: isSelected ? "#FF5E1F" : "#38342F",
                      borderRadius: "3px",
                    }}
                  >
                    {work.artwork && (
                      <div className="w-full border-b bg-[#FAF7F1] p-2" style={{ borderColor: "#D7D4CE" }}>
                        <img
                          src={work.artwork}
                          alt={work.name}
                          className="aspect-[3/2] w-full object-contain"
                        />
                      </div>
                    )}
                    <div className="flex flex-1 flex-col justify-between gap-2 p-4" style={{ background: isSelected ? "#FFF1E9" : "#FFFFFF" }}>
                      <div>
                        <StatusBadge status={work.status} />
                        <p className="mt-2 text-[16px] font-semibold" style={{ color: "#242424" }}>
                          {work.name}
                        </p>
                        <p className="mt-1 line-clamp-2 text-[12.5px]" style={{ color: "#505050" }}>
                          {work.shortDescription}
                        </p>
                      </div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.06em] pt-2" style={{ color: "#FF5E1F" }}>
                        Inspect dossier →
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {/* Face IV: Complete Archive Ledger (Every Project Reachable) */}
          {face.kind === "ledger" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                {(["All", "Public", "Private"] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setLedgerFilter(f)}
                    className="border px-3 py-1 text-[12px] font-medium"
                    style={{
                      borderRadius: "var(--radius-small)",
                      borderColor: ledgerFilter === f ? "#FF5E1F" : "#D7D4CE",
                      background: ledgerFilter === f ? "#FFF1E9" : "#FFFFFF",
                      color: "#242424",
                    }}
                  >
                    {f} ({f === "All" ? WORK_ITEMS.length : WORK_ITEMS.filter((w) => w.visibility === f).length})
                  </button>
                ))}
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {filteredLedger.map((work) => {
                  const isSelected = selectedSlug === work.slug;
                  return (
                    <button
                      key={work.slug}
                      type="button"
                      onClick={() => openProject(work.slug)}
                      className="almirah-bay flex flex-col justify-between gap-2 border p-4 text-left"
                      style={{
                        background: isSelected ? "#FFF1E9" : "#FFFFFF",
                        borderColor: isSelected ? "#FF5E1F" : "#D7D4CE",
                        borderRadius: "3px",
                      }}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[10px] uppercase tracking-[0.06em]" style={{ color: "#8C8780" }}>
                            {work.visibility} · {work.year}
                          </span>
                          <StatusBadge status={work.status} />
                        </div>
                        <p className="mt-1.5 text-[15.5px] font-semibold" style={{ color: "#242424" }}>
                          {work.name}
                        </p>
                        <p className="mt-1 line-clamp-2 text-[12.5px]" style={{ color: "#505050" }}>
                          {work.shortDescription}
                        </p>
                      </div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.06em]" style={{ color: "#FF5E1F" }}>
                        Open inside almirah →
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Inline Opened Door Panel (Works Across All 4 Sides!) */}
          {selectedWork && (
            <div
              ref={detailRef}
              className="almirah-panel-open mt-7 border-2 bg-white"
              style={{ borderColor: "#242424", borderRadius: "3px" }}
              role="region"
              aria-label={`Opened project: ${selectedWork.name}`}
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
                    {selectedWork.visibility === "Private" && (
                      <span className="ds-tag">Private Repository</span>
                    )}
                  </div>
                  <h4 className="type-editorial-heading !text-[30px] mt-1">
                    {selectedWork.name}
                  </h4>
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
                    aria-label="Close door"
                    className="inline-flex h-9 items-center gap-1.5 border px-3 text-[12px] font-semibold hover:border-[#242424]"
                    style={{ borderColor: "#D7D4CE", background: "#FFFFFF", color: "#242424", borderRadius: "3px" }}
                  >
                    <X className="h-3.5 w-3.5" /> Close door
                  </button>
                </div>
              </div>

              <div className="grid gap-8 p-5 sm:p-7 lg:grid-cols-12">
                {/* Left: Enlarged Animated SVG Plate or Editorial Artwork + Real Screenshot */}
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

                {/* Right: Description, Interactive Demo, Decisions, Tech, Links */}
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
      </div>

      {/* Ornate Carved Plinth Base + Hidden Keyhole */}
      <AlmirahPlinth
        secretFound={secretFound}
        onToggleSecret={() => setSecretFound((v) => !v)}
      />

      {secretFound && (
        <div
          className="cab-panel-reveal mt-3 flex flex-wrap items-center justify-between gap-3 border px-5 py-3.5"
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
    </div>
  );
}
