"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { SURPRISE_FACTS } from "@/data/atlasData";

export function SurpriseMe() {
  const [idx, setIdx] = useState<number | null>(null);

  const nextFact = () => {
    setIdx((prev) => {
      if (SURPRISE_FACTS.length <= 1) return 0;
      let next = Math.floor(Math.random() * SURPRISE_FACTS.length);
      if (next === prev) next = (next + 1) % SURPRISE_FACTS.length;
      return next;
    });
  };

  const current = idx !== null ? SURPRISE_FACTS[idx] : null;

  return (
    <div className="flex flex-col gap-3">
      <div>
        <button type="button" onClick={nextFact} className="btn-secondary">
          <span>Present a Curiosity</span>
          <ArrowUpRight className="h-4 w-4" style={{ color: "var(--color-accent)" }} />
        </button>
      </div>

      {current && (
        <div
          key={idx}
          className="border-l-2 px-4 py-3 text-[13.5px] leading-[1.6]"
          style={{
            background: "var(--color-accent-tint)",
            borderColor: "var(--color-accent)",
            color: "var(--color-ink)",
            borderRadius: "var(--radius-small)",
          }}
        >
          <span className="technical-label mr-2" style={{ color: "var(--color-accent)" }}>
            {current.project}
          </span>
          <span>{current.fact}</span>
        </div>
      )}
    </div>
  );
}
