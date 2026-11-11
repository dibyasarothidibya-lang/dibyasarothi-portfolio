import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Code2,
  Database,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Shield,
  Terminal,
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PROFILE_DATA } from "@/lib/profileData";
import { EDUCATION_DATA } from "@/lib/educationData";
import { PROJECTS } from "@/lib/projectsData";

export const metadata: Metadata = {
  title: "Personal Profile & Digital Identity",
  description:
    "Comprehensive engineering profile, core philosophies, technical disciplines, and background of Dibya Sarothi.",
  alternates: {
    canonical: "/profile/",
  },
};

export default function ProfilePage() {
  const profileJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: {
      "@type": "Person",
      name: PROFILE_DATA.name,
      jobTitle: PROFILE_DATA.title,
      description: PROFILE_DATA.summary,
      image: "https://dibyasarothi.is-a.dev/images/dibya.png",
      email: PROFILE_DATA.email,
      address: {
        "@type": "PostalAddress",
        addressCountry: "Bangladesh",
      },
      sameAs: PROFILE_DATA.externalProfiles.map((p) => p.url),
    },
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd) }}
      />

      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Profile", href: "/profile/" },
        ]}
      />

      {/* 1. IDENTITY HEADER */}
      <section className="p-8 sm:p-10 bg-[#ffffff] border border-[#e7e5e4] rounded-2xl shadow-xs">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-4 lg:col-span-3">
            <div className="relative aspect-4/5 w-full rounded-xl overflow-hidden bg-[#f4f4f0] border border-[#e7e5e4]">
              <Image
                src="/images/dibya.png"
                alt="Dibya Sarothi"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 250px"
                className="object-cover object-top"
              />
            </div>
            <div className="mt-4 space-y-2">
              <div className="flex items-center gap-2 text-xs text-[#0f766e] font-semibold">
                <CheckCircle2 className="w-4 h-4" />
                <span>Verified Independent Engineer</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-[#78716c]">
                <MapPin className="w-4 h-4 text-[#a8a29e]" />
                <span>Bangladesh</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-8 lg:col-span-9 space-y-4">
            <div className="space-y-1">
              <div className="text-xs font-mono uppercase tracking-widest text-[#0f766e] font-semibold">
                Digital Identity Record
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1c1917]">
                {PROFILE_DATA.name}
              </h1>
              <p className="text-base sm:text-lg text-[#57534e] font-medium">
                {PROFILE_DATA.title}
              </p>
            </div>

            <p className="text-sm sm:text-base text-[#57534e] leading-relaxed">
              {PROFILE_DATA.summary}
            </p>

            {/* Philosophy Box */}
            <div className="p-4 rounded-lg bg-[#f0fdfa] border border-[#ccfbf1] text-xs space-y-1">
              <div className="font-bold text-[#0f766e] uppercase tracking-wider">
                Core Engineering Axiom
              </div>
              <div className="text-sm font-semibold text-[#1c1917]">
                &ldquo;{PROFILE_DATA.philosophy}&rdquo;
              </div>
              <p className="text-[#57534e] leading-relaxed">
                {PROFILE_DATA.philosophyDetail}
              </p>
            </div>

            {/* Verified External Connections */}
            <div className="pt-2 flex flex-wrap gap-2 text-xs">
              {PROFILE_DATA.externalProfiles.map((prof) => (
                <a
                  key={prof.platform}
                  href={prof.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-md bg-[#f4f4f0] border border-[#e7e5e4] text-[#1c1917] font-medium hover:bg-[#e7e5e4] transition-colors flex items-center gap-1.5"
                >
                  <span>{prof.platform}:</span>
                  <span className="font-mono text-[#0f766e]">{prof.username}</span>
                  <ArrowUpRight className="w-3 h-3 text-[#78716c]" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. ENGINEERING PRINCIPLES */}
      <section className="space-y-6">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-[#0f766e] mb-1">
            Foundation
          </div>
          <h2 className="text-2xl font-bold text-[#1c1917] tracking-tight">
            Architectural & Engineering Principles
          </h2>
          <p className="text-sm text-[#57534e]">
            The standards that dictate how I design, validate, and ship production software.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROFILE_DATA.engineeringPrinciples.map((prin, i) => (
            <div
              key={i}
              className="p-6 bg-[#ffffff] border border-[#e7e5e4] rounded-xl space-y-3 shadow-xs"
            >
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#f0fdfa] text-[#0f766e] text-xs font-bold flex items-center justify-center border border-[#ccfbf1]">
                  0{i + 1}
                </span>
                <h3 className="font-bold text-[#1c1917] text-base">{prin.title}</h3>
              </div>
              <div className="text-xs font-semibold text-[#0f766e] italic">
                &ldquo;{prin.statement}&rdquo;
              </div>
              <p className="text-xs text-[#57534e] leading-relaxed">
                {prin.explanation}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. TECHNICAL DISCIPLINES BREAKDOWN */}
      <section className="space-y-6">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-[#0f766e] mb-1">
            Proficiencies
          </div>
          <h2 className="text-2xl font-bold text-[#1c1917] tracking-tight">
            Technical Disciplines & Stack
          </h2>
        </div>

        <div className="space-y-4">
          {PROFILE_DATA.technicalDisciplines.map((disc) => (
            <div
              key={disc.category}
              className="p-6 bg-[#ffffff] border border-[#e7e5e4] rounded-xl flex flex-col md:flex-row md:items-start justify-between gap-6"
            >
              <div className="space-y-2 md:max-w-md">
                <div className="flex items-center gap-3">
                  <h3 className="font-bold text-base text-[#1c1917]">{disc.category}</h3>
                  <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-[#f0fdfa] text-[#0f766e] border border-[#ccfbf1]">
                    {disc.proficiency}
                  </span>
                </div>
                <p className="text-xs text-[#57534e] leading-relaxed">
                  {disc.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 md:max-w-md">
                {disc.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 bg-[#f4f4f0] border border-[#e7e5e4] text-[#1c1917] rounded text-xs font-mono"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. ACADEMIC & QUALIFICATION SNAPSHOT */}
      <section className="p-8 bg-[#f4f4f0] border border-[#e7e5e4] rounded-xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#0f766e] mb-1">
              Academic Background
            </div>
            <h2 className="text-xl font-bold text-[#1c1917]">
              Academic History & Standardized Qualifications
            </h2>
          </div>
          <Link
            href="/education/"
            className="text-xs font-semibold text-[#0f766e] hover:underline"
          >
            View Verified Education Page →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 bg-[#ffffff] rounded-lg border border-[#e7e5e4] space-y-1">
            <div className="text-xs text-[#78716c]">HSC Examination (2025)</div>
            <div className="text-lg font-bold text-[#1c1917]">GPA 5.00 / 5.00</div>
            <div className="text-xs text-[#0f766e] font-medium">Science Discipline</div>
          </div>
          <div className="p-4 bg-[#ffffff] rounded-lg border border-[#e7e5e4] space-y-1">
            <div className="text-xs text-[#78716c]">SSC Examination (2023)</div>
            <div className="text-lg font-bold text-[#1c1917]">Golden GPA 5.00</div>
            <div className="text-xs text-[#0f766e] font-medium">Straight A+ Honors</div>
          </div>
          <div className="p-4 bg-[#ffffff] rounded-lg border border-[#e7e5e4] space-y-1">
            <div className="text-xs text-[#78716c]">IELTS Academic</div>
            <div className="text-lg font-bold text-[#1c1917]">7.0 Overall Band</div>
            <div className="text-xs text-[#0f766e] font-medium">English Proficiency</div>
          </div>
        </div>
      </section>

      {/* 5. QUICK DIRECTORY LINKS */}
      <section className="pt-6 border-t border-[#e7e5e4]">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#78716c] mb-4">
          Deep-Dive Identity Pages
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-medium">
          <Link
            href="/experience/"
            className="p-3 bg-[#ffffff] border border-[#e7e5e4] rounded hover:border-[#0f766e] transition-colors flex items-center justify-between"
          >
            <span>Experience Timeline</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#a8a29e]" />
          </Link>
          <Link
            href="/projects/"
            className="p-3 bg-[#ffffff] border border-[#e7e5e4] rounded hover:border-[#0f766e] transition-colors flex items-center justify-between"
          >
            <span>Project Directory</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#a8a29e]" />
          </Link>
          <Link
            href="/research/"
            className="p-3 bg-[#ffffff] border border-[#e7e5e4] rounded hover:border-[#0f766e] transition-colors flex items-center justify-between"
          >
            <span>Technical Research</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#a8a29e]" />
          </Link>
          <Link
            href="/links/"
            className="p-3 bg-[#ffffff] border border-[#e7e5e4] rounded hover:border-[#0f766e] transition-colors flex items-center justify-between"
          >
            <span>Verified Links</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#a8a29e]" />
          </Link>
        </div>
      </section>
    </div>
  );
}
