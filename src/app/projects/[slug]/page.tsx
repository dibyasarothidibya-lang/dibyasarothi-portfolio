import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Cpu,
  Database,
  ExternalLink,
  Layers,
  Lock,
  Server,
  Shield,
  Sparkles,
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { getProjectBySlug, PROJECTS } from "@/lib/projectsData";

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} — Technical Architecture & Case Study`,
    description: project.summary,
    alternates: {
      canonical: `/projects/${project.slug}/`,
    },
    openGraph: {
      title: `${project.title} — Engineering Case Study`,
      description: project.tagline,
      images: [project.thumbnail],
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const creativeWorkJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.title,
    description: project.summary,
    applicationCategory: project.category,
    author: {
      "@type": "Person",
      name: "Dibya Sarothi",
    },
    operatingSystem: "Web",
  };

  return (
    <article className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(creativeWorkJsonLd) }}
      />

      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Projects", href: "/projects/" },
          { label: project.title, href: `/projects/${project.slug}/` },
        ]}
      />

      {/* 1. PROJECT HEADER */}
      <header className="space-y-6 pb-8 border-b border-[#e7e5e4]">
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-2.5 py-1 rounded bg-[#1c1917] text-[#fbfbf9] text-xs font-semibold">
            {project.category}
          </span>
          <span className="px-2.5 py-1 rounded bg-[#f0fdfa] text-[#0f766e] border border-[#ccfbf1] text-xs font-medium">
            {project.status}
          </span>
          <span className="text-xs text-[#78716c] ml-auto font-mono">
            {project.completionDate}
          </span>
        </div>

        <div className="space-y-2">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#1c1917]">
            {project.title}
          </h1>
          <p className="text-lg sm:text-xl text-[#57534e] font-normal leading-relaxed">
            {project.subtitle}
          </p>
        </div>

        <p className="text-base text-[#1c1917] font-medium leading-relaxed bg-[#f4f4f0] p-4 rounded-lg border border-[#e7e5e4]">
          {project.tagline}
        </p>

        {/* Live / GitHub Links */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-md bg-[#1c1917] text-[#fbfbf9] text-xs font-semibold hover:bg-[#0f766e] transition-colors flex items-center gap-1.5 shadow-xs"
            >
              <span>GitHub Repository</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-md bg-[#ffffff] border border-[#d6d3d1] text-[#1c1917] text-xs font-semibold hover:bg-[#f4f4f0] transition-colors flex items-center gap-1.5"
            >
              <span>Live Deployment</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#0f766e]" />
            </a>
          )}
        </div>
      </header>

      {/* 2. VISUAL ARTIFACTS / SCREENSHOTS */}
      <section className="space-y-4">
        <div className="relative aspect-16/9 w-full rounded-xl overflow-hidden bg-[#f4f4f0] border border-[#e7e5e4] shadow-xs">
          <Image
            src={project.thumbnail}
            alt={`${project.title} overview`}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 960px"
            className="object-cover"
          />
        </div>
        {project.previewImages && project.previewImages.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {project.previewImages.map((img, idx) => (
              <div
                key={idx}
                className="relative aspect-16/9 rounded-lg overflow-hidden bg-[#f4f4f0] border border-[#e7e5e4]"
              >
                <Image
                  src={img}
                  alt={`${project.title} preview ${idx + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 480px"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 3. PROBLEM & WHY IT MATTERS */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-6 bg-[#ffffff] rounded-xl border border-[#e7e5e4] space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-[#c2410c]">
            The Problem Statement
          </div>
          <p className="text-sm text-[#57534e] leading-relaxed">
            {project.problem}
          </p>
        </div>

        <div className="p-6 bg-[#ffffff] rounded-xl border border-[#e7e5e4] space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-[#0f766e]">
            Why The Problem Matters
          </div>
          <p className="text-sm text-[#57534e] leading-relaxed">
            {project.whyItMatters}
          </p>
        </div>
      </section>

      {/* 4. PRODUCT OBJECTIVES */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-[#1c1917] tracking-tight">
          Product & Engineering Objectives
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {project.objectives.map((obj, i) => (
            <div
              key={i}
              className="p-4 bg-[#f4f4f0] rounded-lg border border-[#e7e5e4] text-xs text-[#1c1917] flex items-start gap-2.5 font-medium leading-relaxed"
            >
              <CheckCircle2 className="w-4 h-4 text-[#0f766e] shrink-0 mt-0.5" />
              <span>{obj}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 5. SYSTEM ARCHITECTURE & HIGHLIGHTS */}
      <section className="space-y-6">
        <div className="space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-[#0f766e]">
            Architecture Blueprint
          </div>
          <h2 className="text-2xl font-bold text-[#1c1917] tracking-tight">
            System Architecture
          </h2>
          <p className="text-sm text-[#57534e] leading-relaxed">
            {project.systemArchitecture}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {project.architectureHighlights.map((hi, i) => (
            <div
              key={i}
              className="p-6 bg-[#ffffff] rounded-xl border border-[#e7e5e4] space-y-2 shadow-xs"
            >
              <div className="w-8 h-8 rounded bg-[#f0fdfa] text-[#0f766e] flex items-center justify-center font-bold text-xs mb-2">
                0{i + 1}
              </div>
              <h3 className="font-bold text-sm text-[#1c1917]">{hi.title}</h3>
              <p className="text-xs text-[#57534e] leading-relaxed">
                {hi.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. AI INTEGRATION & VALIDATION PHILOSOPHY (IF APPLICABLE) */}
      {project.aiIntegration && (
        <section className="p-8 bg-[#f0fdfa] rounded-xl border border-[#ccfbf1] space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0f766e]">
            <Shield className="w-4 h-4" />
            <span>AI Integration & Validation Philosophy</span>
          </div>
          <h3 className="text-xl font-bold text-[#1c1917]">
            {project.aiIntegration.concept}
          </h3>
          <p className="text-sm text-[#57534e] leading-relaxed">
            {project.aiIntegration.validationPhilosophy}
          </p>
          <div className="p-4 bg-[#ffffff] rounded-lg border border-[#ccfbf1] text-xs text-[#1c1917] leading-relaxed">
            <strong className="text-[#0f766e]">Implementation Mechanics:</strong>{" "}
            {project.aiIntegration.implementation}
          </div>
        </section>
      )}

      {/* 7. IMPLEMENTATION DETAILS: BACKEND & FRONTEND */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-base font-bold text-[#1c1917]">
            <Server className="w-4 h-4 text-[#0f766e]" />
            <h3>Backend Implementation</h3>
          </div>
          <ul className="space-y-2 text-xs text-[#57534e]">
            {project.backendImplementation.map((item, i) => (
              <li
                key={i}
                className="p-3 bg-[#ffffff] rounded border border-[#e7e5e4] flex items-start gap-2"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#0f766e] mt-1.5 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-2 text-base font-bold text-[#1c1917]">
            <Code2 className="w-4 h-4 text-[#0f766e]" />
            <h3>Frontend & Client Implementation</h3>
          </div>
          <ul className="space-y-2 text-xs text-[#57534e]">
            {project.frontendImplementation.map((item, i) => (
              <li
                key={i}
                className="p-3 bg-[#ffffff] rounded border border-[#e7e5e4] flex items-start gap-2"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#0f766e] mt-1.5 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 8. DATABASE DESIGN & AUTH/SECURITY */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Database */}
        <div className="p-6 bg-[#ffffff] rounded-xl border border-[#e7e5e4] space-y-4">
          <div className="flex items-center gap-2 text-sm font-bold text-[#1c1917]">
            <Database className="w-4 h-4 text-[#0f766e]" />
            <h3>Database & Schema Design</h3>
          </div>
          <div className="text-xs space-y-2">
            <div>
              <span className="text-[#78716c]">Engine / Tier:</span>{" "}
              <span className="font-semibold text-[#1c1917]">
                {project.databaseDesign.engine}
              </span>
            </div>
            <p className="text-[#57534e] leading-relaxed">
              {project.databaseDesign.details}
            </p>
            <div className="pt-2">
              <span className="text-[#78716c] block mb-1 font-semibold uppercase text-[10px]">
                Core Models / Entities:
              </span>
              <div className="flex flex-wrap gap-1">
                {project.databaseDesign.models.map((mod) => (
                  <span
                    key={mod}
                    className="px-2 py-0.5 bg-[#f4f4f0] text-[#1c1917] rounded text-[11px] font-mono"
                  >
                    {mod}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Security & Auth */}
        <div className="p-6 bg-[#ffffff] rounded-xl border border-[#e7e5e4] space-y-4">
          <div className="flex items-center gap-2 text-sm font-bold text-[#1c1917]">
            <Lock className="w-4 h-4 text-[#0f766e]" />
            <h3>Authentication & Security Controls</h3>
          </div>
          <div className="text-xs space-y-2">
            <div>
              <span className="text-[#78716c]">Auth Model:</span>{" "}
              <span className="font-semibold text-[#1c1917]">
                {project.authSecurity.authModel}
              </span>
            </div>
            <ul className="space-y-1.5 pt-1 text-[#57534e]">
              {project.authSecurity.securityMeasures.map((measure, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0f766e] mt-1.5 shrink-0" />
                  <span>{measure}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 9. TECHNICAL CHALLENGES & KEY DECISIONS */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-[#1c1917] tracking-tight">
          Engineering Challenges & Technical Decisions
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Challenges */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#78716c]">
              Key Challenges Solved
            </h3>
            {project.technicalChallenges.map((tc, i) => (
              <div
                key={i}
                className="p-5 bg-[#ffffff] rounded-lg border border-[#e7e5e4] space-y-2"
              >
                <div className="text-xs font-semibold text-[#c2410c]">
                  Challenge: {tc.challenge}
                </div>
                <div className="text-xs text-[#57534e] leading-relaxed">
                  <strong className="text-[#1c1917]">Engineering Solution:</strong>{" "}
                  {tc.solution}
                </div>
              </div>
            ))}
          </div>

          {/* Decisions */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#78716c]">
              Trade-Off Decisions
            </h3>
            {project.keyDecisions.map((kd, i) => (
              <div
                key={i}
                className="p-5 bg-[#ffffff] rounded-lg border border-[#e7e5e4] space-y-2"
              >
                <div className="text-xs font-semibold text-[#0f766e]">
                  Decision: {kd.decision}
                </div>
                <div className="text-xs text-[#57534e] leading-relaxed">
                  <strong className="text-[#1c1917]">Architectural Rationale:</strong>{" "}
                  {kd.rationale}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. TESTING & VALIDATION */}
      <section className="p-6 bg-[#f4f4f0] rounded-xl border border-[#e7e5e4] space-y-4">
        <div className="flex items-center gap-2 text-sm font-bold text-[#1c1917]">
          <CheckCircle2 className="w-4 h-4 text-[#0f766e]" />
          <h3>Testing & Verification Methodology</h3>
        </div>
        <div className="text-xs space-y-2">
          <div>
            <span className="text-[#78716c]">Frameworks Employed:</span>{" "}
            <span className="font-mono font-medium text-[#1c1917]">
              {project.testingValidation.testFrameworks.join(", ")}
            </span>
          </div>
          <ul className="space-y-1 text-[#57534e]">
            {project.testingValidation.verificationPoints.map((point, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0f766e] mt-1.5 shrink-0" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 11. RESULTS & LESSONS LEARNED */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-[#1c1917] tracking-tight">
          Results & Engineering Takeaways
        </h2>
        <div className="space-y-2">
          {project.resultsLearned.map((res, i) => (
            <div
              key={i}
              className="p-4 bg-[#ffffff] rounded-lg border border-[#e7e5e4] text-xs text-[#57534e] flex items-start gap-2.5 leading-relaxed"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#0f766e] mt-1.5 shrink-0" />
              <span>{res}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 12. BOTTOM NAVIGATION */}
      <footer className="pt-8 border-t border-[#e7e5e4] flex items-center justify-between">
        <Link
          href="/projects/"
          className="text-xs font-semibold text-[#57534e] hover:text-[#1c1917] flex items-center gap-1.5"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to All Projects</span>
        </Link>
        <div className="flex items-center gap-4 text-xs">
          <Link href="/research/" className="text-[#0f766e] hover:underline">
            Related Research →
          </Link>
          <Link href="/contact/" className="text-[#1c1917] font-semibold hover:underline">
            Discuss Architecture
          </Link>
        </div>
      </footer>
    </article>
  );
}
