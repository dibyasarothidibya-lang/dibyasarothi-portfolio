import { SITE_PROFILE } from "@/lib/portfolioData";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#e5e2dc] bg-[#faf9f6]">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-6 py-8 sm:flex-row sm:items-center">
        <p className="text-[13.5px] text-[#5e5c56]">
          <span className="font-medium text-[#111110]">{SITE_PROFILE.name}</span>
          {" · "}
          {SITE_PROFILE.location}
        </p>

        <div className="flex flex-wrap items-center gap-6 text-[13px] text-[#5e5c56]">
          <a
            href={SITE_PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#111110]"
          >
            GitHub
          </a>
          <a
            href={SITE_PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#111110]"
          >
            LinkedIn
          </a>
          <a
            href={SITE_PROFILE.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#111110]"
          >
            WhatsApp
          </a>
          <a
            href={`mailto:${SITE_PROFILE.email}`}
            className="hover:text-[#111110]"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
