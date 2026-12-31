"use client";

import { useState } from "react";
import { ArrowUpRight, Plus, Minus, X } from "lucide-react";
import type { WorkItem, ProjectCategory } from "@/lib/portfolioData";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { StatusBadge } from "@/components/StatusBadge";

function InlineCaseStudyPanel({ item }: { item: WorkItem }) {
  const cs = item.caseStudy;
  if (!cs) {
    return (
      <div className="mt-6 border-t border-[#e5e2dc] bg-[#faf9f6] p-6">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#e56a17]">
          Project Summary
        </p>
        <p className="mt-3 text-[15px] leading-[1.7] text-[#2c2b28]">
          {item.shortDescription}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {item.technologies.map((tech) => (
            <span
              key={tech}
              className="font-mono-tech bg-white px-2 py-0.5 text-[11.5px] text-[#4a4945] border border-[#e5e2dc]"
            >
              {tech}
            </span>
          ))}
        </div>
        {(item.liveUrl || item.repoUrl) && (
          <div className="mt-5 flex flex-wrap gap-5 text-[13.5px] font-medium">
            {item.liveUrl && (
              <a
                href={item.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#111110] hover:text-[#e56a17]"
              >
                Live Demo
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            {item.repoUrl && (
              <a
                href={item.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#5e5c56] hover:text-[#111110]"
              >
                Public Repository
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="mt-6 border-t-2 border-[#111110] bg-[#faf9f6] p-6 sm:p-8 space-y-8">
      {/* 01 Overview & 02 Problem */}
      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#e56a17]">
            01 — Overview
          </p>
          <div className="mt-3 space-y-3 text-[15px] leading-[1.7] text-[#2c2b28]">
            {cs.overview.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
        <div>
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#e56a17]">
            02 — Problem &amp; Motivation
          </p>
          <div className="mt-3 space-y-3 text-[15px] leading-[1.7] text-[#2c2b28]">
            {cs.problem.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </div>

      {/* 03 Architecture */}
      <div className="border-t border-[#e5e2dc] pt-7">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#e56a17]">
          03 — System Architecture
        </p>
        <div className="mt-4">
          <ArchitectureDiagram diagramKey={cs.architecture.diagramKey} />
        </div>
        <p className="font-mono-tech mt-2.5 text-[11.5px] text-[#706e67]">
          {cs.architecture.caption}
        </p>
        <p className="mt-3 text-[15px] leading-[1.7] text-[#2c2b28]">
          {cs.architecture.explanation}
        </p>
      </div>

      {/* 04 Engineering Decisions */}
      <div className="border-t border-[#e5e2dc] pt-7">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#e56a17]">
          04 — Engineering Decisions
        </p>
        <div className="mt-4 overflow-x-auto border border-[#e5e2dc] bg-white">
          <table className="w-full border-collapse text-left text-[13.5px]">
            <thead>
              <tr className="border-b border-[#e5e2dc] bg-[#f3f2ee] text-[11.5px] text-[#5e5c56]">
                <th className="p-3.5 font-medium">Decision</th>
                <th className="p-3.5 font-medium">Alternative</th>
                <th className="p-3.5 font-medium">Rationale</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e5e2dc]">
              {cs.decisions.map((d) => (
                <tr key={d.decision}>
                  <td className="p-3.5 align-top font-medium text-[#111110]">
                    {d.decision}
                  </td>
                  <td className="p-3.5 align-top text-[#5e5c56]">
                    {d.alternatives}
                  </td>
                  <td className="p-3.5 align-top text-[#2c2b28]">{d.rationale}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 05 Implementation & 06 Challenges */}
      <div className="grid gap-8 border-t border-[#e5e2dc] pt-7 md:grid-cols-2">
        <div>
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#e56a17]">
            05 — Implementation Details
          </p>
          <div className="mt-3 space-y-5">
            {cs.implementation.map((block) => (
              <div key={block.area}>
                <h4 className="text-[14.5px] font-semibold text-[#111110]">
                  {block.area}
                </h4>
                <ul className="mt-2 list-disc space-y-1.5 pl-4 text-[14px] leading-[1.6] text-[#4a4945]">
                  {block.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div>
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#e56a17]">
            06 — Challenges &amp; Trade-offs
          </p>
          <div className="mt-3 space-y-4">
            {cs.challenges.map((c) => (
              <div key={c.challenge} className="border-b border-[#e5e2dc] pb-3">
                <p className="text-[14.5px] font-medium text-[#111110]">
                  {c.challenge}
                </p>
                <p className="mt-1 text-[14px] leading-[1.6] text-[#4a4945]">
                  {c.resolution}
                </p>
              </div>
            ))}
            {cs.tradeoffs.length > 0 && (
              <ul className="list-disc space-y-1.5 pl-4 text-[13.5px] leading-[1.55] text-[#5e5c56]">
                {cs.tradeoffs.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* 07 Status & Links */}
      <div className="flex flex-col justify-between gap-4 border-t border-[#e5e2dc] pt-6 sm:flex-row sm:items-center">
        <p className="max-w-2xl text-[13.5px] leading-[1.6] text-[#4a4945]">
          <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#706e67]">
            Status:{" "}
          </span>
          {cs.statusNote}
        </p>
        <div className="flex shrink-0 flex-wrap items-center gap-5 text-[13.5px] font-medium">
          {item.liveUrl && (
            <a
              href={item.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#111110] hover:text-[#e56a17]"
            >
              Live Demo
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
          {item.repoUrl && (
            <a
              href={item.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#5e5c56] hover:text-[#111110]"
            >
              Repository
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export function ExpandableProjectSection({
  mediguard,
  pair,
  allItems,
}: {
  mediguard: WorkItem;
  pair: WorkItem[];
  allItems: WorkItem[];
}) {
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<"All" | ProjectCategory>("All");

  const toggle = (slug: string) => {
    setExpandedSlug((prev) => (prev === slug ? null : slug));
  };

  const categories: ("All" | ProjectCategory)[] = [
    "All",
    "Featured Systems",
    "Backend & Infrastructure",
    "AI & Applied Research",
    "Tools & Experiments",
  ];

  const restItems = allItems.filter(
    (item) => item.slug !== mediguard.slug && !pair.some((p) => p.slug === item.slug)
  );
  const filtered =
    selectedCategory === "All"
      ? restItems
      : allItems.filter((item) => item.category === selectedCategory);

  return (
    <div className="space-y-24">
      {/* FLAGSHIP FEATURE — MediGuard AI */}
      <div>
        <div className="flex flex-col justify-between gap-2 border-b border-[#111110] pb-4 sm:flex-row sm:items-end">
          <p className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#e56a17]">
            Flagship System
          </p>
          <p className="font-mono-tech text-[11px] tracking-[0.08em] uppercase text-[#706e67]">
            Public · Live Deployment · CloudCamp 2026 Showcase
          </p>
        </div>

        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <img
              src={mediguard.artwork}
              alt="MediGuard AI editorial illustration"
              className="aspect-[3/2] w-full bg-[#faf9f6] object-cover"
            />
          </div>
          <div className="lg:col-span-5">
            <h2 className="text-[36px] leading-[1.1] font-semibold tracking-[-0.03em] text-[#111110]">
              {mediguard.name}
            </h2>
            <p className="mt-4 text-[16.5px] leading-[1.65] text-[#2c2b28]">
              Post-visit healthcare infrastructure built to eliminate guesswork after a doctor&apos;s consultation. Verifies nearly 50,000 official DGDA and live openFDA records in PostgreSQL + pgvector before AI ever speaks.
            </p>
            <p className="mt-4 text-[15px] leading-[1.65] text-[#5e5c56]">
              Combines 5 custom FastMCP servers, Corrective RAG, tiered Gemini models on Azure, and a 2-step phone-bound QR anti-counterfeit flow.
            </p>
            <p className="font-mono-tech mt-6 text-[12px] text-[#706e67]">
              Django · Next.js · PostgreSQL + pgvector · FastMCP · Azure
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <button
                type="button"
                aria-expanded={expandedSlug === mediguard.slug}
                onClick={() => toggle(mediguard.slug)}
                className="font-mono-tech inline-flex items-center gap-2 border-b-2 border-[#e56a17] pb-1 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#111110] hover:text-[#e56a17]"
              >
                {expandedSlug === mediguard.slug ? (
                  <>
                    Hide engineering details <Minus className="h-3.5 w-3.5" />
                  </>
                ) : (
                  <>
                    Explore engineering details <Plus className="h-3.5 w-3.5" />
                  </>
                )}
              </button>
              {mediguard.liveUrl && (
                <a
                  href={mediguard.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[14px] font-medium text-[#5e5c56] hover:text-[#111110]"
                >
                  mediguard.us.ci
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {mediguard.repoUrl && (
                <a
                  href={mediguard.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[14px] font-medium text-[#5e5c56] hover:text-[#111110]"
                >
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>

        {expandedSlug === mediguard.slug && <InlineCaseStudyPanel item={mediguard} />}
      </div>

      {/* SECONDARY FLAGSHIP PAIR — AdMind & VoiceOPS */}
      <div>
        <p className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#e56a17]">
          Selected Private Systems
        </p>
        <div className="mt-8 grid gap-14 lg:grid-cols-2">
          {pair.map((item) => (
            <article key={item.slug} className="border-t border-[#111110] pt-6">
              {item.artwork && (
                <img
                  src={item.artwork}
                  alt={`${item.name} editorial artwork`}
                  className="aspect-[3/2] w-full bg-[#faf9f6] object-cover"
                />
              )}
              <div className="mt-6 flex items-baseline justify-between gap-4">
                <h3 className="text-[26px] font-semibold tracking-[-0.025em] text-[#111110]">
                  {item.name}
                </h3>
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[#706e67]">
                  Private · Active
                </span>
              </div>
              <p className="mt-3 text-[15.5px] leading-[1.65] text-[#4a4945]">
                {item.shortDescription}
              </p>
              <button
                type="button"
                aria-expanded={expandedSlug === item.slug}
                onClick={() => toggle(item.slug)}
                className="font-mono-tech mt-5 inline-flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#111110] hover:text-[#e56a17]"
              >
                {expandedSlug === item.slug ? (
                  <>
                    Hide details <Minus className="h-3.5 w-3.5" />
                  </>
                ) : (
                  <>
                    Explore engineering details <Plus className="h-3.5 w-3.5" />
                  </>
                )}
              </button>
              {expandedSlug === item.slug && <InlineCaseStudyPanel item={item} />}
            </article>
          ))}
        </div>
      </div>

      {/* COMPLETE 16-PROJECT INDEX */}
      <div>
        <div className="flex flex-col justify-between gap-4 border-b border-[#e5e2dc] pb-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#e56a17]">
              Complete Archive
            </p>
            <h3 className="mt-1.5 text-[24px] font-semibold tracking-[-0.02em] text-[#111110]">
              All Engineering Systems &amp; Tools
            </h3>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`border px-3 py-1 text-[12px] transition-colors ${
                    active
                      ? "border-[#111110] bg-[#111110] font-medium text-white"
                      : "border-[#e5e2dc] bg-white text-[#5e5c56] hover:border-[#cfccc4] hover:text-[#111110]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="divide-y divide-[#e5e2dc]">
          {filtered.map((item) => {
            const isOpen = expandedSlug === item.slug;
            return (
              <div key={item.slug} className="py-6">
                <div className="grid gap-4 sm:grid-cols-12 sm:items-center">
                  <div className="sm:col-span-2">
                    {item.artwork && (
                      <img
                        src={item.artwork}
                        alt={`${item.name} illustration`}
                        className="aspect-[3/2] w-full bg-[#faf9f6] object-cover"
                      />
                    )}
                  </div>
                  <div className="sm:col-span-3">
                    <h4 className="text-[18px] font-semibold text-[#111110]">
                      {item.name}
                    </h4>
                    <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                      <StatusBadge status={item.status} />
                      {item.visibility === "Private" && (
                        <span className="font-mono-tech border border-[#e5e2dc] px-1.5 py-0.5 text-[10.5px] text-[#5e5c56]">
                          Private
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="text-[14px] leading-[1.6] text-[#4a4945] sm:col-span-5">
                    {item.shortDescription}
                  </p>
                  <div className="sm:col-span-2 sm:text-right">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggle(item.slug)}
                      className="font-mono-tech inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#111110] hover:text-[#e56a17]"
                    >
                      {isOpen ? (
                        <>
                          Close <Minus className="h-3.5 w-3.5" />
                        </>
                      ) : (
                        <>
                          Details <Plus className="h-3.5 w-3.5" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
                {isOpen && <InlineCaseStudyPanel item={item} />}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function InlineDocumentViewer({
  docs,
}: {
  docs: { src: string; alt: string; caption: string }[];
}) {
  const [active, setActive] = useState<{ src: string; alt: string; caption: string } | null>(null);

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-3">
        {docs.map((doc) => (
          <button
            key={doc.src}
            type="button"
            onClick={() => setActive(doc)}
            className="group text-left"
          >
            <div className="overflow-hidden border border-[#cfccc4] bg-white transition-colors group-hover:border-[#e56a17]">
              <img
                src={doc.src}
                alt={doc.alt}
                className="aspect-[4/3] w-full object-contain bg-white p-1"
              />
            </div>
            <p className="font-mono-tech mt-2 text-[11px] text-[#5e5c56] group-hover:text-[#111110]">
              {doc.caption} — Click to enlarge
            </p>
          </button>
        ))}
      </div>

      {active && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={active.alt}
          onClick={() => setActive(null)}
        >
          <div
            className="relative max-h-[92vh] max-w-4xl overflow-auto bg-white p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Close document preview"
              className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center border border-[#e5e2dc] bg-white text-[#111110] hover:border-[#111110]"
            >
              <X className="h-4 w-4" />
            </button>
            <img src={active.src} alt={active.alt} className="max-h-[82vh] w-auto object-contain mx-auto" />
            <p className="font-mono-tech mt-3 text-center text-[11.5px] text-[#5e5c56]">
              {active.caption}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
