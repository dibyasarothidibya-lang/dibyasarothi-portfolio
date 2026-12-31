import type { Metadata } from "next";
import { WORK_ITEMS } from "@/lib/portfolioData";
import { WorkIndexClient } from "@/components/WorkIndexClient";

export const metadata: Metadata = {
  title: "Engineering Work",
  description:
    "Index of public and private engineering systems, backend infrastructure, applied AI work, and experiments by Dibya Sarothi.",
};

export default function WorkPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <div className="max-w-3xl pb-10">
        <p className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#e56a17]">
          Engineering Work
        </p>
        <h1 className="mt-3 text-[38px] font-semibold tracking-[-0.03em] text-[#111110]">
          Systems, pipelines, and tools.
        </h1>
        <p className="mt-4 text-[16px] leading-[1.65] text-[#4a4945]">
          A complete index of public repositories and sanitized overviews of private systems I am building or have built. Items marked <span className="font-medium text-[#111110]">Private</span> omit source URLs, secrets, and proprietary implementation details.
        </p>
      </div>

      <WorkIndexClient items={WORK_ITEMS} />
    </div>
  );
}
