import type { Metadata } from "next";
import Link from "next/link";
import {
  Award,
  BookOpen,
  CheckCircle2,
  FileCheck,
  GraduationCap,
  Globe,
  Shield,
  Star,
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EDUCATION_DATA } from "@/lib/educationData";

export const metadata: Metadata = {
  title: "Education, Qualifications & Certifications",
  description:
    "Verified academic history, IELTS Academic credentials, technical certifications, and honors of Dibya Sarothi.",
  alternates: {
    canonical: "/education/",
  },
};

export default function EducationPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-16">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Education", href: "/education/" },
        ]}
      />

      {/* Header */}
      <section className="space-y-4 pb-8 border-b border-[#e7e5e4]">
        <div className="text-xs font-mono uppercase tracking-widest text-[#0f766e] font-semibold">
          Academic Credentials & Verification
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1c1917]">
          Education & Academic Background
        </h1>
        <p className="text-base text-[#57534e] max-w-2xl leading-relaxed">
          Comprehensive record of formal secondary science education, standardized English language proficiency, specialized technical bootcamps, and institutional honors.
        </p>
      </section>

      {/* 1. FORMAL SECONDARY EDUCATION */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <GraduationCap className="w-5 h-5 text-[#0f766e]" />
          <h2 className="text-xl font-bold text-[#1c1917] tracking-tight">
            Formal Academic Qualifications
          </h2>
        </div>

        <div className="space-y-6">
          {EDUCATION_DATA.formalEducation.map((edu, idx) => (
            <div
              key={idx}
              className="p-6 bg-[#ffffff] border border-[#e7e5e4] rounded-xl space-y-4 shadow-xs"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#f4f4f0] pb-3">
                <div>
                  <h3 className="font-bold text-lg text-[#1c1917]">
                    {edu.degree}
                  </h3>
                  <p className="text-xs text-[#78716c]">
                    {edu.field} • {edu.location}
                  </p>
                </div>
                <div className="text-right">
                  <span className="inline-block px-2.5 py-1 rounded bg-[#f0fdfa] text-[#0f766e] font-bold text-sm border border-[#ccfbf1]">
                    {edu.result}
                  </span>
                  <div className="text-[11px] text-[#78716c] mt-0.5 font-mono">
                    {edu.yearOrPeriod}
                  </div>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-[#57534e] leading-relaxed">
                {edu.description}
              </p>

              <div className="space-y-1.5 pt-1">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#78716c]">
                  Academic Highlights:
                </div>
                {edu.highlights.map((h, i) => (
                  <div key={i} className="text-xs text-[#57534e] flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0f766e] mt-0.5 shrink-0" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. STANDARDIZED LANGUAGE PROFICIENCY */}
      <section className="p-6 sm:p-8 bg-[#f0fdfa] border border-[#ccfbf1] rounded-xl space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Globe className="w-5 h-5 text-[#0f766e]" />
            <h2 className="text-lg font-bold text-[#1c1917]">
              Standardized Language Proficiency
            </h2>
          </div>
          <span className="px-2.5 py-0.5 rounded-full bg-[#ccfbf1] text-[#0f766e] text-xs font-semibold">
            Verified
          </span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-[#ffffff] rounded-lg border border-[#ccfbf1]">
          <div>
            <div className="font-bold text-base text-[#1c1917]">
              {EDUCATION_DATA.languageProficiency.test}
            </div>
            <div className="text-xs text-[#78716c]">
              Evaluated for international university academic readiness.
            </div>
          </div>
          <div className="text-2xl font-black text-[#0f766e] font-mono">
            {EDUCATION_DATA.languageProficiency.overall}
          </div>
        </div>

        <p className="text-xs text-[#57534e] leading-relaxed">
          {EDUCATION_DATA.languageProficiency.notes}
        </p>
      </section>

      {/* 3. TECHNICAL CERTIFICATIONS & PRACTICUMS */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-[#0f766e]" />
          <h2 className="text-xl font-bold text-[#1c1917] tracking-tight">
            Specialized Technical Coursework & Certifications
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {EDUCATION_DATA.certifications.map((cert, idx) => (
            <div
              key={idx}
              className="p-5 bg-[#ffffff] border border-[#e7e5e4] rounded-lg space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-[#78716c]">
                  <span className="font-semibold text-[#0f766e]">{cert.issuer}</span>
                  <span className="font-mono">{cert.year}</span>
                </div>
                <h3 className="font-bold text-sm text-[#1c1917]">
                  {cert.title}
                </h3>
                {cert.instructorOrTrack && (
                  <p className="text-xs text-[#78716c] italic">
                    Track: {cert.instructorOrTrack}
                  </p>
                )}
                <p className="text-xs text-[#57534e] leading-relaxed">
                  {cert.focus}
                </p>
              </div>

              <div className="flex flex-wrap gap-1 pt-2 border-t border-[#f4f4f0]">
                {cert.skills.map((s) => (
                  <span
                    key={s}
                    className="px-2 py-0.5 bg-[#f4f4f0] text-[#57534e] rounded text-[11px] font-mono"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. HONORS, AWARDS & LEADERSHIP */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <Award className="w-5 h-5 text-[#0f766e]" />
          <h2 className="text-xl font-bold text-[#1c1917] tracking-tight">
            Leadership & Academic Recognitions
          </h2>
        </div>

        <div className="space-y-4">
          {EDUCATION_DATA.honorsAndLeadership.map((honor, idx) => (
            <div
              key={idx}
              className="p-5 bg-[#ffffff] border border-[#e7e5e4] rounded-lg space-y-2"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <h3 className="font-bold text-base text-[#1c1917]">
                  {honor.title}
                </h3>
                <span className="text-xs font-mono font-medium text-[#0f766e] bg-[#f0fdfa] px-2 py-0.5 rounded border border-[#ccfbf1] w-fit">
                  {honor.year}
                </span>
              </div>
              <div className="text-xs text-[#78716c] font-medium">
                {honor.organization} • {honor.context}
              </div>
              <p className="text-xs sm:text-sm text-[#57534e] leading-relaxed">
                {honor.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. ACADEMIC GOALS & VISION */}
      <section className="p-8 bg-[#f4f4f0] border border-[#e7e5e4] rounded-xl space-y-4">
        <h2 className="text-lg font-bold text-[#1c1917]">
          {EDUCATION_DATA.academicAspirations.heading}
        </h2>
        <p className="text-sm text-[#57534e] leading-relaxed">
          {EDUCATION_DATA.academicAspirations.statement}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
          {EDUCATION_DATA.academicAspirations.focusAreas.map((area, i) => (
            <div
              key={i}
              className="p-3 bg-[#ffffff] rounded border border-[#e7e5e4] text-xs font-medium text-[#1c1917] flex items-center gap-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#0f766e]" />
              <span>{area}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
