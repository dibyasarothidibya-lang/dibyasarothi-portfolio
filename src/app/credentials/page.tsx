import type { Metadata } from "next";
import { VERIFIED_CREDENTIALS } from "@/lib/portfolioData";

export const metadata: Metadata = {
  title: "Credentials",
  description:
    "Verified education, language proficiency, coursework, and recognition for Dibya Sarothi.",
};

export default function CredentialsPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <p className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#e56a17]">
        Credentials
      </p>
      <h1 className="mt-3 text-[38px] font-semibold tracking-[-0.03em] text-[#111110]">
        Education, certifications &amp; recognition.
      </h1>
      <p className="mt-4 max-w-2xl text-[16px] leading-[1.65] text-[#4a4945]">
        A concise record of verified academic results, language proficiency, structured coursework, and leadership recognition.
      </p>

      {/* CloudCamp 2026 — Reserved, unpublished until official documents are supplied */}
      <section className="mt-12 border border-dashed border-[#cfccc4] bg-[#faf9f6] p-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#e56a17]">
            Pending Documentation
          </p>
          <span className="font-mono-tech border border-[#e5e2dc] bg-white px-2.5 py-0.5 text-[11px] text-[#706e67]">
            Unpublished
          </span>
        </div>
        <h2 className="mt-3 text-[20px] font-semibold text-[#111110]">
          CloudCamp 2026
        </h2>
        <p className="mt-2 max-w-2xl text-[14.5px] leading-[1.65] text-[#5e5c56]">
          Reserved section for the official CloudCamp 2026 certificate, issuing details, date, and verification link. Nothing is published here until the supporting documents are provided.
        </p>
      </section>

      {/* Formal Education */}
      <section className="mt-14 border-t border-[#e5e2dc] pt-10">
        <h2 className="font-mono-tech text-[12px] uppercase tracking-[0.12em] text-[#e56a17]">
          01 — Academic Results
        </h2>
        <div className="mt-5 divide-y divide-[#e5e2dc] border-y border-[#e5e2dc]">
          {VERIFIED_CREDENTIALS.education.map((edu) => (
            <div
              key={edu.title}
              className="flex flex-col justify-between gap-2 py-5 sm:flex-row sm:items-baseline"
            >
              <div>
                <p className="text-[16px] font-medium text-[#111110]">
                  {edu.title}
                </p>
                <p className="text-[14px] text-[#5e5c56]">{edu.organization}</p>
              </div>
              <div className="text-left sm:text-right">
                <p className="font-mono-tech text-[13px] font-medium text-[#111110]">
                  {edu.detail}
                </p>
                <p className="font-mono-tech text-[12px] text-[#706e67]">
                  {edu.period}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Language Proficiency */}
      <section className="mt-14 border-t border-[#e5e2dc] pt-10">
        <h2 className="font-mono-tech text-[12px] uppercase tracking-[0.12em] text-[#e56a17]">
          02 — Language Proficiency
        </h2>
        <div className="mt-5 flex flex-col justify-between gap-2 border-y border-[#e5e2dc] py-5 sm:flex-row sm:items-baseline">
          <div>
            <p className="text-[16px] font-medium text-[#111110]">
              {VERIFIED_CREDENTIALS.language.title}
            </p>
            <p className="text-[14px] text-[#5e5c56]">
              {VERIFIED_CREDENTIALS.language.organization}
            </p>
          </div>
          <div className="text-left sm:text-right">
            <p className="font-mono-tech text-[13px] font-medium text-[#111110]">
              {VERIFIED_CREDENTIALS.language.detail}
            </p>
            <p className="font-mono-tech text-[12px] text-[#706e67]">
              {VERIFIED_CREDENTIALS.language.period}
            </p>
          </div>
        </div>
      </section>

      {/* Coursework */}
      <section className="mt-14 border-t border-[#e5e2dc] pt-10">
        <h2 className="font-mono-tech text-[12px] uppercase tracking-[0.12em] text-[#e56a17]">
          03 — Structured Coursework
        </h2>
        <div className="mt-5 divide-y divide-[#e5e2dc] border-y border-[#e5e2dc]">
          {VERIFIED_CREDENTIALS.coursework.map((c) => (
            <div
              key={c.title}
              className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-baseline"
            >
              <div>
                <p className="text-[15.5px] font-medium text-[#111110]">
                  {c.title}
                </p>
                <p className="text-[13.5px] text-[#5e5c56]">{c.issuer}</p>
              </div>
              <span className="font-mono-tech text-[12px] text-[#706e67]">
                {c.year}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Leadership & Recognition */}
      <section className="mt-14 border-t border-[#e5e2dc] pt-10">
        <h2 className="font-mono-tech text-[12px] uppercase tracking-[0.12em] text-[#e56a17]">
          04 — Leadership &amp; Recognition
        </h2>
        <div className="mt-5 divide-y divide-[#e5e2dc] border-y border-[#e5e2dc]">
          {VERIFIED_CREDENTIALS.recognition.map((r) => (
            <div key={r.title} className="py-5">
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                <p className="text-[16px] font-medium text-[#111110]">
                  {r.title}
                </p>
                <span className="font-mono-tech text-[12px] text-[#706e67]">
                  {r.period}
                </span>
              </div>
              <p className="mt-0.5 text-[13.5px] text-[#5e5c56]">
                {r.organization}
              </p>
              <p className="mt-2 text-[14.5px] leading-[1.6] text-[#4a4945]">
                {r.detail}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
