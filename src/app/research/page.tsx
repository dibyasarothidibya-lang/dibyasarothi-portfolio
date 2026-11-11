import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, FileText, Layers, Shield } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RESEARCH_ARTICLES } from "@/lib/researchData";

export const metadata: Metadata = {
  title: "Research & Systems Architecture Writing",
  description:
    "Technical research explorations, architectural whitepapers, and engineering analysis by Dibya Sarothi: deterministic AI guardrails, multi-tenant isolation, and real-time state machines.",
  alternates: {
    canonical: "/research/",
  },
};

export default function ResearchPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-16">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Research", href: "/research/" },
        ]}
      />

      {/* Header */}
      <section className="space-y-4 pb-8 border-b border-[#e7e5e4]">
        <div className="text-xs font-mono uppercase tracking-widest text-[#0f766e] font-semibold">
          Technical Writing & Inquiry
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1c1917]">
          Research & Systems Architecture
        </h1>
        <p className="text-base text-[#57534e] max-w-2xl leading-relaxed">
          Technical explorations, architecture case studies, and engineering papers analyzing data integrity, deterministic validation boundaries around LLMs, and real-time game state machines.
        </p>
      </section>

      {/* Articles List */}
      <section className="space-y-8">
        {RESEARCH_ARTICLES.map((article) => (
          <article
            key={article.slug}
            className="p-6 sm:p-8 bg-[#ffffff] border border-[#e7e5e4] rounded-xl space-y-4 shadow-xs hover:border-[#d6d3d1] transition-all group"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#78716c]">
              <span className="px-2.5 py-0.5 rounded bg-[#f0fdfa] text-[#0f766e] border border-[#ccfbf1] font-semibold text-[11px] uppercase tracking-wider">
                {article.topic}
              </span>
              <div className="flex items-center gap-3 font-mono">
                <span>{article.date}</span>
                <span>•</span>
                <span>{article.readTime}</span>
              </div>
            </div>

            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-bold text-[#1c1917] tracking-tight group-hover:text-[#0f766e] transition-colors">
                <Link href={`/research/${article.slug}/`}>
                  {article.title}
                </Link>
              </h2>
              <p className="text-sm font-medium text-[#78716c]">
                {article.subtitle}
              </p>
            </div>

            <p className="text-sm text-[#57534e] leading-relaxed line-clamp-3">
              {article.abstract}
            </p>

            <div className="pt-4 border-t border-[#f4f4f0] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2 text-[#78716c]">
                <span>Related Systems:</span>
                {article.relatedProjects.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/projects/${p.slug}/`}
                    className="font-medium text-[#1c1917] hover:text-[#0f766e] hover:underline"
                  >
                    {p.title}
                  </Link>
                ))}
              </div>

              <Link
                href={`/research/${article.slug}/`}
                className="font-semibold text-[#0f766e] hover:text-[#115e59] flex items-center gap-1.5"
              >
                <span>Read Full Technical Paper</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
