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
      <div
        className="mt-6 border-t p-6"
        style={{
          borderColor: "var(--color-border)",
          background: "var(--color-surface)",
          borderRadius: "var(--radius-medium)",
        }}
      >
        <p className="technical-label" style={{ color: "var(--color-accent)" }}>
          Project Summary
        </p>
        <p className="type-body mt-3">{item.shortDescription}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {item.technologies.map((tech) => (
            <span key={tech} className="ds-tag">
              {tech}
            </span>
          ))}
        </div>
        {(item.liveUrl || item.repoUrl) && (
          <div className="mt-5 flex flex-wrap gap-6">
            {item.liveUrl && (
              <a
                href={item.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-text"
              >
                Live Demo <ArrowUpRight className="btn-arrow h-3.5 w-3.5" />
              </a>
            )}
            {item.repoUrl && (
              <a
                href={item.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-text"
              >
                Repository <ArrowUpRight className="btn-arrow h-3.5 w-3.5" />
              </a>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className="mt-8 border border-t-2 p-6 sm:p-8 space-y-8"
      style={{
        background: "var(--color-background)",
        borderColor: "var(--color-border)",
        borderTopColor: "var(--color-ink)",
        borderRadius: "var(--radius-medium)",
      }}
    >
      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <p className="technical-label" style={{ color: "var(--color-accent)" }}>
            01 — Overview
          </p>
          <div className="type-body mt-3 space-y-3">
            {cs.overview.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
        <div>
          <p className="technical-label" style={{ color: "var(--color-accent)" }}>
            02 — Problem &amp; Motivation
          </p>
          <div className="type-body mt-3 space-y-3">
            {cs.problem.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t pt-8" style={{ borderColor: "var(--color-border)" }}>
        <p className="technical-label" style={{ color: "var(--color-accent)" }}>
          03 — System Architecture
        </p>
        <div className="mt-4">
          <ArchitectureDiagram diagramKey={cs.architecture.diagramKey} />
        </div>
        <p
          className="technical-label mt-3 normal-case tracking-normal"
          style={{ color: "var(--color-muted)" }}
        >
          {cs.architecture.caption}
        </p>
        <p className="type-body mt-3">{cs.architecture.explanation}</p>
      </div>

      <div className="border-t pt-8" style={{ borderColor: "var(--color-border)" }}>
        <p className="technical-label" style={{ color: "var(--color-accent)" }}>
          04 — Engineering Decisions
        </p>
        <div
          className="mt-4 overflow-x-auto border"
          style={{
            borderColor: "var(--color-border)",
            borderRadius: "var(--radius-medium)",
          }}
        >
          <table className="w-full border-collapse text-left text-[14px]">
            <thead>
              <tr
                className="border-b"
                style={{
                  background: "var(--color-surface)",
                  borderColor: "var(--color-border)",
                  color: "var(--color-muted)",
                }}
              >
                <th className="p-3.5 font-semibold">Decision</th>
                <th className="p-3.5 font-semibold">Alternative</th>
                <th className="p-3.5 font-semibold">Rationale</th>
              </tr>
            </thead>
            <tbody>
              {cs.decisions.map((d) => (
                <tr
                  key={d.decision}
                  className="border-b last:border-b-0"
                  style={{ borderColor: "var(--color-border)" }}
                >
                  <td className="p-3.5 align-top font-medium" style={{ color: "var(--color-ink)" }}>
                    {d.decision}
                  </td>
                  <td className="p-3.5 align-top" style={{ color: "var(--color-muted)" }}>
                    {d.alternatives}
                  </td>
                  <td className="p-3.5 align-top" style={{ color: "var(--color-body)" }}>
                    {d.rationale}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div
        className="grid gap-8 border-t pt-8 md:grid-cols-2"
        style={{ borderColor: "var(--color-border)" }}
      >
        <div>
          <p className="technical-label" style={{ color: "var(--color-accent)" }}>
            05 — Implementation Details
          </p>
          <div className="mt-3 space-y-5">
            {cs.implementation.map((block) => (
              <div key={block.area}>
                <h4 className="text-[15px] font-semibold" style={{ color: "var(--color-ink)" }}>
                  {block.area}
                </h4>
                <ul className="type-support mt-2 list-disc space-y-1.5 pl-4">
                  {block.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div>
          <p className="technical-label" style={{ color: "var(--color-accent)" }}>
            06 — Challenges &amp; Trade-offs
          </p>
          <div className="mt-3 space-y-4">
            {cs.challenges.map((c) => (
              <div
                key={c.challenge}
                className="border-b pb-3"
                style={{ borderColor: "var(--color-border)" }}
              >
                <p className="text-[14px] font-semibold" style={{ color: "var(--color-ink)" }}>
                  {c.challenge}
                </p>
                <p className="type-support mt-1">{c.resolution}</p>
              </div>
            ))}
            {cs.tradeoffs.length > 0 && (
              <ul className="type-support list-disc space-y-1.5 pl-4" style={{ color: "var(--color-muted)" }}>
                {cs.tradeoffs.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      <div
        className="flex flex-col justify-between gap-4 border-t pt-6 sm:flex-row sm:items-center"
        style={{ borderColor: "var(--color-border)" }}
      >
        <p className="type-support max-w-2xl">
          <span className="technical-label" style={{ color: "var(--color-muted)" }}>
            Status:{" "}
          </span>
          {cs.statusNote}
        </p>
        <div className="flex shrink-0 flex-wrap items-center gap-6">
          {item.liveUrl && (
            <a
              href={item.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-text"
            >
              Live Demo <ArrowUpRight className="btn-arrow h-3.5 w-3.5" />
            </a>
          )}
          {item.repoUrl && (
            <a
              href={item.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-text"
            >
              Repository <ArrowUpRight className="btn-arrow h-3.5 w-3.5" />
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
        <div
          className="flex flex-col justify-between gap-2 border-b pb-4 sm:flex-row sm:items-end"
          style={{ borderColor: "var(--color-ink)" }}
        >
          <p className="technical-label" style={{ color: "var(--color-accent)" }}>
            Flagship System
          </p>
          <p className="technical-label" style={{ color: "var(--color-muted)" }}>
            Public · Live Deployment · CloudCamp 2026 Showcase
          </p>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <div className="ds-media">
              <img
                src={mediguard.artwork}
                alt="MediGuard AI editorial illustration"
                className="aspect-[3/2] w-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-5">
            <h2 className="type-project">{mediguard.name}</h2>
            <p className="type-body mt-4">
              Post-visit healthcare infrastructure built to eliminate guesswork after a doctor&apos;s consultation. Verifies nearly 50,000 official DGDA and live openFDA records in PostgreSQL + pgvector before AI ever speaks.
            </p>
            <p className="type-support mt-4" style={{ color: "var(--color-muted)" }}>
              Combines 5 custom FastMCP servers, Corrective RAG, tiered Gemini models on Azure, and a 2-step phone-bound QR anti-counterfeit flow.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {mediguard.technologies.map((tech) => (
                <span key={tech} className="ds-tag">
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <button
                type="button"
                aria-expanded={expandedSlug === mediguard.slug}
                onClick={() => toggle(mediguard.slug)}
                className="btn-text"
              >
                {expandedSlug === mediguard.slug ? (
                  <>
                    Hide engineering details <Minus className="btn-arrow h-4 w-4" />
                  </>
                ) : (
                  <>
                    Explore engineering details <Plus className="btn-arrow h-4 w-4" />
                  </>
                )}
              </button>
              {mediguard.liveUrl && (
                <a
                  href={mediguard.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-text"
                >
                  mediguard.us.ci <ArrowUpRight className="btn-arrow h-3.5 w-3.5" />
                </a>
              )}
              {mediguard.repoUrl && (
                <a
                  href={mediguard.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-text"
                >
                  GitHub <ArrowUpRight className="btn-arrow h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>

        {expandedSlug === mediguard.slug && <InlineCaseStudyPanel item={mediguard} />}
      </div>

      {/* SECONDARY FLAGSHIP PAIR — AdMind & VoiceOPS */}
      <div>
        <p className="technical-label" style={{ color: "var(--color-accent)" }}>
          Selected Private Systems
        </p>
        <div className="mt-8 grid gap-10 lg:grid-cols-2">
          {pair.map((item) => (
            <article
              key={item.slug}
              className="border-t pt-6"
              style={{ borderColor: "var(--color-ink)" }}
            >
              {item.artwork && (
                <div className="ds-media">
                  <img
                    src={item.artwork}
                    alt={`${item.name} editorial artwork`}
                    className="aspect-[3/2] w-full object-cover"
                  />
                </div>
              )}
              <div className="mt-6 flex items-baseline justify-between gap-4">
                <h3 className="type-project">{item.name}</h3>
                <span className="technical-label" style={{ color: "var(--color-muted)" }}>
                  Private · Active
                </span>
              </div>
              <p className="type-body mt-3">{item.shortDescription}</p>
              <button
                type="button"
                aria-expanded={expandedSlug === item.slug}
                onClick={() => toggle(item.slug)}
                className="btn-text mt-5"
              >
                {expandedSlug === item.slug ? (
                  <>
                    Hide details <Minus className="btn-arrow h-4 w-4" />
                  </>
                ) : (
                  <>
                    Explore engineering details <Plus className="btn-arrow h-4 w-4" />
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
        <div
          className="flex flex-col justify-between gap-5 border-b pb-6 md:flex-row md:items-end"
          style={{ borderColor: "var(--color-border)" }}
        >
          <div>
            <p className="technical-label" style={{ color: "var(--color-accent)" }}>
              Complete Archive
            </p>
            <h3 className="type-subheading mt-2">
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
                  className="border px-3 py-1.5 text-[12.5px] font-medium transition-colors"
                  style={{
                    borderRadius: "var(--radius-small)",
                    background: active ? "var(--color-ink)" : "var(--color-background)",
                    color: active ? "#FFFFFF" : "var(--color-body)",
                    borderColor: active ? "var(--color-ink)" : "var(--color-border)",
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          {filtered.map((item) => {
            const isOpen = expandedSlug === item.slug;
            return (
              <div
                key={item.slug}
                className="border-b py-6"
                style={{ borderColor: "var(--color-border)" }}
              >
                <div className="grid gap-4 sm:grid-cols-12 sm:items-center">
                  <div className="sm:col-span-2">
                    {item.artwork && (
                      <div className="ds-media">
                        <img
                          src={item.artwork}
                          alt={`${item.name} illustration`}
                          className="aspect-[3/2] w-full object-cover"
                        />
                      </div>
                    )}
                  </div>
                  <div className="sm:col-span-3">
                    <h4 className="text-[18px] font-semibold" style={{ color: "var(--color-ink)" }}>
                      {item.name}
                    </h4>
                    <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                      <StatusBadge status={item.status} />
                      {item.visibility === "Private" && (
                        <span className="ds-tag">Private</span>
                      )}
                    </div>
                  </div>
                  <p className="type-support sm:col-span-5">{item.shortDescription}</p>
                  <div className="sm:col-span-2 sm:text-right">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggle(item.slug)}
                      className="btn-text"
                    >
                      {isOpen ? (
                        <>
                          Close <Minus className="btn-arrow h-3.5 w-3.5" />
                        </>
                      ) : (
                        <>
                          Details <Plus className="btn-arrow h-3.5 w-3.5" />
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
      <div className="grid gap-6 sm:grid-cols-3">
        {docs.map((doc) => (
          <button
            key={doc.src}
            type="button"
            onClick={() => setActive(doc)}
            className="group text-left"
          >
            <div
              className="ds-media transition-colors group-hover:border-[var(--color-accent)]"
              style={{ background: "var(--color-background)" }}
            >
              <img
                src={doc.src}
                alt={doc.alt}
                className="aspect-[4/3] w-full object-contain p-1"
              />
            </div>
            <p className="technical-label mt-2" style={{ color: "var(--color-muted)" }}>
              {doc.caption} · Enlarge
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
            className="relative max-h-[92vh] max-w-4xl overflow-auto p-4"
            style={{
              background: "var(--color-background)",
              borderRadius: "var(--radius-medium)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Close document preview"
              className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center border"
              style={{
                background: "var(--color-background)",
                borderColor: "var(--color-border-strong)",
                borderRadius: "var(--radius-small)",
                color: "var(--color-ink)",
              }}
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={active.src}
              alt={active.alt}
              className="mx-auto max-h-[82vh] w-auto object-contain"
            />
            <p className="technical-label mt-3 text-center" style={{ color: "var(--color-muted)" }}>
              {active.caption}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
