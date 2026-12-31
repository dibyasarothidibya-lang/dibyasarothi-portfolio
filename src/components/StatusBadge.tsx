import type { ProjectStatus } from "@/lib/portfolioData";

export function StatusBadge({ status }: { status: ProjectStatus }) {
  const styles: Record<ProjectStatus, React.CSSProperties> = {
    Shipped: {
      background: "#FFFFFF",
      color: "var(--color-success)",
      borderColor: "var(--color-success)",
    },
    Functional: {
      background: "var(--color-surface)",
      color: "var(--color-body)",
      borderColor: "var(--color-border-strong)",
    },
    "Active Development": {
      background: "var(--color-accent-tint)",
      color: "var(--color-accent-hover)",
      borderColor: "var(--color-accent)",
    },
    "Architecture Concept": {
      background: "var(--color-surface-alt)",
      color: "var(--color-muted)",
      borderColor: "var(--color-border-strong)",
    },
  };

  return (
    <span
      className="technical-label inline-flex items-center border px-2 py-0.5"
      style={{
        ...styles[status],
        borderRadius: "var(--radius-small)",
      }}
    >
      {status}
    </span>
  );
}
