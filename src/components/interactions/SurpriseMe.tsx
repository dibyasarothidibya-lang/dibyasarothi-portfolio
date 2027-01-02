"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { CABINET_CURIOSITIES } from "@/data/cabinetData";

export function SurpriseMe() {
  const [idx, setIdx] = useState<number | null>(null);

  const nextFact = () => {
    setIdx((prev) => {
      if (CABINET_CURIOSITIES.length <= 1) return 0;
      let next = Math.floor(Math.random() * CABINET_CURIOSITIES.length);
      if (next === prev) next = (next + 1) % CABINET_CURIOSITIES.length;
      return next;
    });
  };

  const current = idx !== null ? CABINET_CURIOSITIES[idx] : null;

  return (
    <div
      className="flex flex-col gap-3 border p-4 sm:flex-row sm:items-center sm:justify-between"
      style={{
        background: "#FAF8F4",
        borderColor: "#D7D4CE",
        borderRadius: "4px",
      }}
    >
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={nextFact} className="btn-secondary !h-10 !px-4 !text-[13px]">
          <span>Present a Curiosity</span>
          <ArrowUpRight className="h-4 w-4" style={{ color: "var(--color-accent)" }} />
        </button>
        {!current && (
          <span className="font-serif text-[14px] italic" style={{ color: "var(--color-muted)" }}>
            A small drawer of verified engineering notes &amp; oddities.
          </span>
        )}
      </div>

      {current && (
        <div
          key={idx}
          className="border-l-2 px-4 py-2.5 text-[13.5px] leading-[1.55] sm:max-w-2xl"
          style={{
            background: "#F7F1E5",
            borderColor: "#B89A5E",
            color: "#242424",
            borderRadius: "2px",
          }}
        >
          <span className="font-mono text-[10.5px] uppercase tracking-[0.06em] mr-2" style={{ color: "#B89A5E" }}>
            {current.plate} · {current.project}
          </span>
          <span>{current.note}</span>
        </div>
      )}
    </div>
  );
}
