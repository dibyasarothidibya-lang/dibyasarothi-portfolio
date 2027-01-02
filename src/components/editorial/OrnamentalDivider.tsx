export function OrnamentalDivider() {
  return (
    <div className="my-2 flex items-center gap-3" aria-hidden="true">
      <span className="h-px flex-1" style={{ background: "var(--color-border)" }} />
      <span
        className="inline-block h-1.5 w-1.5 rotate-45"
        style={{ background: "var(--color-accent)" }}
      />
      <span className="h-px flex-1" style={{ background: "var(--color-border)" }} />
    </div>
  );
}
