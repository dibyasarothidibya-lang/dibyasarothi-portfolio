import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { WORK_ITEMS, getWorkBySlug } from "@/lib/portfolioData";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { StatusBadge } from "@/components/StatusBadge";

export async function generateStaticParams() {
  return WORK_ITEMS.filter((i) => i.hasCaseStudy).map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getWorkBySlug(slug);
  if (!item) return { title: "Case Study" };
  return {
    title: `${item.name} — Case Study`,
    description: item.shortDescription,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getWorkBySlug(slug);

  if (!item || !item.caseStudy) {
    notFound();
  }

  const cs = item.caseStudy;
  const allStudies = WORK_ITEMS.filter((w) => w.hasCaseStudy);
  const idx = allStudies.findIndex((w) => w.slug === item.slug);
  const nextStudy = allStudies[(idx + 1) % allStudies.length];

  return (
    <article className="mx-auto max-w-4xl px-6 py-16">
      <Link
        href="/work"
        className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#5e5c56] hover:text-[#111110]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Engineering Work
      </Link>

      <header className="mt-8 border-b border-[#e5e2dc] pb-10">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#e56a17]">
            {item.category}
          </span>
          <StatusBadge status={item.status} />
          <span className="font-mono-tech border border-[#e5e2dc] px-2 py-0.5 text-[11px] text-[#5e5c56]">
            {item.visibility}
          </span>
          <span className="font-mono-tech text-[11px] text-[#706e67]">
            {item.year}
          </span>
        </div>

        <h1 className="mt-4 text-[40px] leading-[1.1] font-semibold tracking-[-0.03em] text-[#111110] sm:text-[46px]">
          {item.name}
        </h1>
        <p className="mt-4 text-[18px] leading-[1.6] text-[#4a4945]">
          {item.shortDescription}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {item.technologies.map((tech) => (
            <span
              key={tech}
              className="font-mono-tech bg-[#f3f2ee] px-2.5 py-1 text-[12px] text-[#4a4945]"
            >
              {tech}
            </span>
          ))}
        </div>
      </header>

      {item.artwork && (
        <div className="mt-10 overflow-hidden border border-[#e5e2dc] bg-[#faf9f6]">
          <img
            src={item.artwork}
            alt={`${item.name} editorial artwork`}
            className="aspect-[3/2] w-full object-cover"
          />
        </div>
      )}

      <section className="mt-14 space-y-4">
        <h2 className="font-mono-tech text-[12px] uppercase tracking-[0.12em] text-[#e56a17]">
          01 — Overview
        </h2>
        {cs.overview.map((p, i) => (
          <p key={i} className="text-[16px] leading-[1.75] text-[#2c2b28]">
            {p}
          </p>
        ))}
      </section>

      <section className="mt-14 space-y-4 border-t border-[#e5e2dc] pt-10">
        <h2 className="font-mono-tech text-[12px] uppercase tracking-[0.12em] text-[#e56a17]">
          02 — Problem &amp; Motivation
        </h2>
        {cs.problem.map((p, i) => (
          <p key={i} className="text-[16px] leading-[1.75] text-[#2c2b28]">
            {p}
          </p>
        ))}
      </section>

      <section className="mt-14 space-y-5 border-t border-[#e5e2dc] pt-10">
        <h2 className="font-mono-tech text-[12px] uppercase tracking-[0.12em] text-[#e56a17]">
          03 — System Architecture
        </h2>
        <ArchitectureDiagram diagramKey={cs.architecture.diagramKey} />
        <p className="font-mono-tech text-[12px] text-[#706e67]">
          {cs.architecture.caption}
        </p>
        <p className="text-[16px] leading-[1.75] text-[#2c2b28]">
          {cs.architecture.explanation}
        </p>
      </section>

      <section className="mt-14 space-y-5 border-t border-[#e5e2dc] pt-10">
        <h2 className="font-mono-tech text-[12px] uppercase tracking-[0.12em] text-[#e56a17]">
          04 — Technology &amp; Engineering Decisions
        </h2>
        <div className="overflow-x-auto border border-[#e5e2dc]">
          <table className="w-full border-collapse text-left text-[14px]">
            <thead>
              <tr className="border-b border-[#e5e2dc] bg-[#faf9f6] text-[12px] text-[#5e5c56]">
                <th className="p-4 font-medium">Decision</th>
                <th className="p-4 font-medium">Alternative Considered</th>
                <th className="p-4 font-medium">Rationale</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e5e2dc]">
              {cs.decisions.map((d) => (
                <tr key={d.decision}>
                  <td className="p-4 align-top font-medium text-[#111110]">
                    {d.decision}
                  </td>
                  <td className="p-4 align-top text-[#5e5c56]">
                    {d.alternatives}
                  </td>
                  <td className="p-4 align-top text-[#2c2b28]">{d.rationale}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-14 space-y-6 border-t border-[#e5e2dc] pt-10">
        <h2 className="font-mono-tech text-[12px] uppercase tracking-[0.12em] text-[#e56a17]">
          05 — Implementation Details
        </h2>
        <div className="grid gap-8 sm:grid-cols-2">
          {cs.implementation.map((block) => (
            <div key={block.area} className="border-l-2 border-[#e5e2dc] pl-5">
              <h3 className="text-[16px] font-semibold text-[#111110]">
                {block.area}
              </h3>
              <ul className="mt-3 space-y-2 text-[14.5px] leading-[1.6] text-[#4a4945]">
                {block.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14 space-y-6 border-t border-[#e5e2dc] pt-10">
        <h2 className="font-mono-tech text-[12px] uppercase tracking-[0.12em] text-[#e56a17]">
          06 — Difficult Technical Challenges
        </h2>
        <div className="space-y-6">
          {cs.challenges.map((c) => (
            <div key={c.challenge} className="border-b border-[#ece9e2] pb-5">
              <p className="text-[15.5px] font-medium text-[#111110]">
                {c.challenge}
              </p>
              <p className="mt-2 text-[15px] leading-[1.65] text-[#4a4945]">
                {c.resolution}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14 space-y-3 border-t border-[#e5e2dc] pt-10">
        <h2 className="font-mono-tech text-[12px] uppercase tracking-[0.12em] text-[#e56a17]">
          07 — Trade-offs &amp; Limitations
        </h2>
        <ul className="list-disc space-y-2 pl-5 text-[15.5px] leading-[1.7] text-[#2c2b28]">
          {cs.tradeoffs.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </section>

      <section className="mt-14 space-y-3 border-t border-[#e5e2dc] pt-10">
        <h2 className="font-mono-tech text-[12px] uppercase tracking-[0.12em] text-[#e56a17]">
          08 — Current Status
        </h2>
        <p className="text-[15.5px] leading-[1.7] text-[#2c2b28]">
          {cs.statusNote}
        </p>
      </section>

      <section className="mt-14 space-y-3 border-t border-[#e5e2dc] pt-10">
        <h2 className="font-mono-tech text-[12px] uppercase tracking-[0.12em] text-[#e56a17]">
          09 — Future Direction
        </h2>
        <ul className="list-disc space-y-2 pl-5 text-[15.5px] leading-[1.7] text-[#2c2b28]">
          {cs.futureDirection.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </section>

      <section className="mt-14 space-y-4 border-t border-[#e5e2dc] pt-10">
        <h2 className="font-mono-tech text-[12px] uppercase tracking-[0.12em] text-[#e56a17]">
          10 — Links
        </h2>
        <div className="flex flex-wrap items-center gap-6 text-[14.5px] font-medium">
          {item.liveUrl && (
            <a
              href={item.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#111110] hover:text-[#e56a17]"
            >
              Live Demo
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
          {item.repoUrl && (
            <a
              href={item.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#111110] hover:text-[#e56a17]"
            >
              Public Repository
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
          {!item.liveUrl && !item.repoUrl && (
            <p className="text-[14.5px] font-normal text-[#5e5c56]">
              Private repository — source code and internal deployment links are not publicly shared.
            </p>
          )}
        </div>
      </section>

      <div className="mt-16 border-t border-[#e5e2dc] pt-8">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#706e67]">
          Next Case Study
        </p>
        <Link
          href={`/work/${nextStudy.slug}`}
          className="mt-2 inline-flex items-center gap-2 text-[22px] font-semibold tracking-[-0.02em] text-[#111110] hover:text-[#e56a17]"
        >
          {nextStudy.name}
          <ArrowRight className="h-5 w-5" />
        </Link>
      </div>
    </article>
  );
}
