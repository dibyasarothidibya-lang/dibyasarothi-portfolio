import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Code2, Database, Shield, Terminal } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PROFILE_DATA } from "@/lib/profileData";

export const metadata: Metadata = {
  title: "About — Engineering Approach & Philosophy",
  description:
    "Engineering philosophy, background, and product mindset of Dibya Sarothi: Evidence first. AI second.",
  alternates: {
    canonical: "/about/",
  },
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-16">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "About", href: "/about/" },
        ]}
      />

      {/* Intro */}
      <section className="space-y-4">
        <div className="text-xs font-mono uppercase tracking-widest text-[#0f766e] font-semibold">
          Personal Introduction & Ethos
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1c1917]">
          About Dibya Sarothi
        </h1>
        <p className="text-lg text-[#57534e] leading-relaxed">
          I am a software engineer focused on building reliable systems, verified data pipelines, and intelligent applications that deliver tangible real-world value.
        </p>
      </section>

      {/* Narrative Section */}
      <section className="space-y-6 text-sm text-[#57534e] leading-relaxed border-t border-[#e7e5e4] pt-8">
        <h2 className="text-xl font-bold text-[#1c1917] tracking-tight">
          How I Approach Software Engineering
        </h2>

        <p>
          I started programming with a deep fascination for how software can transform chaotic, unstructured real-world problems into clean, deterministic systems. Whether engineering multi-tenant database isolation in <Link href="/projects/clientforge/" className="text-[#0f766e] font-semibold hover:underline">ClientForge</Link>, verifying pharmaceutical safety in <Link href="/projects/mediguard/" className="text-[#0f766e] font-semibold hover:underline">MediGuard AI</Link>, or building crowdsourced fare references in <Link href="/projects/bhara-koto/" className="text-[#0f766e] font-semibold hover:underline">Bhara Koto</Link>, my priority is always data integrity and user trust.
        </p>

        <p>
          I do not treat AI as a replacement for software engineering. Language models are probabilistic pattern machines. They excel at contextual translation, summaries, and fuzzy synthesis, but they must never be allowed to dictate core business logic, write unvalidated database records, or fabricate mathematical calculations.
        </p>

        <div className="p-6 bg-[#ffffff] border-l-4 border-[#0f766e] rounded-r-lg border-y border-r border-[#e7e5e4] space-y-2 my-6">
          <div className="font-bold text-base text-[#1c1917]">
            &ldquo;Evidence first. AI second.&rdquo;
          </div>
          <p className="text-xs text-[#57534e] leading-relaxed">
            Every critical assertion in an application must trace back to a verifiable ground truth: an ACID-compliant database transaction, a cryptographic hash check, or a schema validation rule. AI translates and explains this evidence, but the evidence always comes first.
          </p>
        </div>

        <h2 className="text-xl font-bold text-[#1c1917] tracking-tight pt-4">
          Independent Product Capability
        </h2>

        <p>
          One of my defining strengths is the ability to independently conceive, design, architect, and deploy a complete software product from beginning to end:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div className="p-4 bg-[#ffffff] border border-[#e7e5e4] rounded-lg space-y-2">
            <div className="font-bold text-[#1c1917] flex items-center gap-2">
              <Database className="w-4 h-4 text-[#0f766e]" />
              <span>Backend Architecture</span>
            </div>
            <p className="text-xs text-[#57534e]">
              Relational schemas, indexing strategies, thread-safe middleware, multi-tenancy, and asynchronous job queues.
            </p>
          </div>

          <div className="p-4 bg-[#ffffff] border border-[#e7e5e4] rounded-lg space-y-2">
            <div className="font-bold text-[#1c1917] flex items-center gap-2">
              <Code2 className="w-4 h-4 text-[#0f766e]" />
              <span>Full-Stack Interface</span>
            </div>
            <p className="text-xs text-[#57534e]">
              Modern Next.js and TypeScript applications with tactile, accessible, and fast responsive layouts.
            </p>
          </div>

          <div className="p-4 bg-[#ffffff] border border-[#e7e5e4] rounded-lg space-y-2">
            <div className="font-bold text-[#1c1917] flex items-center gap-2">
              <Shield className="w-4 h-4 text-[#0f766e]" />
              <span>Verification & Safety</span>
            </div>
            <p className="text-xs text-[#57534e]">
              Pydantic validation schemas, rigorous automated testing, and zero-trust perimeter security.
            </p>
          </div>

          <div className="p-4 bg-[#ffffff] border border-[#e7e5e4] rounded-lg space-y-2">
            <div className="font-bold text-[#1c1917] flex items-center gap-2">
              <Terminal className="w-4 h-4 text-[#0f766e]" />
              <span>Infrastructure & CI/CD</span>
            </div>
            <p className="text-xs text-[#57534e]">
              Docker containerization, GitHub Actions workflows, reverse proxies, and DNS domain routing.
            </p>
          </div>
        </div>

        <h2 className="text-xl font-bold text-[#1c1917] tracking-tight pt-6">
          Beyond Code
        </h2>

        <p>
          Outside of software engineering, I served as a Sergeant in the Bangladesh National Cadet Corps (BNCC), commanding platoons through tactical field maneuvers and emergency management drills. That military background instilled in me a deep respect for operational discipline, thorough preparation, and calm decision-making under pressure.
        </p>

        <p>
          I am currently preparing for undergraduate studies in Computer Science at top international institutions, where I aim to explore formal verification, distributed systems, and trustworthy computing at an advanced theoretical level.
        </p>
      </section>

      {/* Quick Links */}
      <section className="pt-8 border-t border-[#e7e5e4] flex flex-wrap gap-4 text-xs font-semibold">
        <Link
          href="/profile/"
          className="px-4 py-2 bg-[#ffffff] border border-[#d6d3d1] rounded text-[#1c1917] hover:bg-[#f4f4f0] transition-colors"
        >
          View Full Identity Profile →
        </Link>
        <Link
          href="/education/"
          className="px-4 py-2 bg-[#ffffff] border border-[#d6d3d1] rounded text-[#1c1917] hover:bg-[#f4f4f0] transition-colors"
        >
          Academic Qualifications →
        </Link>
        <Link
          href="/contact/"
          className="px-4 py-2 bg-[#1c1917] text-[#fbfbf9] rounded hover:bg-[#0f766e] transition-colors"
        >
          Contact Dibya
        </Link>
      </section>
    </div>
  );
}
