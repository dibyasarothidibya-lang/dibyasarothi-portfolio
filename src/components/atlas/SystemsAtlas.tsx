"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { ATLAS_DISTRICTS } from "@/data/atlasData";
import { WORK_ITEMS } from "@/lib/portfolioData";
import { StatusBadge } from "@/components/StatusBadge";

export function SystemsAtlas() {
  const [activeSlug, setActiveSlug] = useState<string>("mediguard-ai");
  const [panelOpen, setPanelOpen] = useState(false);

  const activeDistrict =
    ATLAS_DISTRICTS.find((d) => d.slug === activeSlug) ?? ATLAS_DISTRICTS[0];
  const activeWork = WORK_ITEMS.find((w) => w.slug === activeSlug);

  const activeIdx = ATLAS_DISTRICTS.findIndex((d) => d.slug === activeSlug);
  const goPrev = () =>
    setActiveSlug(
      ATLAS_DISTRICTS[(activeIdx - 1 + ATLAS_DISTRICTS.length) % ATLAS_DISTRICTS.length].slug
    );
  const goNext = () =>
    setActiveSlug(ATLAS_DISTRICTS[(activeIdx + 1) % ATLAS_DISTRICTS.length].slug);

  const selectDistrict = (slug: string) => {
    setActiveSlug(slug);
    setPanelOpen(true);
  };

  return (
    <div
      className="border"
      style={{
        background: "var(--color-surface)",
        borderColor: "var(--color-border)",
        borderRadius: "var(--radius-medium)",
      }}
    >
      {/* Top Bar */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3.5"
        style={{
          borderColor: "var(--color-border)",
          background: "var(--color-background)",
        }}
      >
        <div>
          <p className="technical-label" style={{ color: "var(--color-accent)" }}>
            The Living Systems Atlas
          </p>
          <p className="text-[13px]" style={{ color: "var(--color-muted)" }}>
            Select any district to inspect its architecture, purpose, and status.
          </p>
        </div>
        <span className="ds-tag">6 Connected Systems</span>
      </div>

      {/* Interactive SVG Atlas (Desktop / Tablet) */}
      <div className="hidden sm:block p-4">
        <svg
          viewBox="0 0 900 470"
          className="h-auto w-full"
          role="img"
          aria-label="Interactive miniature atlas of six software systems"
        >
          <defs>
            <pattern id="atlasDots" width="24" height="24" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="0.9" fill="#242424" fillOpacity="0.1" />
            </pattern>
          </defs>

          <rect width="900" height="470" fill="#F7F6F3" rx="4" />
          <rect width="900" height="470" fill="url(#atlasDots)" rx="4" />

          {/* Orthogonal connecting conduits */}
          <g stroke="#D7D4CE" strokeWidth="2" fill="none">
            <path d="M 264 134 H 340" />
            <path d="M 560 134 H 642" />
            <path d="M 166 188 V 294" />
            <path d="M 450 244 V 312" />
            <path d="M 740 188 V 294" />
            <path d="M 282 346 H 352" />
            <path d="M 548 346 H 626" />
          </g>

          {/* Subtle moving signal pulses along core pathways */}
          <g>
            <circle r="3.5" fill="#FF5E1F">
              <animateMotion dur="5s" repeatCount="indefinite" path="M 264 134 H 340" />
            </circle>
            <circle r="3.5" fill="#FF5E1F">
              <animateMotion dur="5.6s" begin="1s" repeatCount="indefinite" path="M 560 134 H 642" />
            </circle>
            <circle r="3" fill="#242424">
              <animateMotion dur="4.8s" begin="0.5s" repeatCount="indefinite" path="M 450 244 V 312" />
            </circle>
            <circle r="3" fill="#287A58">
              <animateMotion dur="6s" begin="1.8s" repeatCount="indefinite" path="M 282 346 H 352" />
            </circle>
            <circle r="3" fill="#FF5E1F">
              <animateMotion dur="5.2s" begin="0.9s" repeatCount="indefinite" path="M 548 346 H 626" />
            </circle>
          </g>

          {/* Interactive Districts */}
          {ATLAS_DISTRICTS.map((d) => {
            const isActive = d.slug === activeSlug;
            const strokeColor = isActive
              ? "#FF5E1F"
              : d.accent === "charcoal"
              ? "#242424"
              : d.accent === "teal"
              ? "#287A58"
              : "#D7D4CE";

            return (
              <g
                key={d.slug}
                transform={`translate(${d.x}, ${d.y})`}
                role="button"
                tabIndex={0}
                aria-label={`${d.name}: ${d.districtTitle}`}
                onClick={() => selectDistrict(d.slug)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    selectDistrict(d.slug);
                  }
                }}
                style={{ cursor: "pointer", outline: "none" }}
              >
                {/* Offset isometric base plate */}
                <rect
                  x="6"
                  y="6"
                  width={d.w}
                  height={d.h}
                  rx="4"
                  fill={isActive ? "#FFF1E9" : "#E7E5E1"}
                />
                {/* Main district surface */}
                <rect
                  x="0"
                  y="0"
                  width={d.w}
                  height={d.h}
                  rx="4"
                  fill="#FFFFFF"
                  stroke={strokeColor}
                  strokeWidth={isActive ? 2 : 1.25}
                />
                {/* Top accent bar */}
                <rect
                  x="0"
                  y="0"
                  width={d.w}
                  height="6"
                  rx="2"
                  fill={
                    d.accent === "orange"
                      ? "#FF5E1F"
                      : d.accent === "teal"
                      ? "#287A58"
                      : "#242424"
                  }
                />
                {/* Tag */}
                <text
                  x="16"
                  y="28"
                  fill={isActive ? "#FF5E1F" : "#777777"}
                  fontSize="9.5"
                  fontWeight="600"
                  letterSpacing="0.6"
                  fontFamily="var(--font-inter), sans-serif"
                >
                  {d.tag}
                </text>
                {/* District Name */}
                <text
                  x="16"
                  y="54"
                  fill="#242424"
                  fontSize="16"
                  fontWeight="700"
                  fontFamily="var(--font-inter-tight), sans-serif"
                >
                  {d.name}
                </text>
                {/* District Metaphor */}
                <text
                  x="16"
                  y="73"
                  fill="#505050"
                  fontSize="11"
                  fontWeight="500"
                  fontFamily="var(--font-inter), sans-serif"
                >
                  {d.districtTitle}
                </text>
                {/* Mini role caption */}
                <text
                  x="16"
                  y={d.h - 14}
                  fill="#777777"
                  fontSize="10"
                  fontFamily="var(--font-inter), sans-serif"
                >
                  {d.role}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Mobile Touch-Friendly District List */}
      <div className="grid grid-cols-2 gap-2 p-4 sm:hidden">
        {ATLAS_DISTRICTS.map((d) => {
          const isActive = d.slug === activeSlug;
          return (
            <button
              key={d.slug}
              type="button"
              onClick={() => selectDistrict(d.slug)}
              className="border p-3 text-left"
              style={{
                borderRadius: "var(--radius-small)",
                background: "var(--color-background)",
                borderColor: isActive ? "var(--color-accent)" : "var(--color-border)",
              }}
            >
              <p className="text-[11px] font-semibold" style={{ color: isActive ? "var(--color-accent)" : "var(--color-muted)" }}>
                {d.tag}
              </p>
              <p className="mt-0.5 text-[14px] font-semibold" style={{ color: "var(--color-ink)" }}>
                {d.name}
              </p>
              <p className="mt-0.5 text-[11.5px]" style={{ color: "var(--color-muted)" }}>
                {d.districtTitle}
              </p>
            </button>
          );
        })}
      </div>

      {/* Inline District Information Panel */}
      {activeWork && (panelOpen || true) && (
        <div
          className="border-t p-5 sm:p-6"
          style={{
            background: "var(--color-background)",
            borderColor: "var(--color-border)",
          }}
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="technical-label" style={{ color: "var(--color-accent)" }}>
                  {activeDistrict.districtTitle}
                </span>
                <StatusBadge status={activeWork.status} />
                {activeWork.visibility === "Private" && (
                  <span className="ds-tag">Private</span>
                )}
              </div>
              <h3 className="type-subheading mt-2">{activeWork.name}</h3>
              <p className="type-support mt-2">{activeWork.shortDescription}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {activeWork.technologies.map((tech) => (
                  <span key={tech} className="ds-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous district"
                className="inline-flex h-9 w-9 items-center justify-center border hover:border-[var(--color-ink)]"
                style={{
                  borderColor: "var(--color-border-strong)",
                  borderRadius: "var(--radius-small)",
                  color: "var(--color-ink)",
                }}
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next district"
                className="inline-flex h-9 w-9 items-center justify-center border hover:border-[var(--color-ink)]"
                style={{
                  borderColor: "var(--color-border-strong)",
                  borderRadius: "var(--radius-small)",
                  color: "var(--color-ink)",
                }}
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              {panelOpen && (
                <button
                  type="button"
                  onClick={() => setPanelOpen(false)}
                  aria-label="Collapse selection highlight"
                  className="inline-flex h-9 w-9 items-center justify-center border hover:border-[var(--color-ink)]"
                  style={{
                    borderColor: "var(--color-border-strong)",
                    borderRadius: "var(--radius-small)",
                    color: "var(--color-muted)",
                  }}
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-6">
            <a href="#work" className="btn-text">
              Explore full case study <ArrowUpRight className="btn-arrow h-3.5 w-3.5" />
            </a>
            {activeWork.liveUrl && (
              <a
                href={activeWork.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-text"
              >
                Live Demo <ArrowUpRight className="btn-arrow h-3.5 w-3.5" />
              </a>
            )}
            {activeWork.repoUrl && (
              <a
                href={activeWork.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-text"
              >
                GitHub <ArrowUpRight className="btn-arrow h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
