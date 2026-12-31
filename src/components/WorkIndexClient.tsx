"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ProjectCategory, WorkItem } from "@/lib/portfolioData";
import { StatusBadge } from "@/components/StatusBadge";

const CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "Featured Systems",
  "Backend & Infrastructure",
  "AI & Applied Research",
  "Tools & Experiments",
];

export function WorkIndexClient({ items }: { items: WorkItem[] }) {
  const [selected, setSelected] = useState<"All" | ProjectCategory>("All");

  const filtered =
    selected === "All"
      ? items
      : items.filter((item) => item.category === selected);

  return (
    <div>
      {/* Clean editorial category filter */}
      <div
        className="flex flex-wrap gap-2 border-b border-[#e5e2dc] pb-6"
        role="tablist"
        aria-label="Filter projects by category"
      >
        {CATEGORIES.map((category) => {
          const active = selected === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelected(category)}
              className={`border px-3.5 py-1.5 text-[13px] transition-colors ${
                active
                  ? "border-[#111110] bg-[#111110] font-medium text-white"
                  : "border-[#e5e2dc] bg-white text-[#5e5c56] hover:border-[#cfccc4] hover:text-[#111110]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Structured directory */}
      <div className="mt-10 grid gap-8 md:grid-cols-2">
        {filtered.map((item) => (
          <article key={item.slug} className="hairline-card flex flex-col">
            {item.artwork && (
              <div className="overflow-hidden border-b border-[#e5e2dc] bg-[#faf9f6]">
                {item.hasCaseStudy ? (
                  <Link href={`/work/${item.slug}`} className="block">
                    <img
                      src={item.artwork}
                      alt={`${item.name} illustration`}
                      className="aspect-[3/2] w-full object-cover"
                    />
                  </Link>
                ) : (
                  <img
                    src={item.artwork}
                    alt={`${item.name} illustration`}
                    className="aspect-[3/2] w-full object-cover"
                  />
                )}
              </div>
            )}

            <div className="flex flex-1 flex-col p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[#706e67]">
                  {item.category}
                </span>
                <div className="flex items-center gap-2">
                  <StatusBadge status={item.status} />
                  {item.visibility === "Private" && (
                    <span className="font-mono-tech border border-[#e5e2dc] px-2 py-0.5 text-[11px] text-[#5e5c56]">
                      Private
                    </span>
                  )}
                </div>
              </div>

              <h2 className="mt-3 text-[20px] font-semibold tracking-[-0.02em] text-[#111110]">
                {item.hasCaseStudy ? (
                  <Link href={`/work/${item.slug}`} className="hover:text-[#e56a17]">
                    {item.name}
                  </Link>
                ) : (
                  item.name
                )}
              </h2>
              <p className="mt-2 flex-1 text-[14.5px] leading-[1.6] text-[#4a4945]">
                {item.shortDescription}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {item.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-tech bg-[#f3f2ee] px-2 py-0.5 text-[11.5px] text-[#4a4945]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-5 border-t border-[#ece9e2] pt-4 text-[13.5px] font-medium">
                {item.hasCaseStudy && (
                  <Link
                    href={`/work/${item.slug}`}
                    className="inline-flex items-center gap-1 text-[#111110] hover:text-[#e56a17]"
                  >
                    View Case Study
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )}
                {item.liveUrl && (
                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#5e5c56] hover:text-[#111110]"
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
                {!item.hasCaseStudy && !item.liveUrl && !item.repoUrl && (
                  <span className="font-mono-tech text-[12px] font-normal text-[#706e67]">
                    Private exploration — no public link
                  </span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
