import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Code2,
  FolderKanban,
  Layers,
  MapPin,
  Shield,
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EXPERIENCE_DATA } from "@/lib/experienceData";

export const metadata: Metadata = {
  title: "Engineering Experience & Professional Timeline",
  description:
    "Professional software engineering timeline, freelance contracts, independent product builds, and deliverables of Dibya Sarothi.",
  alternates: {
    canonical: "/experience/",
  },
};

export default function ExperiencePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-16">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Experience", href: "/experience/" },
        ]}
      />

      {/* Header */}
      <section className="space-y-4 pb-8 border-b border-[#e7e5e4]">
        <div className="text-xs font-mono uppercase tracking-widest text-[#0f766e] font-semibold">
          Career & Technical Track Record
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1c1917]">
          Engineering Experience & Roles
        </h1>
        <p className="text-base text-[#57534e] max-w-2xl leading-relaxed">
          Chronological record of independent software products engineered from concept to launch, freelance backend automation contracts, and civic technology initiatives.
        </p>
      </section>

      {/* Timeline */}
      <section className="space-y-10">
        {EXPERIENCE_DATA.map((exp, idx) => (
          <div
            key={exp.id}
            className="p-6 sm:p-8 bg-[#ffffff] border border-[#e7e5e4] rounded-xl space-y-5 shadow-xs relative"
          >
            {/* Header / Role Info */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-[#f4f4f0] pb-4">
              <div className="space-y-1">
                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-[#f0fdfa] text-[#0f766e] border border-[#ccfbf1] inline-block mb-1">
                  {exp.type}
                </span>
                <h2 className="text-xl font-bold text-[#1c1917] tracking-tight">
                  {exp.role}
                </h2>
                <div className="text-sm font-semibold text-[#57534e]">
                  {exp.organization}
                </div>
              </div>

              <div className="text-xs text-[#78716c] sm:text-right space-y-0.5 font-mono">
                <div>{exp.period}</div>
                <div className="flex sm:justify-end items-center gap-1 text-[#57534e]">
                  <MapPin className="w-3.5 h-3.5 text-[#a8a29e]" />
                  <span>{exp.location}</span>
                </div>
              </div>
            </div>

            {/* Summary */}
            <p className="text-sm text-[#1c1917] font-medium leading-relaxed bg-[#fbfbf9] p-3 rounded border border-[#e7e5e4]">
              {exp.summary}
            </p>

            {/* Responsibilities */}
            <div className="space-y-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#78716c]">
                Key Engineering Responsibilities:
              </div>
              <ul className="space-y-1.5 text-xs text-[#57534e]">
                {exp.responsibilities.map((resp, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0f766e] mt-1.5 shrink-0" />
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Deliverables */}
            <div className="space-y-2 pt-2 border-t border-[#f4f4f0]">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#78716c]">
                Verified Deliverables:
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {exp.deliverables.map((deliv, i) => (
                  <div
                    key={i}
                    className="p-2.5 bg-[#f4f4f0] rounded text-xs text-[#1c1917] flex items-start gap-2"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0f766e] mt-0.5 shrink-0" />
                    <span>{deliv}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack & Action Links */}
            <div className="pt-3 border-t border-[#f4f4f0] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="flex flex-wrap gap-1">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 bg-[#f4f4f0] text-[#57534e] rounded text-[11px] font-mono"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {exp.verificationLink && (
                <Link
                  href={exp.verificationLink}
                  className="font-semibold text-[#0f766e] hover:text-[#115e59] flex items-center gap-1 shrink-0"
                >
                  <span>{exp.verificationLabel || "View Verification"}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
