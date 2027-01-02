"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { VISITOR_JOURNEYS } from "@/data/atlasData";

export function VisitorJourneys() {
  const [selected, setSelected] = useState<string>("explorer");
  const current = VISITOR_JOURNEYS.find((j) => j.id === selected) ?? VISITOR_JOURNEYS[0];

  return (
    <div
      className="flex flex-col gap-3 border p-4 sm:flex-row sm:items-center sm:justify-between"
      style={{
        background: "var(--color-background)",
        borderColor: "var(--color-border)",
        borderRadius: "var(--radius-medium)",
      }}
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="technical-label mr-2" style={{ color: "var(--color-muted)" }}>
          Choose a journey:
        </span>
        {VISITOR_JOURNEYS.map((j) => {
          const active = j.id === selected;
          return (
            <button
              key={j.id}
              type="button"
              onClick={() => setSelected(j.id)}
              className="border px-3 py-1 text-[12.5px] font-medium transition-colors"
              style={{
                borderRadius: "var(--radius-small)",
                background: active ? "var(--color-ink)" : "var(--color-surface)",
                color: active ? "#FFFFFF" : "var(--color-body)",
                borderColor: active ? "var(--color-ink)" : "var(--color-border)",
              }}
            >
              {j.label}
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-4 text-[13px]">
        <span style={{ color: "var(--color-muted)" }}>{current.hint}</span>
        <a href={current.target} className="btn-text shrink-0 !text-[13px]">
          Go <ArrowRight className="btn-arrow h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}
