"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { ArrowUpRight, RotateCcw, RotateCw, X, ChevronLeft, ChevronRight, LockOpen, Lock } from "lucide-react";
import { GRAND_ALMIRAH_FACES, type GrandExhibit } from "@/data/grandAlmirahData";
import { AlmirahScene } from "@/components/revolving-almirah/AlmirahScenes";
import { ExhibitInteractiveDemo } from "@/components/exhibits/ExhibitInteractiveDemo";
import { AlmirahCrown, AlmirahPlinth } from "@/components/almirah/AlmirahOrnament";
import { MICROCOPY } from "@/data/sectionCopy";

type DoorPhase = "closed" | "opening" | "open" | "closing" | "rotating";

const DEMO_SLUGS = new Set([
  "mediguard-ai",
  "admind",
  "voiceops",
  "data-harbour",
  "clientforge",
  "omnios",
]);

const DOOR_MS = 800;
const TURN_MS = 940;

export function GrandAlmirah() {
  const [angle, setAngle] = useState(0);
  const [doorPhase, setDoorPhase] = useState<DoorPhase>("closed");
  const [selectedExhibit, setSelectedExhibit] = useState<GrandExhibit | null>(null);
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [secretFound, setSecretFound] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string>(
    "Pray, unfasten the doors and inspect what lies within."
  );

  const timerRef = useRef<number | null>(null);
  const swipeStartX = useRef<number | null>(null);
  const detailRef = useRef<HTMLDivElement | null>(null);

  const clearPendingTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearPendingTimer();
  }, [clearPendingTimer]);

  const faceIdx = ((-Math.round(angle / 90)) % 4 + 4) % 4;
  const activeFace = GRAND_ALMIRAH_FACES[faceIdx];
  const allExhibits = GRAND_ALMIRAH_FACES.flatMap((f) => f.exhibits);

  const isBusy = doorPhase === "opening" || doorPhase === "closing" || doorPhase === "rotating";
  const doorsVisuallyOpen = doorPhase === "opening" || doorPhase === "open";

  const openDoors = useCallback(() => {
    if (doorPhase !== "closed") return;
    clearPendingTimer();
    setDoorPhase("opening");
    setStatusMessage("Unfastening the cabinet doors…");
    timerRef.current = window.setTimeout(() => {
      setDoorPhase("open");
      setStatusMessage("Splendid. The collection is now laid bare for your inspection.");
      timerRef.current = null;
    }, DOOR_MS);
  }, [doorPhase, clearPendingTimer]);

  const closeDoors = useCallback(() => {
    if (doorPhase !== "open") return;
    clearPendingTimer();
    setSelectedExhibit(null);
    setDoorPhase("closing");
    setStatusMessage("Securing the cabinet…");
    timerRef.current = window.setTimeout(() => {
      setDoorPhase("closed");
      setStatusMessage("The cabinet has been securely restored.");
      timerRef.current = null;
    }, DOOR_MS);
  }, [doorPhase, clearPendingTimer]);

  const toggleDoors = useCallback(() => {
    if (doorPhase === "closed") openDoors();
    else if (doorPhase === "open") closeDoors();
  }, [doorPhase, openDoors, closeDoors]);

  const executeRotation = useCallback(
    (deltaSteps: number) => {
      if (isBusy || deltaSteps === 0) return;
      clearPendingTimer();

      const startTurn = () => {
        setDoorPhase("rotating");
        setStatusMessage("Another face of the collection awaits…");
        setAngle((a) => a + deltaSteps * 90);
        timerRef.current = window.setTimeout(() => {
          setDoorPhase("closed");
          setStatusMessage("Pray, unfasten the doors and inspect what lies within.");
          timerRef.current = null;
        }, TURN_MS);
      };

      if (doorPhase === "open") {
        setSelectedExhibit(null);
        setDoorPhase("closing");
        setStatusMessage("Securing the cabinet before turning…");
        timerRef.current = window.setTimeout(startTurn, DOOR_MS);
      } else {
        startTurn();
      }
    },
    [doorPhase, isBusy, clearPendingTimer]
  );

  const turnRight = () => executeRotation(-1);
  const turnLeft = () => executeRotation(1);

  const rotateToFace = (targetIdx: number) => {
    if (isBusy || targetIdx === faceIdx) return;
    let diff = targetIdx - faceIdx;
    if (diff > 2) diff -= 4;
    if (diff < -2) diff += 4;
    executeRotation(-diff);
  };

  const openExhibit = (ex: GrandExhibit) => {
    if (doorPhase !== "open") return;
    setSelectedExhibit(ex);
    setStatusMessage("An interesting apparatus, indeed.");
    window.setTimeout(() => {
      detailRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 80);
  };

  const closeExhibit = () => {
    setSelectedExhibit(null);
    setStatusMessage("Splendid. The collection is now laid bare for your inspection.");
  };

  const stepExhibit = (dir: -1 | 1) => {
    const idx = allExhibits.findIndex((e) => e.slug === (selectedExhibit?.slug ?? allExhibits[0].slug));
    setSelectedExhibit(allExhibits[(idx + dir + allExhibits.length) % allExhibits.length]);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (selectedExhibit) closeExhibit();
        else if (doorPhase === "open") closeDoors();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const handleTouchStart = (e: React.TouchEvent) => {
    swipeStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (swipeStartX.current === null || doorPhase !== "closed") return;
    const dx = e.changedTouches[0].clientX - swipeStartX.current;
    swipeStartX.current = null;
    if (Math.abs(dx) > 48) {
      if (dx < 0) turnRight();
      else turnLeft();
    }
  };

  return (
    <div id="almirah" className="scroll-mt-20">
      {/* Controls Bar */}
      <div className="mb-4 flex flex-col items-center gap-3 lg:flex-row lg:justify-between">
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
                disabled={isBusy}
                onClick={(e) => {
                  e.stopPropagation();
                  rotateToFace(f.id);
                }}
                className="border px-3 py-1.5 text-[12px] font-medium transition-colors disabled:opacity-60"
                style={{
                  borderRadius: "var(--radius-small)",
                  borderColor: active ? "#B89A5E" : "#E8E6E1",
                  background: active ? "#F7F1E5" : "#FFFFFF",
                  color: active ? "#202124" : "#626262",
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
            data-testid="toggle-doors-btn"
            onClick={(e) => {
              e.stopPropagation();
              toggleDoors();
            }}
            disabled={isBusy}
            className="btn-secondary !h-9 !px-3.5 !text-[12.5px] disabled:opacity-60"
            style={{ borderColor: "#B89A5E", color: "#202124" }}
          >
            {doorsVisuallyOpen ? (
              <Lock className="h-3.5 w-3.5" style={{ color: "#967542" }} />
            ) : (
              <LockOpen className="h-3.5 w-3.5" style={{ color: "#B89A5E" }} />
            )}
            {doorsVisuallyOpen ? "Secure the Cabinet" : "Unfasten the Doors"}
          </button>
          <button
            type="button"
            data-testid="turn-left-btn"
            onClick={(e) => {
              e.stopPropagation();
              turnLeft();
            }}
            disabled={isBusy}
            aria-label="Turn the Cabinet Left"
            className="btn-secondary !h-9 !px-3 !text-[12.5px] disabled:opacity-60"
          >
            <RotateCcw className="h-3.5 w-3.5" style={{ color: "#B89A5E" }} />
            Turn Left
          </button>
          <button
            type="button"
            data-testid="turn-right-btn"
            onClick={(e) => {
              e.stopPropagation();
              turnRight();
            }}
            disabled={isBusy}
            aria-label="Turn the Cabinet Right"
            className="btn-primary !h-9 !px-3.5 !text-[12.5px] disabled:opacity-60"
          >
            Turn Right
            <RotateCw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Live Victorian Status Whisper */}
      <p
        className="mb-6 text-center font-serif text-[14.5px] italic"
        style={{ color: "#626262" }}
        aria-live="polite"
        data-testid="cabinet-status"
        data-phase={doorPhase}
      >
        {statusMessage}
      </p>

      {/* MUSEUM GALLERY EXHIBITION STAGE: Strict Exact-Fit 3-Column Grid — Zero Clip & Equal Height */}
      <div
        className="relative overflow-hidden border px-2 pt-8 pb-6 sm:px-4 sm:pt-10"
        style={{
          background: "linear-gradient(180deg, #FFFFFF 0%, #FAFAF8 74%, #F2F0EB 74.5%, #FFFFFF 100%)",
          borderColor: "#E8E6E1",
          borderRadius: "4px",
        }}
      >
        {/* Mobile / Small Tablet compact respectful sculpture pair above cabinet */}
        <div className="mb-5 flex items-end justify-center gap-8 lg:hidden">
          <figure className="flex flex-col items-center">
            <img
              src="/images/sculptures/shiva-marble.jpg?v=2"
              alt="White marble Nataraja sculpture of Lord Shiva"
              className="h-28 w-auto object-contain mix-blend-multiply"
            />
            <figcaption className="mt-1 font-serif text-[11px] italic" style={{ color: "#967542" }}>
              Nataraja · Lord Shiva
            </figcaption>
          </figure>
          <figure className="flex flex-col items-center">
            <img
              src="/images/sculptures/vishnu-marble.jpg?v=2"
              alt="White marble seated sculpture of Lord Vishnu"
              className="h-28 w-auto object-contain mix-blend-multiply"
            />
            <figcaption className="mt-1 font-serif text-[11px] italic" style={{ color: "#967542" }}>
              Lord Vishnu
            </figcaption>
          </figure>
        </div>

        <div className="mx-auto flex flex-col items-center justify-center lg:grid lg:grid-cols-[220px_480px_220px] lg:items-end lg:justify-center lg:gap-4 xl:grid-cols-[300px_540px_300px] xl:gap-5">
          {/* LEFT GUARDIAN: Full-Scale White-Marble Nataraja (Lord Shiva) */}
          <figure className="pointer-events-none hidden w-full flex-col items-center justify-end pb-1 lg:flex">
            <img
              src="/images/sculptures/shiva-marble.jpg?v=2"
              alt="White marble Nataraja sculpture of Lord Shiva"
              className="h-[390px] w-full object-contain object-bottom mix-blend-multiply xl:h-[465px]"
            />
            <figcaption
              className="mt-2 border-t pt-1.5 text-center font-serif text-[12px] italic tracking-[0.02em]"
              style={{ borderColor: "#D6C19A", color: "#967542" }}
            >
              Nataraja · Lord Shiva
            </figcaption>
          </figure>

          {/* CENTERPIECE: Revolving Ivory-and-Gold Grand Victorian Almirah (exact fit, zero clipping!) */}
          <div className="w-full min-w-0">
            <AlmirahCrown
              activeFaceName={`${activeFace.numeral} — ${activeFace.title}`}
              activeFaceSubtitle={activeFace.satellite}
              rotationAngle={angle}
            />

            <div
              className="almirah-stage relative mx-auto py-2"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight") turnRight();
                if (e.key === "ArrowLeft") turnLeft();
              }}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              aria-label="The Grand Revolving Almirah — unfasten the doors or turn to inspect 24 exhibits"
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
                  const faceDoorsSwung = isFaceActive && doorsVisuallyOpen;
                  const allowInteriorClicks = isFaceActive && doorPhase === "open";
                  const allowDoorClicks = isFaceActive && doorPhase === "closed";

                  return (
                    <div
                      key={face.id}
                      className={`almirah-face almirah-face-${face.id} relative flex flex-col overflow-hidden`}
                      aria-hidden={!isFaceActive}
                      style={{
                        pointerEvents: isFaceActive ? "auto" : "none",
                        visibility: isFaceActive || doorPhase === "rotating" ? "visible" : "hidden",
                      }}
                    >
                      {/* INTERIOR: 3 x 2 Grid of 6 Animated Project Compartments */}
                      <div
                        className="flex h-full flex-col justify-between bg-[#F7F1E5]/70 p-3.5 sm:p-5"
                        style={{ pointerEvents: allowInteriorClicks ? "auto" : "none" }}
                      >
                        <div
                          className="mb-2.5 flex items-center justify-between gap-2 border-b pb-2"
                          style={{ borderColor: "#D6C19A" }}
                        >
                          <div>
                            <span
                              className="font-mono text-[9.5px] uppercase tracking-[0.09em]"
                              style={{ color: "#967542" }}
                            >
                              Side {face.numeral} · {face.satellite}
                            </span>
                            <h3
                              className="font-serif text-[20px] font-medium leading-tight sm:text-[22px]"
                              style={{ color: "#202124" }}
                            >
                              {face.title}
                            </h3>
                          </div>
                          <button
                            type="button"
                            data-testid={isFaceActive ? "interior-close-doors-btn" : undefined}
                            onClick={(e) => {
                              e.stopPropagation();
                              closeDoors();
                            }}
                            className="border bg-white px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.06em] hover:border-[#B89A5E]"
                            style={{ borderColor: "#D6C19A", color: "#202124" }}
                          >
                            Secure the Cabinet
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
                                data-testid={`exhibit-btn-${ex.slug}`}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  openExhibit(ex);
                                }}
                                onMouseEnter={() => setHoveredSlug(ex.slug)}
                                onMouseLeave={() => setHoveredSlug(null)}
                                className="almirah-bay flex flex-col overflow-hidden border bg-white text-left"
                                style={{
                                  borderColor: isSel ? "#967542" : "#D6C19A",
                                  borderWidth: isSel ? "2px" : "1px",
                                  borderRadius: "2px",
                                }}
                              >
                                <div
                                  className="w-full flex-1 border-b bg-[#FAFAF8] p-1.5"
                                  style={{ borderColor: "#E8E6E1" }}
                                >
                                  <svg
                                    viewBox="0 0 220 136"
                                    className="h-full max-h-[115px] w-full"
                                    role="img"
                                    aria-label={ex.exhibitTitle}
                                  >
                                    <AlmirahScene
                                      scene={ex.scene}
                                      active={isFaceActive && doorPhase === "open" && (isSel || isHov)}
                                    />
                                  </svg>
                                </div>
                                <div
                                  className="px-2.5 py-2"
                                  style={{ background: isSel ? "#F7F1E5" : "#FFFFFF" }}
                                >
                                  <span
                                    className="font-mono text-[8.5px] uppercase tracking-[0.06em]"
                                    style={{ color: isSel ? "#967542" : "#B89A5E" }}
                                  >
                                    {ex.id} · {ex.visibility}
                                  </span>
                                  <p
                                    className="truncate text-[12.5px] font-semibold leading-tight"
                                    style={{ color: "#202124" }}
                                  >
                                    {ex.name}
                                  </p>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* EXTERIOR: Hinged Ivory-and-Gold Double Doors */}
                      <div
                        className="almirah-doors-layer pointer-events-none absolute inset-0"
                        style={{
                          zIndex: doorPhase === "open" && isFaceActive ? 0 : 10,
                          transform: "translateZ(2px)",
                        }}
                        aria-hidden={faceDoorsSwung}
                      >
                        {/* Left Hinged Door */}
                        <button
                          type="button"
                          data-testid={isFaceActive ? "left-door-btn" : undefined}
                          onClick={(e) => {
                            e.stopPropagation();
                            openDoors();
                          }}
                          disabled={!allowDoorClicks}
                          aria-label="Unfasten left cabinet door"
                          className={`almirah-door-left flex flex-col justify-between p-4 sm:p-6 ${
                            faceDoorsSwung ? "is-open" : ""
                          }`}
                          style={{
                            pointerEvents: allowDoorClicks ? "auto" : "none",
                            cursor: allowDoorClicks ? "pointer" : "default",
                          }}
                        >
                          <span className="pointer-events-none absolute top-12 left-0 h-8 w-1.5 rounded-r bg-[#B89A5E]" aria-hidden="true" />
                          <span className="pointer-events-none absolute bottom-12 left-0 h-8 w-1.5 rounded-r bg-[#B89A5E]" aria-hidden="true" />
                          <div className="pointer-events-none flex h-[44%] w-full items-center justify-center border border-[#D6C19A] bg-white/80 p-2">
                            <div className="flex h-full w-full items-center justify-center border border-dashed border-[#D6C19A]">
                              <span className="font-serif text-[14px] italic text-[#967542]">{face.numeral}</span>
                            </div>
                          </div>
                          <div className="pointer-events-none flex h-[44%] w-full items-center justify-center border border-[#D6C19A] bg-white/80 p-2">
                            <div className="flex h-full w-full items-center justify-center border border-dashed border-[#D6C19A]">
                              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#777570]">
                                6 Exhibits
                              </span>
                            </div>
                          </div>
                          {/* Sculpted Antique-Gold Baroque Door Handle (Left Door) */}
                          <svg
                            viewBox="0 0 26 96"
                            className="pointer-events-none absolute top-1/2 right-2.5 h-[88px] w-[24px] -translate-y-1/2"
                            aria-hidden="true"
                          >
                            <defs>
                              <linearGradient id="goldHandleL" x1="0" y1="0" x2="1" y2="0">
                                <stop offset="0%" stopColor="#967542" />
                                <stop offset="45%" stopColor="#E6CE97" />
                                <stop offset="100%" stopColor="#967542" />
                              </linearGradient>
                            </defs>
                            {/* Ornate scalloped backplate */}
                            <path d="M 13 4 Q 22 14 21 30 L 21 66 Q 22 82 13 92 Q 4 82 5 66 L 5 30 Q 4 14 13 4 Z" fill="#F7F1E5" stroke="#B89A5E" strokeWidth="1.2" />
                            <path d="M 13 10 Q 18 18 18 32 L 18 64 Q 18 78 13 86 Q 8 78 8 64 L 8 32 Q 8 18 13 10 Z" fill="none" stroke="#967542" strokeWidth="0.6" />
                            {/* Fluted vertical pull grip */}
                            <rect x="10.2" y="24" width="5.6" height="40" rx="2.8" fill="url(#goldHandleL)" stroke="#7B5D2E" strokeWidth="0.8" />
                            {/* Top & bottom finial caps */}
                            <circle cx="13" cy="18" r="3" fill="url(#goldHandleL)" stroke="#7B5D2E" strokeWidth="0.7" />
                            <circle cx="13" cy="70" r="3" fill="url(#goldHandleL)" stroke="#7B5D2E" strokeWidth="0.7" />
                            {/* Delicate keyhole */}
                            <circle cx="13" cy="79" r="1.8" fill="#5A421F" />
                            <polygon points="12.1,79.5 13.9,79.5 14.4,83.5 11.6,83.5" fill="#5A421F" />
                          </svg>
                        </button>

                        {/* Right Hinged Door */}
                        <button
                          type="button"
                          data-testid={isFaceActive ? "right-door-btn" : undefined}
                          onClick={(e) => {
                            e.stopPropagation();
                            openDoors();
                          }}
                          disabled={!allowDoorClicks}
                          aria-label="Unfasten right cabinet door"
                          className={`almirah-door-right flex flex-col justify-between p-4 sm:p-6 ${
                            faceDoorsSwung ? "is-open" : ""
                          }`}
                          style={{
                            pointerEvents: allowDoorClicks ? "auto" : "none",
                            cursor: allowDoorClicks ? "pointer" : "default",
                          }}
                        >
                          <span className="pointer-events-none absolute top-12 right-0 h-8 w-1.5 rounded-l bg-[#B89A5E]" aria-hidden="true" />
                          <span className="pointer-events-none absolute right-0 bottom-12 h-8 w-1.5 rounded-l bg-[#B89A5E]" aria-hidden="true" />
                          <div className="pointer-events-none flex h-[44%] w-full items-center justify-center border border-[#D6C19A] bg-white/80 p-2">
                            <div className="flex h-full w-full items-center justify-center border border-dashed border-[#D6C19A]">
                              <span className="font-serif text-[14px] italic text-[#967542]">{face.satellite}</span>
                            </div>
                          </div>
                          <div className="pointer-events-none flex h-[44%] w-full items-center justify-center border border-[#D6C19A] bg-white/80 p-2">
                            <div className="flex h-full w-full items-center justify-center border border-dashed border-[#D6C19A]">
                              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#777570]">
                                Unfasten
                              </span>
                            </div>
                          </div>
                          {/* Sculpted Antique-Gold Baroque Door Handle (Right Door) */}
                          <svg
                            viewBox="0 0 26 96"
                            className="pointer-events-none absolute top-1/2 left-2.5 h-[88px] w-[24px] -translate-y-1/2"
                            aria-hidden="true"
                          >
                            <defs>
                              <linearGradient id="goldHandleR" x1="0" y1="0" x2="1" y2="0">
                                <stop offset="0%" stopColor="#967542" />
                                <stop offset="45%" stopColor="#E6CE97" />
                                <stop offset="100%" stopColor="#967542" />
                              </linearGradient>
                            </defs>
                            <path d="M 13 4 Q 22 14 21 30 L 21 66 Q 22 82 13 92 Q 4 82 5 66 L 5 30 Q 4 14 13 4 Z" fill="#F7F1E5" stroke="#B89A5E" strokeWidth="1.2" />
                            <path d="M 13 10 Q 18 18 18 32 L 18 64 Q 18 78 13 86 Q 8 78 8 64 L 8 32 Q 8 18 13 10 Z" fill="none" stroke="#967542" strokeWidth="0.6" />
                            <rect x="10.2" y="24" width="5.6" height="40" rx="2.8" fill="url(#goldHandleR)" stroke="#7B5D2E" strokeWidth="0.8" />
                            <circle cx="13" cy="18" r="3" fill="url(#goldHandleR)" stroke="#7B5D2E" strokeWidth="0.7" />
                            <circle cx="13" cy="70" r="3" fill="url(#goldHandleR)" stroke="#7B5D2E" strokeWidth="0.7" />
                            <circle cx="13" cy="79" r="1.8" fill="#5A421F" />
                            <polygon points="12.1,79.5 13.9,79.5 14.4,83.5 11.6,83.5" fill="#5A421F" />
                          </svg>
                        </button>

                        {/* Center Literary Invitation Badge */}
                        {!faceDoorsSwung && (
                          <div className="pointer-events-none absolute inset-x-0 bottom-5 flex justify-center">
                            <span
                              className="border bg-white/95 px-4 py-1 font-serif text-[13px] italic"
                              style={{ borderColor: "#D6C19A", color: "#626262" }}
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

              {/* Flat 0deg Screen-Space Hitbox Overlay when CLOSED (fixes Chromium +-90deg preserve-3d hit-test bug on Shaka & Pythagoras!) */}
              {doorPhase === "closed" && (
                <div
                  className="pointer-events-auto absolute top-2 left-1/2 z-20 flex -translate-x-1/2"
                  style={{ width: "var(--almirah-w)", height: "var(--almirah-h)" }}
                >
                  <button
                    type="button"
                    data-testid="direct-left-door-hitbox"
                    aria-label={`Unfasten left door of ${activeFace.title}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      openDoors();
                    }}
                    className="h-full w-1/2 cursor-pointer bg-transparent"
                  />
                  <button
                    type="button"
                    data-testid="direct-right-door-hitbox"
                    aria-label={`Unfasten right door of ${activeFace.title}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      openDoors();
                    }}
                    className="h-full w-1/2 cursor-pointer bg-transparent"
                  />
                </div>
              )}

              {/* Flat 0deg Screen-Space Active Interior Overlay when OPEN (fixes Chromium +-90deg hit-test & clipping on Shaka & Pythagoras!) */}
              {doorPhase === "open" && (
                <div
                  className="pointer-events-auto absolute top-2 left-1/2 z-30 flex -translate-x-1/2 flex-col overflow-hidden border-2 bg-[#F7F1E5] p-3.5 shadow-lg sm:p-5"
                  style={{
                    width: "var(--almirah-w)",
                    height: "var(--almirah-h)",
                    borderColor: "#B89A5E",
                  }}
                >
                  <div
                    className="mb-2.5 flex items-center justify-between gap-2 border-b pb-2"
                    style={{ borderColor: "#D6C19A" }}
                  >
                    <div>
                      <span className="font-mono text-[9.5px] uppercase tracking-[0.09em]" style={{ color: "#967542" }}>
                        Side {activeFace.numeral} · {activeFace.satellite}
                      </span>
                      <h3 className="font-serif text-[20px] font-medium leading-tight sm:text-[22px]" style={{ color: "#202124" }}>
                        {activeFace.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      data-testid="active-interior-close-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        closeDoors();
                      }}
                      className="border bg-white px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.06em] hover:border-[#B89A5E]"
                      style={{ borderColor: "#D6C19A", color: "#202124" }}
                    >
                      Secure the Cabinet
                    </button>
                  </div>

                  <div className="grid flex-1 grid-cols-2 gap-2.5 overflow-y-auto sm:grid-cols-3 sm:gap-3">
                    {activeFace.exhibits.map((ex) => {
                      const isSel = selectedExhibit?.slug === ex.slug;
                      const isHov = hoveredSlug === ex.slug;
                      return (
                        <button
                          key={ex.slug}
                          type="button"
                          data-testid={`active-exhibit-${ex.slug}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            openExhibit(ex);
                          }}
                          onMouseEnter={() => setHoveredSlug(ex.slug)}
                          onMouseLeave={() => setHoveredSlug(null)}
                          className="almirah-bay flex flex-col overflow-hidden border bg-white text-left"
                          style={{
                            borderColor: isSel ? "#967542" : "#D6C19A",
                            borderWidth: isSel ? "2px" : "1px",
                            borderRadius: "2px",
                          }}
                        >
                          <div className="w-full flex-1 border-b bg-[#FAFAF8] p-1.5" style={{ borderColor: "#E8E6E1" }}>
                            <svg viewBox="0 0 220 136" className="h-full max-h-[115px] w-full" role="img" aria-label={ex.exhibitTitle}>
                              <AlmirahScene scene={ex.scene} active={isSel || isHov} />
                            </svg>
                          </div>
                          <div className="px-2.5 py-2" style={{ background: isSel ? "#F7F1E5" : "#FFFFFF" }}>
                            <span className="font-mono text-[8.5px] uppercase tracking-[0.06em]" style={{ color: isSel ? "#967542" : "#B89A5E" }}>
                              {ex.id} · {ex.visibility}
                            </span>
                            <p className="truncate text-[12.5px] font-semibold leading-tight" style={{ color: "#202124" }}>
                              {ex.name}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <AlmirahPlinth
              secretFound={secretFound}
              onToggleSecret={() => setSecretFound((v) => !v)}
            />
          </div>

          {/* RIGHT GUARDIAN: Full-Scale White-Marble Seated Lord Vishnu */}
          <figure className="pointer-events-none hidden w-full flex-col items-center justify-end pb-1 lg:flex">
            <img
              src="/images/sculptures/vishnu-marble.jpg?v=2"
              alt="White marble seated sculpture of Lord Vishnu"
              className="h-[390px] w-full object-contain object-bottom mix-blend-multiply xl:h-[465px]"
            />
            <figcaption
              className="mt-2 border-t pt-1.5 text-center font-serif text-[12px] italic tracking-[0.02em]"
              style={{ borderColor: "#D6C19A", color: "#967542" }}
            >
              Lord Vishnu
            </figcaption>
          </figure>
        </div>
      </div>

      {secretFound && (
        <div
          className="almirah-panel-open mt-3 flex flex-wrap items-center justify-between gap-3 border px-5 py-3.5"
          style={{ background: "#F7F1E5", borderColor: "#B89A5E", borderRadius: "3px" }}
        >
          <p className="font-serif text-[15px] italic" style={{ color: "#202124" }}>
            <span className="mr-2 font-mono text-[10px] not-italic uppercase tracking-[0.08em]" style={{ color: "#967542" }}>
              Hidden Plinth Compartment
            </span>
            &ldquo;{MICROCOPY.easterEgg}&rdquo;
          </p>
          <button
            type="button"
            onClick={() => setSecretFound(false)}
            className="font-mono text-[11px] uppercase tracking-[0.06em] underline"
            style={{ color: "#202124" }}
          >
            Re-seal
          </button>
        </div>
      )}

      {/* Opened Project Exhibit Panel */}
      {selectedExhibit && (
        <div
          ref={detailRef}
          className="almirah-panel-open mt-6 border bg-white"
          style={{ borderColor: "#B89A5E", borderRadius: "3px" }}
          role="region"
          aria-label={`Exhibit opened: ${selectedExhibit.name}`}
        >
          <div
            className="flex flex-wrap items-center justify-between gap-4 border-b px-5 py-4 sm:px-7"
            style={{ borderColor: "#E8E6E1", background: "#FAFAF8" }}
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em]" style={{ color: "#967542" }}>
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
                className="inline-flex h-9 w-9 items-center justify-center border bg-white hover:border-[#B89A5E]"
                style={{ borderColor: "#E8E6E1", borderRadius: "3px" }}
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => stepExhibit(1)}
                aria-label="Next exhibit"
                className="inline-flex h-9 w-9 items-center justify-center border bg-white hover:border-[#B89A5E]"
                style={{ borderColor: "#E8E6E1", borderRadius: "3px" }}
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                data-testid="close-exhibit-btn"
                onClick={closeExhibit}
                aria-label="Return to the Gallery"
                className="inline-flex h-9 items-center gap-1.5 border bg-white px-3 text-[12px] font-semibold hover:border-[#B89A5E]"
                style={{ borderColor: "#E8E6E1", color: "#202124", borderRadius: "3px" }}
              >
                <X className="h-3.5 w-3.5" /> Return to the Gallery
              </button>
            </div>
          </div>

          <div className="grid gap-8 p-5 sm:p-7 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <div className="overflow-hidden border bg-[#FAFAF8] p-4" style={{ borderColor: "#E8E6E1" }}>
                <svg viewBox="0 0 220 136" className="h-auto w-full" role="img" aria-label={selectedExhibit.exhibitTitle}>
                  <AlmirahScene scene={selectedExhibit.scene} active={true} />
                </svg>
              </div>
              {selectedExhibit.screenshot && (
                <figure className="overflow-hidden border" style={{ borderColor: "#E8E6E1", background: "#FFFFFF" }}>
                  <img
                    src={selectedExhibit.screenshot}
                    alt={selectedExhibit.screenshotCaption ?? selectedExhibit.name}
                    className="max-h-[210px] w-full bg-[#FAFAF8] object-contain p-3"
                  />
                  <figcaption className="border-t px-4 py-2 text-[12px]" style={{ borderColor: "#E8E6E1", color: "#626262" }}>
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
                  <div className="border-t pt-4" style={{ borderColor: "#E8E6E1" }}>
                    <p className="technical-label mb-3" style={{ color: "#967542" }}>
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

              <div className="flex flex-wrap items-center gap-6 border-t pt-4" style={{ borderColor: "#E8E6E1" }}>
                {selectedExhibit.liveUrl && (
                  <a href={selectedExhibit.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-text">
                    Witness It in Operation <ArrowUpRight className="btn-arrow h-3.5 w-3.5" />
                  </a>
                )}
                {selectedExhibit.repoUrl && (
                  <a href={selectedExhibit.repoUrl} target="_blank" rel="noopener noreferrer" className="btn-text">
                    Examine the Blueprints <ArrowUpRight className="btn-arrow h-3.5 w-3.5" />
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
