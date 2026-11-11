import type { Metadata } from "next";
import { Award, CheckCircle2, Shield, Star, Trophy } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ACHIEVEMENTS_DATA } from "@/lib/achievementsData";

export const metadata: Metadata = {
  title: "Achievements, Honors & Leadership Milestones",
  description:
    "Verified academic achievements, BNCC military cadet honors, technical system deployments, and creative scriptwriting awards of Dibya Sarothi.",
  alternates: {
    canonical: "/achievements/",
  },
};

export default function AchievementsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-16">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Achievements", href: "/achievements/" },
        ]}
      />

      {/* Header */}
      <section className="space-y-4 pb-8 border-b border-[#e7e5e4]">
        <div className="text-xs font-mono uppercase tracking-widest text-[#0f766e] font-semibold">
          Verified Honors & Milestones
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1c1917]">
          Achievements & Recognition
        </h1>
        <p className="text-base text-[#57534e] max-w-2xl leading-relaxed">
          Honors earned across academic examinations, national cadet corps leadership, software systems engineering, and creative writing.
        </p>
      </section>

      {/* Grid of Achievements */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {ACHIEVEMENTS_DATA.map((ach) => (
          <div
            key={ach.id}
            className="p-6 bg-[#ffffff] border border-[#e7e5e4] rounded-xl space-y-4 shadow-xs flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded bg-[#f0fdfa] text-[#0f766e] border border-[#ccfbf1] text-xs font-semibold">
                  {ach.badgeText}
                </span>
                <span className="text-xs text-[#78716c] font-mono">{ach.year}</span>
              </div>

              <div>
                <h2 className="text-lg font-bold text-[#1c1917] tracking-tight">
                  {ach.title}
                </h2>
                <p className="text-xs text-[#78716c] font-medium mt-0.5">
                  {ach.organization} • {ach.category}
                </p>
              </div>

              <p className="text-xs sm:text-sm text-[#57534e] leading-relaxed">
                {ach.summary}
              </p>

              <ul className="space-y-1.5 pt-2 border-t border-[#f4f4f0] text-xs text-[#57534e]">
                {ach.details.map((d, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0f766e] mt-0.5 shrink-0" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-3 border-t border-[#f4f4f0] flex items-center justify-between text-[11px] text-[#78716c]">
              <span>Status:</span>
              <span className="font-semibold text-[#0f766e]">Verified Milestone</span>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
