import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE_PROFILE, VERIFIED_CREDENTIALS } from "@/lib/portfolioData";

export const metadata: Metadata = {
  title: "About",
  description: "Background, engineering interests, and education of Dibya Sarothi.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <p className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#e56a17]">
        About
      </p>
      <h1 className="mt-3 text-[38px] font-semibold tracking-[-0.03em] text-[#111110]">
        {SITE_PROFILE.name}
      </h1>
      <p className="mt-2 font-mono-tech text-[12.5px] text-[#706e67]">
        {SITE_PROFILE.location}
      </p>

      <div className="mt-10 space-y-5 text-[16px] leading-[1.75] text-[#2c2b28]">
        <p>
          I am a software developer based in Dhaka, Bangladesh. I spend most of my time building backend services, full-stack web applications, and data automation tools using Python and TypeScript.
        </p>
        <p>
          What draws me to engineering is taking a messy, practical problem—verifying medicine records, unifying scattered commerce orders, isolating multi-tenant workspaces, or automating repetitive data pipelines—and turning it into a system with clear boundaries and predictable behavior.
        </p>
        <p>
          Alongside shipping projects, I am working steadily through computer science fundamentals: data structures and algorithms, relational database modeling, and backend system design.
        </p>
      </div>

      <section className="mt-14 border-t border-[#e5e2dc] pt-10">
        <h2 className="font-mono-tech text-[12px] uppercase tracking-[0.12em] text-[#e56a17]">
          Technical Interests
        </h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 text-[15px] text-[#2c2b28]">
          <li className="border-t border-[#ece9e2] pt-3">
            Backend engineering &amp; API architecture
          </li>
          <li className="border-t border-[#ece9e2] pt-3">
            Relational database design &amp; multi-tenancy
          </li>
          <li className="border-t border-[#ece9e2] pt-3">
            Data structures, algorithms &amp; problem solving
          </li>
          <li className="border-t border-[#ece9e2] pt-3">
            Practical AI backed by deterministic validation
          </li>
        </ul>
      </section>

      <section className="mt-14 border-t border-[#e5e2dc] pt-10">
        <h2 className="font-mono-tech text-[12px] uppercase tracking-[0.12em] text-[#e56a17]">
          Education
        </h2>
        <div className="mt-5 divide-y divide-[#e5e2dc] border-y border-[#e5e2dc]">
          {VERIFIED_CREDENTIALS.education.map((edu) => (
            <div
              key={edu.title}
              className="flex flex-col justify-between gap-2 py-5 sm:flex-row sm:items-baseline"
            >
              <div>
                <p className="text-[15.5px] font-medium text-[#111110]">
                  {edu.title}
                </p>
                <p className="text-[13.5px] text-[#5e5c56]">{edu.organization}</p>
              </div>
              <div className="text-left sm:text-right">
                <p className="font-mono-tech text-[12.5px] font-medium text-[#111110]">
                  {edu.detail}
                </p>
                <p className="font-mono-tech text-[11.5px] text-[#706e67]">
                  {edu.period}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-12 flex flex-wrap gap-6 text-[14.5px] font-medium">
        <Link
          href="/work"
          className="inline-flex items-center gap-1.5 text-[#111110] hover:text-[#e56a17]"
        >
          Explore Engineering Work
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href="/credentials"
          className="inline-flex items-center gap-1.5 text-[#5e5c56] hover:text-[#111110]"
        >
          View Credentials
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
