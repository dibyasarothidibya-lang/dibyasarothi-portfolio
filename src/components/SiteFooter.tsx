import { SITE_PROFILE } from "@/lib/portfolioData";

export function SiteFooter() {
  return (
    <footer
      className="border-t"
      style={{
        background: "var(--color-background)",
        borderColor: "var(--color-border)",
      }}
    >
      <div className="ds-container flex flex-col justify-between gap-4 py-8 sm:flex-row sm:items-center">
        <p className="type-support" style={{ color: "var(--color-muted)" }}>
          <span className="font-medium" style={{ color: "var(--color-ink)" }}>
            {SITE_PROFILE.name}
          </span>
          {" · "}
          {SITE_PROFILE.location}
        </p>

        <div className="flex flex-wrap items-center gap-6 text-[14px]" style={{ color: "var(--color-body)" }}>
          <a
            href={SITE_PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[var(--color-accent)]"
          >
            GitHub
          </a>
          <a
            href={SITE_PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[var(--color-accent)]"
          >
            LinkedIn
          </a>
          <a
            href={SITE_PROFILE.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[var(--color-accent)]"
          >
            WhatsApp
          </a>
          <a
            href={`mailto:${SITE_PROFILE.email}`}
            className="transition-colors hover:text-[var(--color-accent)]"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
