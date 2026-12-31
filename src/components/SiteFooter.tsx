import Link from "next/link";
import { SITE_PROFILE } from "@/lib/portfolioData";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#e5e2dc] bg-[#faf9f6]">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-6 py-10 sm:flex-row sm:items-center">
        <div>
          <p className="text-[14px] font-medium text-[#111110]">
            {SITE_PROFILE.name}
          </p>
          <p className="mt-1 text-[13px] text-[#706e67]">
            {SITE_PROFILE.location} · Built with Next.js &amp; TypeScript
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-[13px] text-[#5e5c56]">
          <Link href="/work" className="hover:text-[#111110]">
            Engineering Work
          </Link>
          <Link href="/credentials" className="hover:text-[#111110]">
            Credentials
          </Link>
          <a
            href={SITE_PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#111110]"
          >
            GitHub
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
