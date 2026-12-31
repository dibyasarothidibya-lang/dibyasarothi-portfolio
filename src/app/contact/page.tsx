import type { Metadata } from "next";
import { ArrowUpRight, Mail } from "lucide-react";
import { SITE_PROFILE } from "@/lib/portfolioData";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Dibya Sarothi — email, GitHub, LinkedIn, and X.",
};

const LINKS = [
  {
    label: "Email",
    value: SITE_PROFILE.email,
    href: `mailto:${SITE_PROFILE.email}`,
    note: "Direct engineering inquiries and collaborations",
  },
  {
    label: "WhatsApp",
    value: `+880 ${SITE_PROFILE.whatsapp.slice(1)} (${SITE_PROFILE.whatsapp})`,
    href: SITE_PROFILE.whatsappUrl,
    note: "Direct message on WhatsApp",
  },
  {
    label: "GitHub",
    value: "github.com/dibyasarothidibya-lang",
    href: SITE_PROFILE.github,
    note: "Public repositories and open-source code",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/dibya-sarothi-simanta-b1a82235a",
    href: SITE_PROFILE.linkedin,
    note: "Professional profile and background",
  },
  {
    label: "X",
    value: "@Dibyasarothi",
    href: SITE_PROFILE.x,
    note: "Occasional updates on projects and learning",
  },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <p className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#e56a17]">
        Contact
      </p>
      <h1 className="mt-3 text-[38px] font-semibold tracking-[-0.03em] text-[#111110]">
        Get in touch.
      </h1>
      <p className="mt-4 max-w-xl text-[16px] leading-[1.65] text-[#4a4945]">
        Email is the fastest way to reach me regarding software engineering work, technical discussions, or collaboration.
      </p>

      <div className="mt-10 divide-y divide-[#e5e2dc] border-y border-[#e5e2dc]">
        {LINKS.map((item) => (
          <a
            key={item.label}
            href={item.href}
            target={item.label === "Email" ? undefined : "_blank"}
            rel={item.label === "Email" ? undefined : "noopener noreferrer"}
            className="group flex flex-col justify-between gap-2 py-6 transition-colors hover:bg-[#faf9f6] sm:flex-row sm:items-center sm:px-3"
          >
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#706e67]">
                {item.label}
              </p>
              <p className="mt-1 text-[17px] font-medium text-[#111110] group-hover:text-[#e56a17]">
                {item.value}
              </p>
              <p className="mt-0.5 text-[13.5px] text-[#5e5c56]">{item.note}</p>
            </div>
            {item.label === "Email" ? (
              <Mail className="h-4 w-4 shrink-0 text-[#706e67] group-hover:text-[#e56a17]" />
            ) : (
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#706e67] group-hover:text-[#e56a17]" />
            )}
          </a>
        ))}
      </div>
    </div>
  );
}
