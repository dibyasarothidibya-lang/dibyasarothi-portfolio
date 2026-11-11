import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, BookOpen, Clock, FileText, Layers } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { getArticleBySlug, RESEARCH_ARTICLES } from "@/lib/researchData";

export async function generateStaticParams() {
  return RESEARCH_ARTICLES.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return { title: "Article Not Found" };
  }

  return {
    title: `${article.title} — Systems Architecture Research`,
    description: article.abstract,
    alternates: {
      canonical: `/research/${article.slug}/`,
    },
    openGraph: {
      title: article.title,
      description: article.subtitle,
    },
  };
}

export default async function ResearchDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const scholarlyArticleJsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: article.title,
    description: article.abstract,
    author: {
      "@type": "Person",
      name: "Dibya Sarothi",
    },
    datePublished: "2026-10-01",
  };

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(scholarlyArticleJsonLd) }}
      />

      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Research", href: "/research/" },
          { label: article.title, href: `/research/${article.slug}/` },
        ]}
      />

      {/* Header */}
      <header className="space-y-4 pb-8 border-b border-[#e7e5e4]">
        <div className="flex flex-wrap items-center gap-3 text-xs text-[#78716c]">
          <span className="px-2.5 py-0.5 rounded bg-[#f0fdfa] text-[#0f766e] border border-[#ccfbf1] font-semibold text-[11px] uppercase tracking-wider">
            {article.topic}
          </span>
          <span className="font-mono">{article.date}</span>
          <span>•</span>
          <span className="flex items-center gap-1 font-mono">
            <Clock className="w-3.5 h-3.5 text-[#a8a29e]" />
            {article.readTime}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1c1917] leading-tight">
          {article.title}
        </h1>

        <p className="text-base sm:text-lg text-[#57534e] font-normal leading-relaxed">
          {article.subtitle}
        </p>

        <div className="pt-2 text-xs text-[#78716c]">
          Author: <span className="font-semibold text-[#1c1917]">Dibya Sarothi</span> • Systems & Software Engineer
        </div>
      </header>

      {/* Abstract */}
      <section className="p-6 bg-[#f4f4f0] rounded-xl border border-[#e7e5e4] space-y-2">
        <div className="text-xs font-bold uppercase tracking-wider text-[#0f766e]">
          Abstract
        </div>
        <p className="text-sm text-[#1c1917] leading-relaxed italic">
          &ldquo;{article.abstract}&rdquo;
        </p>
      </section>

      {/* Article Content Sections */}
      <div className="space-y-10 text-[#57534e] leading-relaxed text-sm sm:text-base">
        {article.content.map((sec, idx) => (
          <section key={idx} className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-[#1c1917] tracking-tight">
              {sec.sectionTitle}
            </h2>

            {sec.body.map((para, pIdx) => (
              <p key={pIdx} className="leading-relaxed">
                {para}
              </p>
            ))}

            {sec.codeSnippet && (
              <div className="my-6 rounded-lg overflow-hidden border border-[#e7e5e4] bg-[#1c1917] text-[#fbfbf9] text-xs">
                <div className="px-4 py-2 border-b border-[#292524] bg-[#292524] flex items-center justify-between text-[#a8a29e] font-mono text-[11px]">
                  <span>{sec.codeSnippet.caption}</span>
                  <span className="uppercase">{sec.codeSnippet.language}</span>
                </div>
                <pre className="p-4 overflow-x-auto font-mono text-xs leading-relaxed">
                  <code>{sec.codeSnippet.code}</code>
                </pre>
              </div>
            )}
          </section>
        ))}
      </div>

      {/* Conclusions */}
      <section className="p-6 bg-[#ffffff] border border-[#e7e5e4] rounded-xl space-y-3">
        <div className="text-xs font-bold uppercase tracking-wider text-[#0f766e]">
          Key Engineering Conclusions
        </div>
        <ul className="space-y-2 text-xs sm:text-sm text-[#57534e]">
          {article.conclusions.map((c, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0f766e] mt-2 shrink-0" />
              <span>{c}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* References & Related */}
      <footer className="pt-8 border-t border-[#e7e5e4] space-y-8">
        <div className="space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-[#78716c]">
            Cited References & Standards
          </div>
          <ul className="space-y-1 text-xs text-[#78716c] font-mono">
            {article.references.map((ref, i) => (
              <li key={i}>[{i + 1}] {ref}</li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[#f4f4f0] text-xs">
          <Link
            href="/research/"
            className="font-semibold text-[#57534e] hover:text-[#1c1917] flex items-center gap-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Research Articles</span>
          </Link>

          <div className="flex items-center gap-2">
            <span className="text-[#78716c]">Implemented in:</span>
            {article.relatedProjects.map((p) => (
              <Link
                key={p.slug}
                href={`/projects/${p.slug}/`}
                className="font-semibold text-[#0f766e] hover:underline"
              >
                {p.title}
              </Link>
            ))}
          </div>
        </div>
      </footer>
    </article>
  );
}
