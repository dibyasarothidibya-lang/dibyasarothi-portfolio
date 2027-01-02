"use client";

import { useState, useRef, useEffect } from "react";
import { ArrowUpRight, RotateCcw, RotateCw, X, ChevronLeft, ChevronRight, LockOpen, Lock } from "lucide-react";
import { GRAND_ALMIRAH_FACES, type GrandExhibit } from "@/data/grandAlmirahData";
import { AlmirahScene } from "@/components/revolving-almirah/AlmirahScenes";
import { ExhibitInteractiveDemo } from "@/components/exhibits/ExhibitInteractiveDemo";
import { AlmirahCrown, AlmirahPlinth } from "@/components/almirah/AlmirahOrnament";
import { MICROCOPY } from "@/data/sectionCopy";

const DEMO_SLUGS = new Set([
  "mediguard-ai",
  "admind",
  "voiceops",
  "data-harbour",
  "clientforge",
  "omnios",
]);

export function GrandAlmirah() {
  const [angle, setAngle] = useState(0);
  const [isTurning, setIsTurning] = useState(false);
  const [doorsOpen, setDoorsOpen] = useState(false);
  const [selectedExhibit, setSelectedExhibit] = useState<GrandExhibit | null>(null);
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [secretFound, setSecretFound] = useState(false);

  const swipeStartX = useRef<number | null>(null);
  const detailRef = useRef<HTMLDivElement | null>(null);

  const faceIdx = ((-Math.round(angle / 90)) % 4 + 4) % 4;
  const activeFace = GRAND_ALMIRAH_FACES[faceIdx];
  const allExhibits = GRAND_ALMIRAH_FACES.flatMap((f) => f.exhibits);

  // Close doors/exhibit cleanly BEFORE rotating so nothing ever clips during 3D turn
  const runRotation = (deltaSteps: number) => {
    if (isTurning || deltaSteps === 0) return;
    setIsTurning(true);
    const performTurn = () => {
      setAngle((a) => a + deltaSteps * 90);
      setTimeout(() => setIsTurning(false), 940);
    };
    if (selectedExhibit || doorsOpen) {
      setSelectedExhibit(null);
      setDoorsOpen(false);
      setTimeout(performTurn, 420);
    } else {
      performTurn();
    }
  };

  const turnRight = () => runRotation(-1);
  const turnLeft = () => runRotation(1);

  const rotateToFace = (targetIdx: number) => {
    if (isTurning || targetIdx === faceIdx) return;
    let diff = targetIdx - faceIdx;
    if (diff > 2) diff -= 4;
    if (diff < -2) diff += 4;
    runRotation(-diff);
  };

  const openExhibit = (ex: GrandExhibit) => {
    setSelectedExhibit(ex);
    setTimeout(() => {
      detailRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 80);
  };

  const stepExhibit = (dir: -1 | 1) => {
    const idx = allExhibits.findIndex((e) => e.slug === (selectedExhibit?.slug ?? allExhibits[0].slug));
    setSelectedExhibit(allExhibits[(idx + dir + allExhibits.length) % allExhibits.length]);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (selectedExhibit) setSelectedExhibit(null);
        else if (doorsOpen) setDoorsOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedExhibit, doorsOpen]);

  const handleTouchStart = (e: React.TouchEvent) => {
    swipeStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (swipeStartX.current === null || doorsOpen) return;
    const dx = e.changedTouches[0].clientX - swipeStartX.current;
    swipeStartX.current = null;
    if (Math.abs(dx) > 48) {
      if (dx < 0) turnRight();
      else turnLeft();
    }
  };

  return (
    <div id="almirah" className="scroll-mt-20">
      {/* Controls Strip: 4 Faces + Door Toggle + Turn Left/Right */}
      <div className="mb-5 flex flex-col items-center gap-3 lg:flex-row lg:justify-between">
        <div
          className="flex flex-wrap items-center justify-center gap-1.5"
          role="tablist"
          aria-label="Grand Curiosity Cabinet faces"
        >
          {GRAND_ALMIRAH_FACES.map((f) => {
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
                  borderColor: active ? "#C49A4D" : "var(--color-border-strong)",
                  background: active ? "#FAF5EB" : "#FFFFFF",
                  color: "#242424",
                }}
              >
                {f.numeral} · {f.satellite}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => {
              if (doorsOpen) {
                setSelectedExhibit(null);
                setDoorsOpen(false);
              } else {
                setDoorsOpen(true);
              }
            }}
            className="btn-secondary !h-9 !px-3.5 !text-[12.5px]"
          >
            {doorsOpen ? <Lock className="h-3.5 w-3.5" style={{ color: "#C49A4D" }} /> : <LockOpen className="h-3.5 w-3.5" style={{ color: "#FF5E1F" }} />}
            {doorsOpen ? "Close Doors" : "Open Doors"}
          </button>
          <button
            type="button"
            onClick={turnLeft}
            disabled={isTurning}
            aria-label="Turn almirah left"
            className="btn-secondary !h-9 !px-3 !text-[12.5px] disabled:opacity-60"
          >
            <RotateCcw className="h-3.5 w-3.5" style={{ color: "#C49A4D" }} />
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

      {/* Ornate Ivory & Antique Gold Crown Crest */}
      <AlmirahCrown
        activeFaceName={`${activeFace.numeral} — ${activeFace.title}`}
        activeFaceSubtitle={activeFace.satellite}
        rotationAngle={angle}
      />

      {/* True 3D Four-Sided Revolving Ivory-and-Gold Almirah */}
      <div
        className="almirah-stage relative mx-auto overflow-x-clip py-2"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") turnRight();
          if (e.key === "ArrowLeft") turnLeft();
        }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        aria-label="Grand Revolving Victorian Almirah — open the double doors or turn to inspect 24 exhibits"
        style={{ outline: "none" }}
      >
        <div
          className="almirah-prism"
          style={{
            transform: `translateZ(calc(var(--almirah-z) * -1)) rotateY(${angle}deg)`,
          }}
        >
          {GRAND_ALMIRAH_FACES.map((face) => {
            const isFaceActive = face.id === faceIdx;
            const faceDoorsOpen = isFaceActive && doorsOpen;

            return (
              <div
                key={face.id}
                className={`almirah-face almirah-face-${face.id} relative flex flex-col overflow-hidden`}
                aria-hidden={!isFaceActive}
                style={{ pointerEvents: isFaceActive ? "auto" : "none" }}
              >
                {/* INTERIOR: 3 x 2 Grid of 6 Animated Project Compartments */}
                <div className="flex h-full flex-col justify-between bg-[#F2EADE] p-3.5 sm:p-5">
                  <div className="mb-2.5 flex items-center justify-between gap-2 border-b pb-2" style={{ borderColor: "#D8C6A2" }}>
                    <div>
                      <span className="font-mono text-[9.5px] uppercase tracking-[0.09em]" style={{ color: "#A67C2E" }}>
                        Side {face.numeral} · {face.satellite}
                      </span>
                      <h3 className="font-serif text-[20px] font-medium leading-tight sm:text-[22px]" style={{ color: "#242424" }}>
                        {face.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedExhibit(null);
                        setDoorsOpen(false);
                      }}
                      className="border bg-white px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.06em] hover:border-[#C49A4D]"
                      style={{ borderColor: "#D8C6A2", color: "#505050" }}
                    >
                      Close Doors
                    </button>
                  </div>

                  <div className="grid flex-1 grid-cols-2 gap-2.5 overflow-y-auto sm:grid-cols-3 sm:gap-3">
                    {face.exhibits.map((ex) => {
                      const isSel = selectedExhibit?.slug === ex.slug;
                      const isHov = hoveredSlug === ex.slug;
                      return (
                        <button
                          key={ex.slug}
                          type="button"
                          onClick={() => openExhibit(ex)}
                          onMouseEnter={() => setHoveredSlug(ex.slug)}
                          onMouseLeave={() => setHoveredSlug(null)}
                          className="almirah-bay flex flex-col overflow-hidden border bg-white text-left"
                          style={{
                            borderColor: isSel ? "#FF5E1F" : "#C49A4D",
                            borderWidth: isSel ? "2px" : "1px",
                            borderRadius: "2px",
                          }}
                        >
                          <div className="w-full flex-1 border-b bg-[#FAF6EE] p-1.5" style={{ borderColor: "#E6D8BC" }}>
                            <svg
                              viewBox="0 0 220 136"
                              className="h-full max-h-[115px] w-full"
                              role="img"
                              aria-label={ex.exhibitTitle}
                            >
                              <AlmirahScene scene={ex.scene} active={isFaceActive && doorsOpen && (isSel || isHov)} />
                            </svg>
                          </div>
                          <div className="px-2.5 py-2" style={{ background: isSel ? "#FFF1E9" : "#FFFFFF" }}>
                            <span className="font-mono text-[8.5px] uppercase tracking-[0.06em]" style={{ color: isSel ? "#FF5E1F" : "#A67C2E" }}>
                              {ex.id} · {ex.visibility}
                            </span>
                            <p className="truncate text-[12.5px] font-semibold leading-tight" style={{ color: "#242424" }}>
                              {ex.name}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* EXTERIOR: Hinged Ivory-and-Gold Double Doors (Swing Outward symmetrically!) */}
                <div
                  className="almirah-doors-layer pointer-events-none absolute inset-0"
                  aria-hidden={faceDoorsOpen}
                >
                  {/* Left Hinged Door */}
                  <button
                    type="button"
                    onClick={() => setDoorsOpen((o) => !o)}
                    aria-label={faceDoorsOpen ? "Close left almirah door" : "Open cabinet double doors"}
                    className={`almirah-door-left pointer-events-auto flex flex-col justify-between p-4 sm:p-6 ${
                      faceDoorsOpen ? "is-open" : ""
                    }`}
                  >
                    {/* Brass Outer Hinges */}
                    <span className="absolute top-12 left-0 h-8 w-1.5 rounded-r bg-[#C49A4D]" aria-hidden="true" />
                    <span className="absolute bottom-12 left-0 h-8 w-1.5 rounded-r bg-[#C49A4D]" aria-hidden="true" />
                    {/* Upper Raised Carved Panel */}
                    <div className="flex h-[44%] w-full items-center justify-center border border-[#C49A4D] bg-white/75 p-2 shadow-inner">
                      <div className="flex h-full w-full items-center justify-center border border-dashed border-[#D8C6A2]">
                        <span className="font-serif text-[13px] italic text-[#A67C2E]">{face.numeral}</span>
                      </div>
                    </div>
                    {/* Lower Raised Carved Panel */}
                    <div className="flex h-[44%] w-full items-center justify-center border border-[#C49A4D] bg-white/75 p-2 shadow-inner">
                      <div className="flex h-full w-full items-center justify-center border border-dashed border-[#D8C6A2]">
                        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#8C8780]">
                          6 Exhibits
                        </span>
                      </div>
                    </div>
                    {/* Polished Brass Handle (inner right edge) */}
                    <span
                      className="absolute top-1/2 right-3 h-14 w-2.5 -translate-y-1/2 rounded-full border border-[#A67C2E] bg-gradient-to-b from-[#DFC07A] via-[#C49A4D] to-[#9E7732] shadow-sm"
                      aria-hidden="true"
                    />
                  </button>

                  {/* Right Hinged Door */}
                  <button
                    type="button"
                    onClick={() => setDoorsOpen((o) => !o)}
                    aria-label={faceDoorsOpen ? "Close right almirah door" : "Open cabinet double doors"}
                    className={`almirah-door-right pointer-events-auto flex flex-col justify-between p-4 sm:p-6 ${
                      faceDoorsOpen ? "is-open" : ""
                    }`}
                  >
                    {/* Brass Outer Hinges */}
                    <span className="absolute top-12 right-0 h-8 w-1.5 rounded-l bg-[#C49A4D]" aria-hidden="true" />
                    <span className="absolute right-0 bottom-12 h-8 w-1.5 rounded-l bg-[#C49A4D]" aria-hidden="true" />
                    {/* Upper Raised Carved Panel */}
                    <div className="flex h-[44%] w-full items-center justify-center border border-[#C49A4D] bg-white/75 p-2 shadow-inner">
                      <div className="flex h-full w-full items-center justify-center border border-dashed border-[#D8C6A2]">
                        <span className="font-serif text-[13px] italic text-[#A67C2E]">{face.satellite}</span>
                      </div>
                    </div>
                    {/* Lower Raised Carved Panel */}
                    <div className="flex h-[44%] w-full items-center justify-center border border-[#C49A4D] bg-white/75 p-2 shadow-inner">
                      <div className="flex h-full w-full items-center justify-center border border-dashed border-[#D8C6A2]">
                        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#8C8780]">
                          Click to Open
                        </span>
                      </div>
                    </div>
                    {/* Polished Brass Handle (inner left edge) */}
                    <span
                      className="absolute top-1/2 left-3 h-14 w-2.5 -translate-y-1/2 rounded-full border border-[#A67C2E] bg-gradient-to-b from-[#DFC07A] via-[#C49A4D] to-[#9E7732] shadow-sm"
                      aria-hidden="true"
                    />
                  </button>

                  {/* Center Literary Invitation Badge when closed */}
                  {!faceDoorsOpen && (
                    <div className="pointer-events-none absolute inset-x-0 bottom-5 flex justify-center">
                      <span
                        className="border bg-white/95 px-4 py-1 font-serif text-[13px] italic shadow-sm"
                        style={{ borderColor: "#C49A4D", color: "#505050" }}
                      >
                        Pray, open the cabinet and inspect its contents.
                      </span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Ornate Ivory & Antique Gold Pedestal Plinth */}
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

      {/* Opened Project Exhibit Panel */}
      {selectedExhibit && (
        <div
          ref={detailRef}
          className="almirah-panel-open mt-6 border-2 bg-white"
          style={{ borderColor: "#C49A4D", borderRadius: "3px" }}
          role="region"
          aria-label={`Exhibit opened: ${selectedExhibit.name}`}
        >
          <div
            className="flex flex-wrap items-center justify-between gap-4 border-b px-5 py-4 sm:px-7"
            style={{ borderColor: "#E6D8BC", background: "#FAF6EE" }}
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em]" style={{ color: "#A67C2E" }}>
                  Exhibit {selectedExhibit.id} · {selectedExhibit.exhibitTitle}
                </span>
                <span className="ds-tag">{selectedExhibit.status}</span>
                <span className="ds-tag">{selectedExhibit.visibility}</span>
              </div>
              <h4 className="type-editorial-heading !text-[30px] mt-1">{selectedExhibit.name}</h4>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => stepExhibit(-1)}
                aria-label="Previous exhibit"
                className="inline-flex h-9 w-9 items-center justify-center border bg-white hover:border-[#C49A4D]"
                style={{ borderColor: "#D8C6A2", borderRadius: "3px" }}
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => stepExhibit(1)}
                aria-label="Next exhibit"
                className="inline-flex h-9 w-9 items-center justify-center border bg-white hover:border-[#C49A4D]"
                style={{ borderColor: "#D8C6A2", borderRadius: "3px" }}
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setSelectedExhibit(null)}
                aria-label="Close exhibit"
                className="inline-flex h-9 items-center gap-1.5 border bg-white px-3 text-[12px] font-semibold hover:border-[#C49A4D]"
                style={{ borderColor: "#D8C6A2", color: "#242424", borderRadius: "3px" }}
              >
                <X className="h-3.5 w-3.5" /> Return to Interior
              </button>
            </div>
          </div>

          <div className="grid gap-8 p-5 sm:p-7 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <div className="overflow-hidden border bg-[#FAF6EE] p-4" style={{ borderColor: "#E6D8BC" }}>
                <svg viewBox="0 0 220 136" className="h-auto w-full" role="img" aria-label={selectedExhibit.exhibitTitle}>
                  <AlmirahScene scene={selectedExhibit.scene} active={true} />
                </svg>
              </div>
              {selectedExhibit.screenshot && (
                <figure className="overflow-hidden border" style={{ borderColor: "#E7E5E1", background: "#FFFFFF" }}>
                  <img
                    src={selectedExhibit.screenshot}
                    alt={selectedExhibit.screenshotCaption ?? selectedExhibit.name}
                    className="max-h-[210px] w-full bg-[#FAF8F4] object-contain p-3"
                  />
                  <figcaption className="border-t px-4 py-2 text-[12px]" style={{ borderColor: "#E7E5E1", color: "#777777" }}>
                    {selectedExhibit.screenshotCaption}
                  </figcaption>
                </figure>
              )}
            </div>

            <div className="flex flex-col justify-between gap-6 lg:col-span-7">
              <div className="space-y-4">
                <p className="type-editorial-intro !text-[17px]">&ldquo;{selectedExhibit.note}&rdquo;</p>
                <p className="type-body !text-[15.5px]">{selectedExhibit.shortDesc}</p>

                {DEMO_SLUGS.has(selectedExhibit.slug) && (
                  <div className="border-t pt-4" style={{ borderColor: "#E7E5E1" }}>
                    <p className="technical-label mb-3" style={{ color: "#FF5E1F" }}>
                      Interactive Demonstration
                    </p>
                    <ExhibitInteractiveDemo slug={selectedExhibit.slug} />
                  </div>
                )}

                <div className="flex flex-wrap gap-1.5">
                  {selectedExhibit.tech.map((t) => (
                    <span key={t} className="ds-tag">{t}</span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6 border-t pt-4" style={{ borderColor: "#E7E5E1" }}>
                {selectedExhibit.liveUrl && (
                  <a href={selectedExhibit.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-text">
                    Live Demonstration <ArrowUpRight className="btn-arrow h-3.5 w-3.5" />
                  </a>
                )}
                {selectedExhibit.repoUrl && (
                  <a href={selectedExhibit.repoUrl} target="_blank" rel="noopener noreferrer" className="btn-text">
                    GitHub Repository <ArrowUpRight className="btn-arrow h-3.5 w-3.5" />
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
