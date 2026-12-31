import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import {
  SITE_PROFILE,
  WORK_ITEMS,
  VERIFIED_CREDENTIALS,
  getWorkBySlug,
} from "@/lib/portfolioData";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";

const CAPABILITY_ROWS = [
  {
    area: "Backend systems",
    detail: "Multi-tenant APIs, RBAC, async job queues, and Rust/Python service architecture.",
    stack: "Django · FastAPI · Rust (Axum) · Express",
  },
  {
    area: "Full-stack applications",
    detail: "End-to-end web products with strict TypeScript contracts and fast, restrained UIs.",
    stack: "Next.js · React · TypeScript · Tailwind",
  },
  {
    area: "Database & data engineering",
    detail: "Normalized schemas, Row-Level Security, WAL durability, extraction, and deduplication.",
    stack: "PostgreSQL · SQLite · Redis · Playwright",
  },
  {
    area: "Applied AI",
    detail: "Evidence-grounded retrieval, schema-gated outputs, and voice/workflow orchestration.",
    stack: "pgvector · FastMCP · Corrective RAG · Twilio",
  },
  {
    area: "Software architecture",
    detail: "Adapter boundaries, idempotent webhooks, decimal billing math, and explicit failure states.",
    stack: "Docker · Firebase · GitHub Actions",
  },
];

export default function HomePage() {
  const mediguard = getWorkBySlug("mediguard-ai")!;
  const admind = getWorkBySlug("admind")!;
  const voiceops = getWorkBySlug("voiceops")!;
  const supportingSlugs = ["data-harbour", "clientforge", "omnios", "primus", "bhara-koto"];
  const supporting = supportingSlugs
    .map((s) => WORK_ITEMS.find((w) => w.slug === s))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  return (
    <div>
      {/* 1. EDITORIAL HERO — Clean 4:5 Portrait, Zero Frame Noise */}
      <section className="overflow-x-hidden border-b border-[#e5e2dc] bg-[#faf9f6]">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-16 lg:py-24">
          <div className="min-w-0 lg:col-span-7">
            <p className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#706e67] sm:text-[11.5px]">
              {SITE_PROFILE.name} · {SITE_PROFILE.location}
            </p>
            <h1 className="mt-5 max-w-[18ch] text-[34px] leading-[1.08] font-semibold tracking-[-0.03em] text-[#111110] sm:text-[48px] lg:text-[56px]">
              {SITE_PROFILE.heroHeadline}
            </h1>
            <p className="mt-5 max-w-xl text-[16px] leading-[1.65] text-[#4a4945] sm:text-[17.5px]">
              {SITE_PROFILE.heroSummary}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <Link
                href="/work"
                className="inline-flex items-center gap-2 bg-[#111110] px-5 py-3 text-[14px] font-medium text-white transition-colors hover:bg-[#e56a17]"
              >
                Explore engineering work
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={SITE_PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#111110] underline underline-offset-4 hover:text-[#e56a17]"
              >
                GitHub
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={SITE_PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#5e5c56] hover:text-[#111110]"
              >
                LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 lg:flex lg:justify-end">
            <img
              src={SITE_PROFILE.portrait}
              alt="Dibya Sarothi Simanta"
              className="aspect-[4/5] w-full max-w-[360px] object-cover object-[50%_20%]"
            />
          </div>
        </div>
      </section>

      {/* 2. FLAGSHIP FEATURE — Full-Width Asymmetrical Editorial Narrative */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="flex flex-col justify-between gap-4 border-b border-[#111110] pb-4 sm:flex-row sm:items-end">
          <p className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#e56a17]">
            Flagship Project
          </p>
          <p className="font-mono-tech text-[11px] tracking-[0.08em] uppercase text-[#706e67]">
            Public · Live Deployment · CloudCamp 2026 Showcase
          </p>
        </div>

        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <Link href={`/work/${mediguard.slug}`} className="block overflow-hidden bg-[#faf9f6]">
              <img
                src={mediguard.artwork}
                alt="MediGuard AI conceptual illustration"
                className="aspect-[3/2] w-full object-cover"
              />
            </Link>
          </div>

          <div className="lg:col-span-5">
            <h2 className="text-[36px] leading-[1.1] font-semibold tracking-[-0.03em] text-[#111110]">
              {mediguard.name}
            </h2>
            <p className="mt-4 text-[16.5px] leading-[1.65] text-[#2c2b28]">
              Post-visit healthcare infrastructure built to eliminate guesswork after a doctor&apos;s consultation. Every answer is grounded against nearly 50,000 official DGDA and live openFDA records before AI ever speaks.
            </p>
            <p className="mt-4 text-[15px] leading-[1.65] text-[#5e5c56]">
              Its 2-step, phone-bound QR verification ties a buyer&apos;s number to a package&apos;s batch and serial code—immediately flagging copied or reused scans as counterfeit.
            </p>
            <p className="font-mono-tech mt-6 text-[12px] text-[#706e67]">
              Django · Next.js · PostgreSQL + pgvector · FastMCP · Azure
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link
                href={`/work/${mediguard.slug}`}
                className="inline-flex items-center gap-2 border-b-2 border-[#e56a17] pb-1 text-[14.5px] font-semibold text-[#111110] hover:text-[#e56a17]"
              >
                Read case study
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={mediguard.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[14px] font-medium text-[#5e5c56] hover:text-[#111110]"
              >
                mediguard.us.ci
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Embedded architecture preview for flagship */}
        <div className="mt-12">
          <ArchitectureDiagram diagramKey="mediguard" />
        </div>
      </section>

      {/* 3. SECONDARY FLAGSHIP PAIR — Open Editorial Spreads (No Heavy Card Boxes) */}
      <section className="border-t border-[#e5e2dc] bg-[#faf9f6]">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#e56a17]">
            Selected Private Systems
          </p>
          <div className="mt-8 grid gap-14 lg:grid-cols-2">
            {[admind, voiceops].map((item) => (
              <article key={item.slug} className="border-t border-[#111110] pt-6">
                <Link href={`/work/${item.slug}`} className="block overflow-hidden bg-white">
                  <img
                    src={item.artwork}
                    alt={`${item.name} editorial artwork`}
                    className="aspect-[3/2] w-full object-cover"
                  />
                </Link>
                <div className="mt-6 flex items-baseline justify-between gap-4">
                  <h3 className="text-[26px] font-semibold tracking-[-0.025em] text-[#111110]">
                    <Link href={`/work/${item.slug}`} className="hover:text-[#e56a17]">
                      {item.name}
                    </Link>
                  </h3>
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[#706e67]">
                    Private · Active
                  </span>
                </div>
                <p className="mt-3 text-[15.5px] leading-[1.65] text-[#4a4945]">
                  {item.slug === "admind"
                    ? "A five-crate pure-Rust SaaS backend enforcing compile-time boundaries, Argon2id auth, SQLite WAL durability, and explicit reporting for unconfigured providers."
                    : "Multi-tenant AI voice operations platform isolating organizations with PostgreSQL Row-Level Security while decoupling Twilio, Vapi, and Retell behind clean adapters."}
                </p>
                <Link
                  href={`/work/${item.slug}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-medium text-[#111110] hover:text-[#e56a17]"
                >
                  Read case study
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SUPPORTING SYSTEMS — Compact Editorial Ledger (Not Cloned Cards) */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="flex flex-col justify-between gap-3 border-b border-[#e5e2dc] pb-5 sm:flex-row sm:items-end">
          <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-[#111110]">
            More Engineering Systems
          </h2>
          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#111110] hover:text-[#e56a17]"
          >
            Full 16-project archive
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="divide-y divide-[#e5e2dc]">
          {supporting.map((item) => (
            <Link
              key={item.slug}
              href={`/work/${item.slug}`}
              className="group grid gap-5 py-6 sm:grid-cols-12 sm:items-center"
            >
              <div className="sm:col-span-2">
                {item.artwork && (
                  <img
                    src={item.artwork}
                    alt={`${item.name} illustration`}
                    className="aspect-[3/2] w-full object-cover"
                  />
                )}
              </div>
              <div className="sm:col-span-3">
                <h3 className="text-[18px] font-semibold text-[#111110] group-hover:text-[#e56a17]">
                  {item.name}
                </h3>
                <p className="font-mono-tech mt-0.5 text-[11px] uppercase tracking-[0.06em] text-[#706e67]">
                  {item.visibility} · {item.status}
                </p>
              </div>
              <p className="text-[14.5px] leading-[1.6] text-[#4a4945] sm:col-span-5">
                {item.shortDescription}
              </p>
              <span className="inline-flex items-center gap-1 text-[13.5px] font-medium text-[#111110] group-hover:text-[#e56a17] sm:col-span-2 sm:justify-end">
                Case study
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. SIMPLIFIED CAPABILITIES & CREDENTIALS SNAPSHOT */}
      <section className="border-t border-[#e5e2dc] bg-[#faf9f6]">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="grid gap-16 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#e56a17]">
                Where I Build
              </p>
              <div className="mt-6 divide-y divide-[#e5e2dc] border-y border-[#e5e2dc]">
                {CAPABILITY_ROWS.map((row) => (
                  <div
                    key={row.area}
                    className="grid gap-1.5 py-4 sm:grid-cols-12 sm:items-baseline"
                  >
                    <p className="text-[15px] font-semibold text-[#111110] sm:col-span-4">
                      {row.area}
                    </p>
                    <div className="sm:col-span-8">
                      <p className="text-[14px] text-[#4a4945]">{row.detail}</p>
                      <p className="font-mono-tech mt-1 text-[11.5px] text-[#706e67]">
                        {row.stack}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <p className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#e56a17]">
                Credentials
              </p>
              <ul className="mt-6 divide-y divide-[#e5e2dc] border-y border-[#e5e2dc]">
                <li className="py-4">
                  <p className="text-[15px] font-medium text-[#111110]">
                    CloudCamp Bangladesh · AI Builders Congress 2026
                  </p>
                  <p className="text-[13.5px] text-[#5e5c56]">
                    Certificate of Participation — Idea to Unicorn (Dec 2026)
                  </p>
                </li>
                <li className="flex items-baseline justify-between gap-4 py-4">
                  <span className="text-[15px] font-medium text-[#111110]">
                    HSC (Science) · GPA 5.00 / 5.00
                  </span>
                  <span className="font-mono-tech text-[12px] text-[#706e67]">2025</span>
                </li>
                <li className="flex items-baseline justify-between gap-4 py-4">
                  <span className="text-[15px] font-medium text-[#111110]">
                    SSC (Science) · Golden GPA 5.00
                  </span>
                  <span className="font-mono-tech text-[12px] text-[#706e67]">2023</span>
                </li>
                <li className="flex items-baseline justify-between gap-4 py-4">
                  <span className="text-[15px] font-medium text-[#111110]">
                    {VERIFIED_CREDENTIALS.language.title} · {VERIFIED_CREDENTIALS.language.detail}
                  </span>
                  <span className="font-mono-tech text-[12px] text-[#706e67]">2025</span>
                </li>
              </ul>
              <Link
                href="/credentials"
                className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-medium text-[#111110] hover:text-[#e56a17]"
              >
                View certificates &amp; archive
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
