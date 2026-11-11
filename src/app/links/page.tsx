import type { Metadata } from "next";
import { ArrowUpRight, CheckCircle2, Globe, Mail, ShieldCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PROFILE_DATA } from "@/lib/profileData";

export const metadata: Metadata = {
  title: "Verified Links & Digital Directory",
  description:
    "Verified professional destinations, GitHub repositories, and verified digital footprint of Dibya Sarothi.",
  alternates: {
    canonical: "/links/",
  },
};

export default function LinksPage() {
  const verifiedLinks = [
    {
      title: "GitHub Organization & Personal Repositories",
      platform: "GitHub",
      url: "https://github.com/dibyasarothidibya-lang",
      handle: "dibyasarothidibya-lang",
      description: "Primary public code repositories, Django backend architectures, and open source civic technology projects.",
      svgPath: "M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z",
      verified: true,
    },
    {
      title: "Professional LinkedIn Profile",
      platform: "LinkedIn",
      url: "https://linkedin.com/in/dibyasarothidibya",
      handle: "dibyasarothidibya",
      description: "Professional networking, technical project updates, and verified academic credentials.",
      svgPath: "M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.64 1.64 0 1 0 0-3.28 1.64 1.64 0 0 0 0 3.28m1.4 9.74v-8.37H5.06v8.37h2.8z",
      verified: true,
    },
    {
      title: "Direct Engineering Inquiries",
      platform: "Email",
      url: "mailto:dibyasarothidibya@gmail.com",
      handle: "dibyasarothidibya@gmail.com",
      description: "Direct channel for technical discussions, software engineering opportunities, and university evaluation contact.",
      verified: true,
    },
    {
      title: "Canonical Domain & Portfolio Website",
      platform: "Web",
      url: "https://dibyasarothi.is-a.dev",
      handle: "dibyasarothi.is-a.dev",
      description: "Canonical personal digital identity and engineering publication platform.",
      verified: true,
    },
    {
      title: "MediGuard AI Subdomain Record",
      platform: "Web",
      url: "https://mediguard.dibyasarothi.is-a.dev",
      handle: "mediguard.dibyasarothi.is-a.dev",
      description: "Live web deployment of the MediGuard AI healthcare verification portal.",
      verified: true,
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-16">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Links", href: "/links/" },
        ]}
      />

      {/* Header */}
      <section className="space-y-4 pb-8 border-b border-[#e7e5e4]">
        <div className="text-xs font-mono uppercase tracking-widest text-[#0f766e] font-semibold">
          Digital Identity Verification
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1c1917]">
          Verified Profiles & Digital Footprint
        </h1>
        <p className="text-base text-[#57534e] max-w-2xl leading-relaxed">
          The verified digital identity network connecting code repositories, professional profiles, and live web deployments for Dibya Sarothi.
        </p>
      </section>

      {/* Verification Notice */}
      <div className="p-4 rounded-xl bg-[#f0fdfa] border border-[#ccfbf1] flex items-start gap-3">
        <ShieldCheck className="w-5 h-5 text-[#0f766e] shrink-0 mt-0.5" />
        <div className="text-xs text-[#57534e] space-y-1">
          <div className="font-bold text-[#1c1917]">Cryptographic & Domain Verification Statement</div>
          <p>
            All profiles listed below are independently owned and operated by Dibya Sarothi. Domain ownership of <code>dibyasarothi.is-a.dev</code> and <code>mediguard.dibyasarothi.is-a.dev</code> is cryptographically verified via GitHub DNS pull requests.
          </p>
        </div>
      </div>

      {/* Links List */}
      <section className="space-y-4">
        {verifiedLinks.map((link, idx) => (
          <a
            key={idx}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="p-6 bg-[#ffffff] border border-[#e7e5e4] rounded-xl hover:border-[#0f766e] hover:shadow-sm transition-all block group"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-[#f4f4f0] text-[#1c1917] group-hover:bg-[#f0fdfa] group-hover:text-[#0f766e] transition-colors shrink-0">
                  {link.svgPath ? (
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                      <path d={link.svgPath} />
                    </svg>
                  ) : link.platform === "Email" ? (
                    <Mail className="w-5 h-5" />
                  ) : (
                    <Globe className="w-5 h-5" />
                  )}
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h2 className="font-bold text-base text-[#1c1917] group-hover:text-[#0f766e] transition-colors">
                      {link.title}
                    </h2>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0f766e] bg-[#f0fdfa] px-2 py-0.5 rounded border border-[#ccfbf1]">
                      <CheckCircle2 className="w-3 h-3" />
                      Verified
                    </span>
                  </div>
                  <div className="text-xs font-mono text-[#0f766e]">
                    {link.handle}
                  </div>
                  <p className="text-xs text-[#57534e] leading-relaxed pt-1">
                    {link.description}
                  </p>
                </div>
              </div>

              <div className="shrink-0 flex items-center gap-1 text-xs font-semibold text-[#57534e] group-hover:text-[#0f766e] self-end sm:self-center">
                <span>Visit Destination</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </div>
          </a>
        ))}
      </section>
    </div>
  );
}
