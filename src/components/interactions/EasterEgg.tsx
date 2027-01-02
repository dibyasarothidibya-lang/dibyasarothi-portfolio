"use client";

import { useState } from "react";

export function EasterEgg() {
  const [clicks, setClicks] = useState(0);
  const found = clicks >= 5;

  return (
    <div className="inline-flex items-center gap-2">
      <button
        type="button"
        onClick={() => setClicks((c) => c + 1)}
        title="·"
        aria-label="Subtle brand dot"
        className="inline-block h-2 w-2 cursor-pointer transition-opacity hover:opacity-70"
        style={{
          background: found ? "var(--color-accent)" : "var(--color-border-strong)",
          borderRadius: "var(--radius-small)",
        }}
      />
      {found && (
        <span className="text-[12px]" style={{ color: "var(--color-muted)" }}>
          You weren&apos;t supposed to find this. But since you did, welcome to the interesting side of the internet.
        </span>
      )}
    </div>
  );
}
