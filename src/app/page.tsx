import { ArrowUpRight, Mail } from "lucide-react";
import {
  SITE_PROFILE,
  WORK_ITEMS,
  VERIFIED_CREDENTIALS,
  getWorkBySlug,
} from "@/lib/portfolioData";
import {
  ExpandableProjectSection,
  InlineDocumentViewer,
} from "@/components/OnePagePortfolioClient";

const EXPERTISE_GROUPS = [
  {
    index: "01",
    title: "Backend & Systems",
    built: ["Python", "Django & DRF", "FastAPI", "Rust (Axum)", "Express.js", "REST APIs", "RBAC & Multi-tenancy"],
  },
  {
    index: "02",
    title: "Frontend Engineering",
    built: ["TypeScript", "JavaScript", "React", "Next.js (App Router)", "Tailwind CSS", "MapLibre GL"],
  },
  {
    index: "03",
    title: "Data & Infrastructure",
    built: ["PostgreSQL & RLS", "SQLite (WAL)", "Redis / ARQ", "Docker Compose", "Playwright", "Firebase / Azure"],
  },
  {
    index: "04",
    title: "Applied AI",
    built: ["pgvector & RAG", "Corrective RAG", "5 FastMCP Servers", "Schema-gated LLMs", "Document Extraction"],
  },
];

const APPROACH_ITEMS = [
  {
    title: "Verify before generating",
    example: "MediGuard AI",
    body: "Deterministic PostgreSQL/DGDA and openFDA lookups always run before any language model speaks, so unverified medicine queries return honest not-found states.",
  },
  {
    title: "Enforce boundaries at the lowest layer",
    example: "VoiceOPS · ClientForge",
    body: "Tenant isolation belongs inside database Row-Level Security and server-side queryset managers—not just frontend state or informal conventions.",
  },
  {
    title: "Model uncertainty explicitly",
    example: "AdMind · Primus",
    body: "Unconfigured external providers report explicitly rather than returning fake success, and distributed sync states separate acknowledged from independently verified.",
  },
];

export default function HomePage() {
  const mediguard = getWorkBySlug("mediguard-ai")!;
  const admind = getWorkBySlug("admind")!;
  const voiceops = getWorkBySlug("voiceops")!;
  const cc = VERIFIED_CREDENTIALS.cloudcamp2026;

  const docs = [
    {
      src: cc.certificateImage,
      alt: "Certificate of Participation — Idea to Unicorn, The International AI Builders Congress 2026",
      caption: "CloudCamp 2026 Certificate",
    },
    {
      src: cc.tableCardImage,
      alt: "AI Builders Congress 2026 table card for MediGuard AI",
      caption: "Table Card · 1-M-02-07",
    },
    {
      src: cc.pitchScriptImage,
      alt: "MediGuard AI 3-Minute Live Pitch Script",
      caption: "3-Minute Live Pitch Script",
    },
  ];

  return (
    <div id="top">
      {/* 01 — HERO */}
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
              <a
                href="#work"
                className="inline-flex items-center gap-2 bg-[#111110] px-5 py-3 text-[14px] font-medium text-white transition-colors hover:bg-[#e56a17]"
              >
                Explore engineering work
              </a>
              <a
                href="#contact"
                className="text-[14px] font-medium text-[#111110] underline underline-offset-4 hover:text-[#e56a17]"
              >
                Contact
              </a>
              <a
                href={SITE_PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[14px] font-medium text-[#5e5c56] hover:text-[#111110]"
              >
                GitHub <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={SITE_PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[14px] font-medium text-[#5e5c56] hover:text-[#111110]"
              >
                LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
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

      {/* 02 — SELECTED WORK + INLINE CASE STUDIES + FULL 16-PROJECT ARCHIVE */}
      <section id="work" className="scroll-mt-20 mx-auto max-w-6xl px-6 py-24">
        <ExpandableProjectSection
          mediguard={mediguard}
          pair={[admind, voiceops]}
          allItems={WORK_ITEMS}
        />
      </section>

      {/* 03 — ENGINEERING EXPERTISE */}
      <section id="expertise" className="scroll-mt-20 border-y border-[#e5e2dc] bg-[#faf9f6]">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="border-b border-[#e5e2dc] pb-5">
            <p className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#e56a17]">
              Engineering Expertise
            </p>
            <h2 className="mt-2 text-[28px] font-semibold tracking-[-0.02em] text-[#111110]">
              Core Technical Areas
            </h2>
          </div>

          <div className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {EXPERTISE_GROUPS.map((g) => (
              <div key={g.index} className="border-t border-[#111110] pt-4">
                <p className="font-mono-tech text-[11px] text-[#e56a17]">
                  {g.index} / {g.title.toUpperCase()}
                </p>
                <ul className="mt-4 space-y-1.5 text-[14.5px] text-[#2c2b28]">
                  {g.built.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Compact Engineering Approach */}
          <div className="mt-16 border-t border-[#e5e2dc] pt-12">
            <p className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#706e67]">
              Engineering Approach
            </p>
            <div className="mt-6 grid gap-10 md:grid-cols-3">
              {APPROACH_ITEMS.map((item) => (
                <div key={item.title}>
                  <h3 className="text-[16px] font-semibold text-[#111110]">
                    {item.title}
                  </h3>
                  <p className="font-mono-tech mt-1 text-[11px] text-[#e56a17]">
                    {item.example}
                  </p>
                  <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#4a4945]">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 04 — ABOUT */}
      <section id="about" className="scroll-mt-20 mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#e56a17]">
              About
            </p>
            <h2 className="mt-2 text-[28px] font-semibold tracking-[-0.02em] text-[#111110]">
              {SITE_PROFILE.name}
            </h2>
            <p className="font-mono-tech mt-2 text-[12px] text-[#706e67]">
              {SITE_PROFILE.location}
            </p>
          </div>
          <div className="space-y-4 text-[16px] leading-[1.75] text-[#2c2b28] lg:col-span-8">
            <p>
              I&apos;m a software developer in Dhaka focused on backend engineering, full-stack web systems, and computer science fundamentals including data structures and algorithms.
            </p>
            <p>
              Most of my work involves taking messy, real-world problems—medicine verification, multi-tenant operations, web extraction, and voice workflows—and turning them into structured software with clear boundaries and explicit failure handling.
            </p>
            <p className="font-mono-tech pt-2 text-[12.5px] text-[#5e5c56]">
              HSC (Science, 2025) GPA 5.00 / 5.00 · SSC (Science, 2023) Golden GPA 5.00 / 5.00 · IELTS Academic 7.0
            </p>
          </div>
        </div>
      </section>

      {/* 05 — RECOGNITION & CREDENTIALS (WITH INLINE DOCUMENT LIGHTBOX) */}
      <section id="recognition" className="scroll-mt-20 border-t border-[#e5e2dc] bg-[#faf9f6]">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="border-b border-[#e5e2dc] pb-5">
            <p className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#e56a17]">
              Recognition &amp; Credentials
            </p>
            <h2 className="mt-2 text-[28px] font-semibold tracking-[-0.02em] text-[#111110]">
              Verified Certificates &amp; Milestones
            </h2>
          </div>

          {/* Official CloudCamp 2026 Documents with inline click-to-enlarge viewer */}
          <div className="mt-10">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-[20px] font-semibold text-[#111110]">
                {cc.title}
              </h3>
              <span className="font-mono-tech text-[12px] text-[#706e67]">
                {cc.date}
              </span>
            </div>
            <p className="mt-1 text-[14.5px] text-[#4a4945]">
              {cc.event} · {cc.organizer} · Showcased {cc.projectShowcased} ({cc.tableLocation})
            </p>

            <div className="mt-6">
              <InlineDocumentViewer docs={docs} />
            </div>

            <p className="mt-4 text-[12.5px] text-[#706e67]">
              Signatories: {cc.signatories.join(" · ")}
            </p>
          </div>

          {/* Separate: Potential University Grant Interest (not awarded) */}
          <div className="mt-12 border-t border-[#e5e2dc] pt-10">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-[19px] font-semibold text-[#111110]">
                MediGuard AI — Potential University Grant Interest ({cc.grantInterest.totalPotential})
              </h3>
              <span className="font-mono-tech border border-[#f5cfb4] bg-[#fff4ec] px-2 py-0.5 text-[11px] text-[#a8490b]">
                Not Awarded · Follow-Up Stage
              </span>
            </div>
            <div className="mt-5 grid gap-6 md:grid-cols-2">
              {cc.grantInterest.items.map((g) => (
                <div key={g.source} className="border-l-2 border-[#e56a17] pl-5">
                  <p className="font-mono-tech text-[12px] font-semibold text-[#e56a17]">
                    {g.amount} (potential)
                  </p>
                  <p className="mt-1 text-[15px] font-semibold text-[#111110]">
                    {g.source}
                  </p>
                  <p className="mt-1.5 text-[14px] leading-[1.6] text-[#4a4945]">
                    {g.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Academics, Coursework & Leadership */}
          <div className="mt-12 grid gap-10 border-t border-[#e5e2dc] pt-10 md:grid-cols-2">
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#706e67]">
                Academics &amp; Coursework
              </p>
              <ul className="mt-4 divide-y divide-[#e5e2dc]">
                {VERIFIED_CREDENTIALS.education.map((e) => (
                  <li key={e.title} className="flex justify-between gap-4 py-3 text-[14.5px]">
                    <span className="text-[#111110]">{e.title}</span>
                    <span className="font-mono-tech shrink-0 text-[12.5px] text-[#5e5c56]">
                      {e.detail} · {e.period}
                    </span>
                  </li>
                ))}
                <li className="flex justify-between gap-4 py-3 text-[14.5px]">
                  <span className="text-[#111110]">{VERIFIED_CREDENTIALS.language.title}</span>
                  <span className="font-mono-tech shrink-0 text-[12.5px] text-[#5e5c56]">
                    {VERIFIED_CREDENTIALS.language.detail}
                  </span>
                </li>
                {VERIFIED_CREDENTIALS.coursework.map((c) => (
                  <li key={c.title} className="flex justify-between gap-4 py-3 text-[14px]">
                    <span className="text-[#4a4945]">{c.title}</span>
                    <span className="font-mono-tech shrink-0 text-[12px] text-[#706e67]">
                      {c.year}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#706e67]">
                Leadership &amp; Recognition
              </p>
              <ul className="mt-4 divide-y divide-[#e5e2dc]">
                {VERIFIED_CREDENTIALS.recognition.map((r) => (
                  <li key={r.title} className="py-3">
                    <div className="flex justify-between gap-4 text-[14.5px]">
                      <span className="font-medium text-[#111110]">{r.title}</span>
                      <span className="font-mono-tech shrink-0 text-[12px] text-[#706e67]">
                        {r.period}
                      </span>
                    </div>
                    <p className="mt-1 text-[13.5px] text-[#5e5c56]">{r.detail}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Real Project Photos Archive (Inline Collapsible) */}
          <details className="mt-12 border-t border-[#e5e2dc] pt-8">
            <summary className="font-mono-tech cursor-pointer text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#111110] hover:text-[#e56a17]">
              Project Screenshots &amp; Brand Archive ({VERIFIED_CREDENTIALS.projectArchivePhotos.length} items) +
            </summary>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {VERIFIED_CREDENTIALS.projectArchivePhotos.map((photo) => (
                <figure key={photo.image} className="bg-white border border-[#e5e2dc]">
                  <img
                    src={photo.image}
                    alt={photo.title}
                    className="aspect-[16/10] w-full object-cover border-b border-[#e5e2dc]"
                  />
                  <figcaption className="p-3">
                    <p className="text-[13px] font-medium text-[#111110]">{photo.title}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </details>
        </div>
      </section>

      {/* 06 — CONTACT */}
      <section id="contact" className="scroll-mt-20 border-t border-[#e5e2dc] bg-white">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#e56a17]">
                Contact
              </p>
              <h2 className="mt-2 text-[32px] font-semibold tracking-[-0.025em] text-[#111110]">
                Let&apos;s talk about building something solid.
              </h2>
            </div>
            <div className="lg:col-span-6">
              <div className="divide-y divide-[#e5e2dc] border-y border-[#e5e2dc]">
                <a
                  href={`mailto:${SITE_PROFILE.email}`}
                  className="flex items-center justify-between py-3.5 text-[15px] font-medium text-[#111110] hover:text-[#e56a17]"
                >
                  <span>{SITE_PROFILE.email}</span>
                  <Mail className="h-4 w-4 text-[#706e67]" />
                </a>
                <a
                  href={SITE_PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between py-3.5 text-[15px] font-medium text-[#111110] hover:text-[#e56a17]"
                >
                  <span>WhatsApp · {SITE_PROFILE.whatsapp}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#706e67]" />
                </a>
                <a
                  href={SITE_PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between py-3.5 text-[15px] font-medium text-[#111110] hover:text-[#e56a17]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-4 w-4 text-[#706e67]" />
                </a>
                <a
                  href={SITE_PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between py-3.5 text-[15px] font-medium text-[#111110] hover:text-[#e56a17]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-4 w-4 text-[#706e67]" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
