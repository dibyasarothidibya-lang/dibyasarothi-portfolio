import type { ProjectStatus } from "@/lib/portfolioData";

const STYLES: Record<ProjectStatus, string> = {
  Shipped: "bg-[#eef7f1] text-[#1f5c37] border-[#cfe6d6]",
  Functional: "bg-[#f1f5f9] text-[#2c4a63] border-[#d3dfe9]",
  "Active Development": "bg-[#fff4ec] text-[#a8490b] border-[#f5cfb4]",
  "Architecture Concept": "bg-[#f4f3ef] text-[#57554e] border-[#e2dfd7]",
};

export function StatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span
      className={`font-mono-tech inline-flex items-center border px-2 py-0.5 text-[11px] font-medium ${STYLES[status]}`}
    >
      {status}
    </span>
  );
}
