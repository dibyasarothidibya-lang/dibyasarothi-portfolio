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
    {
      src: "/credentials/bncc-cadetship-certificate.png",
      alt: "BNCC Cadetship Certificate — Senior Sergeant, Dhaka Collegiate School",
      caption: "BNCC Senior Sergeant Certificate",
    },
    {
      src: "/credentials/udemy-100-days-python.png",
      alt: "Udemy Certificate — 100 Days of Code: The Complete Python Pro Bootcamp",
      caption: "Udemy · 100 Days of Code",
    },
    {
      src: "/credentials/coursera-supervised-ml.png",
      alt: "Coursera Certificate — Supervised Machine Learning: Regression and Classification",
      caption: "Coursera · Supervised ML",
    },
  ];

  return (
    <div id="top" style={{ background: "var(--color-background)" }}>
      {/* 01 — HERO (WHITE PRIMARY CANVAS) */}
      <section className="ds-section border-b" style={{ borderColor: "var(--color-border)" }}>
        <div className="ds-container grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="min-w-0 lg:col-span-7">
            <p className="technical-label" style={{ color: "var(--color-muted)" }}>
              {SITE_PROFILE.name} · {SITE_PROFILE.location}
            </p>
            <h1 className="type-hero mt-5 max-w-[16ch]">
              {SITE_PROFILE.heroHeadline}
            </h1>
            <p className="type-lead mt-6">{SITE_PROFILE.heroSummary}</p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a href="#work" className="btn-primary">
                Explore engineering work
              </a>
              <a href="#contact" className="btn-secondary">
                Contact
              </a>
              <a
                href={SITE_PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-text ml-2"
              >
                GitHub <ArrowUpRight className="btn-arrow h-3.5 w-3.5" />
              </a>
              <a
                href={SITE_PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-text"
              >
                LinkedIn <ArrowUpRight className="btn-arrow h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 lg:flex lg:justify-end">
            <div className="ds-media w-full max-w-[360px]">
              <img
                src={SITE_PROFILE.portrait}
                alt="Dibya Sarothi Simanta"
                className="aspect-[4/5] w-full object-cover object-[50%_20%]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 02 — SELECTED WORK + INLINE CASE STUDIES + FULL 16-PROJECT ARCHIVE (WHITE CANVAS) */}
      <section id="work" className="ds-section scroll-mt-20">
        <div className="ds-container">
          <ExpandableProjectSection
            mediguard={mediguard}
            pair={[admind, voiceops]}
            allItems={WORK_ITEMS}
          />
        </div>
      </section>

      {/* 03 — ENGINEERING EXPERTISE (OCCASIONAL #F7F6F3 SURFACE) */}
      <section
        id="expertise"
        className="ds-section scroll-mt-20 border-y"
        style={{
          background: "var(--color-surface)",
          borderColor: "var(--color-border)",
        }}
      >
        <div className="ds-container">
          <div className="border-b pb-5" style={{ borderColor: "var(--color-border)" }}>
            <p className="technical-label" style={{ color: "var(--color-accent)" }}>
              Engineering Expertise
            </p>
            <h2 className="type-section mt-2">Core Technical Areas</h2>
          </div>

          <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {EXPERTISE_GROUPS.map((g) => (
              <div
                key={g.index}
                className="border-t pt-4"
                style={{ borderColor: "var(--color-ink)" }}
              >
                <p className="technical-label" style={{ color: "var(--color-accent)" }}>
                  {g.index} / {g.title}
                </p>
                <ul className="type-support mt-4 space-y-1.5" style={{ color: "var(--color-ink)" }}>
                  {g.built.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-16 border-t pt-12" style={{ borderColor: "var(--color-border)" }}>
            <p className="technical-label" style={{ color: "var(--color-muted)" }}>
              Engineering Approach
            </p>
            <div className="mt-6 grid gap-10 md:grid-cols-3">
              {APPROACH_ITEMS.map((item) => (
                <div key={item.title}>
                  <h3 className="type-subheading">{item.title}</h3>
                  <p className="technical-label mt-1.5" style={{ color: "var(--color-accent)" }}>
                    {item.example}
                  </p>
                  <p className="type-support mt-3">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 04 — ABOUT (WHITE CANVAS) */}
      <section
        id="about"
        className="ds-section scroll-mt-20 border-b"
        style={{ borderColor: "var(--color-border)" }}
      >
        <div className="ds-container grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="technical-label" style={{ color: "var(--color-accent)" }}>
              About
            </p>
            <h2 className="type-section mt-2">{SITE_PROFILE.name}</h2>
            <p className="technical-label mt-3" style={{ color: "var(--color-muted)" }}>
              {SITE_PROFILE.location}
            </p>
          </div>
          <div className="type-body space-y-4 lg:col-span-8">
            <p>
              I&apos;m a software developer in Dhaka focused on backend engineering, full-stack web systems, and computer science fundamentals including data structures and algorithms.
            </p>
            <p>
              Most of my work involves taking messy, real-world problems—medicine verification, multi-tenant operations, web extraction, and voice workflows—and turning them into structured software with clear boundaries and explicit failure handling.
            </p>
            <p className="technical-label pt-2" style={{ color: "var(--color-muted)" }}>
              HSC (Science, 2025) GPA 5.00 / 5.00 · SSC (Science, 2023) Golden GPA 5.00 / 5.00 · IELTS Academic 7.0
            </p>
          </div>
        </div>
      </section>

      {/* 05 — RECOGNITION & CREDENTIALS (WHITE CANVAS) */}
      <section
        id="recognition"
        className="ds-section scroll-mt-20 border-b"
        style={{ borderColor: "var(--color-border)" }}
      >
        <div className="ds-container">
          <div className="border-b pb-5" style={{ borderColor: "var(--color-border)" }}>
            <p className="technical-label" style={{ color: "var(--color-accent)" }}>
              Recognition &amp; Credentials
            </p>
            <h2 className="type-section mt-2">Verified Certificates &amp; Milestones</h2>
          </div>

          <div className="mt-10">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="type-subheading">{cc.title}</h3>
              <span className="technical-label" style={{ color: "var(--color-muted)" }}>
                {cc.date}
              </span>
            </div>
            <p className="type-support mt-1">
              {cc.event} · {cc.organizer} · Showcased {cc.projectShowcased} ({cc.tableLocation})
            </p>

            <div className="mt-6">
              <InlineDocumentViewer docs={docs} />
            </div>

            <p className="type-support mt-4" style={{ color: "var(--color-muted)" }}>
              Signatories: {cc.signatories.join(" · ")}
            </p>
          </div>

          {/* Separate Subsection: Research & Solution Discussions (NOT a personal award or MediGuard funding) */}
          <div className="mt-14 border-t pt-10" style={{ borderColor: "var(--color-border)" }}>
            <h3 className="type-subheading">
              {cc.researchDiscussions.title}
            </h3>
            <p className="type-body mt-3">
              {cc.researchDiscussions.body}
            </p>
            <p className="type-support mt-3" style={{ color: "var(--color-muted)" }}>
              <span className="font-medium" style={{ color: "var(--color-ink)" }}>
                Context:{" "}
              </span>
              {cc.researchDiscussions.context}
            </p>
          </div>

          {/* Key Verified Credentials — Scannable Visual Grid (Not Buried Text Lists) */}
          <div className="mt-14 border-t pt-10" style={{ borderColor: "var(--color-border)" }}>
            <p className="technical-label" style={{ color: "var(--color-muted)" }}>
              Academics &amp; Language Proficiency
            </p>
            <div className="mt-5 grid gap-5 sm:grid-cols-3">
              <div
                className="border p-6"
                style={{
                  background: "var(--color-surface)",
                  borderColor: "var(--color-border)",
                  borderRadius: "var(--radius-medium)",
                }}
              >
                <p className="technical-label" style={{ color: "var(--color-accent)" }}>
                  IELTS Academic · 2025
                </p>
                <p
                  className="mt-3 text-[40px] leading-none font-semibold"
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    color: "var(--color-ink)",
                    fontVariantNumeric: "tabular-nums",
                    letterSpacing: "-0.03em",
                  }}
                >
                  7.0
                </p>
                <p className="type-support mt-2" style={{ color: "var(--color-muted)" }}>
                  Overall Band Score · IDP / British Council
                </p>
              </div>

              <div
                className="border p-6"
                style={{
                  background: "var(--color-surface)",
                  borderColor: "var(--color-border)",
                  borderRadius: "var(--radius-medium)",
                }}
              >
                <p className="technical-label" style={{ color: "var(--color-accent)" }}>
                  HSC Science · 2025
                </p>
                <p
                  className="mt-3 text-[40px] leading-none font-semibold"
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    color: "var(--color-ink)",
                    fontVariantNumeric: "tabular-nums",
                    letterSpacing: "-0.03em",
                  }}
                >
                  5.00
                </p>
                <p className="type-support mt-2" style={{ color: "var(--color-muted)" }}>
                  GPA 5.00 / 5.00 · Education Board, Bangladesh
                </p>
              </div>

              <div
                className="border p-6"
                style={{
                  background: "var(--color-surface)",
                  borderColor: "var(--color-border)",
                  borderRadius: "var(--radius-medium)",
                }}
              >
                <p className="technical-label" style={{ color: "var(--color-accent)" }}>
                  SSC Science · 2023
                </p>
                <p
                  className="mt-3 text-[40px] leading-none font-semibold"
                  style={{
                    fontFamily: "var(--font-inter-tight), sans-serif",
                    color: "var(--color-ink)",
                    fontVariantNumeric: "tabular-nums",
                    letterSpacing: "-0.03em",
                  }}
                >
                  5.00
                </p>
                <p className="type-support mt-2" style={{ color: "var(--color-muted)" }}>
                  Golden GPA 5.00 / 5.00 · Education Board, Bangladesh
                </p>
              </div>
            </div>
          </div>

          {/* Coursework & Leadership — Clean 2x2 Visual Cards */}
          <div className="mt-12 border-t pt-10" style={{ borderColor: "var(--color-border)" }}>
            <p className="technical-label" style={{ color: "var(--color-muted)" }}>
              Certifications, Leadership &amp; Recognition
            </p>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {VERIFIED_CREDENTIALS.coursework.map((c) => (
                <div
                  key={c.title}
                  className="border p-6"
                  style={{
                    background: "var(--color-background)",
                    borderColor: "var(--color-border)",
                    borderRadius: "var(--radius-medium)",
                  }}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="technical-label" style={{ color: "var(--color-accent)" }}>
                      Coursework
                    </span>
                    <span className="technical-label" style={{ color: "var(--color-muted)" }}>
                      {c.year}
                    </span>
                  </div>
                  <h4
                    className="mt-3 text-[18px] font-semibold leading-snug"
                    style={{ color: "var(--color-ink)" }}
                  >
                    {c.title}
                  </h4>
                  <p className="type-support mt-1.5" style={{ color: "var(--color-muted)" }}>
                    {c.issuer}
                  </p>
                  {c.verifyUrl && (
                    <a
                      href={c.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-text mt-4"
                    >
                      Verify certificate <ArrowUpRight className="btn-arrow h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              ))}

              {VERIFIED_CREDENTIALS.recognition.map((r) => (
                <div
                  key={r.title}
                  className="border p-6"
                  style={{
                    background: "var(--color-background)",
                    borderColor: "var(--color-border)",
                    borderRadius: "var(--radius-medium)",
                  }}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="technical-label" style={{ color: "var(--color-accent)" }}>
                      Leadership &amp; Recognition
                    </span>
                    <span className="technical-label" style={{ color: "var(--color-muted)" }}>
                      {r.period}
                    </span>
                  </div>
                  <h4
                    className="mt-3 text-[18px] font-semibold leading-snug"
                    style={{ color: "var(--color-ink)" }}
                  >
                    {r.title}
                  </h4>
                  <p className="type-support mt-1" style={{ color: "var(--color-muted)" }}>
                    {r.organization}
                  </p>
                  <p className="type-support mt-2">{r.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <details className="mt-14 border-t pt-8" style={{ borderColor: "var(--color-border)" }}>
            <summary
              className="technical-label cursor-pointer transition-colors hover:text-[var(--color-accent)]"
              style={{ color: "var(--color-ink)" }}
            >
              Project Screenshots &amp; Brand Archive ({VERIFIED_CREDENTIALS.projectArchivePhotos.length} items) +
            </summary>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {VERIFIED_CREDENTIALS.projectArchivePhotos.map((photo) => (
                <figure key={photo.image} className="ds-media" style={{ background: "var(--color-background)" }}>
                  <img
                    src={photo.image}
                    alt={photo.title}
                    className="aspect-[16/10] w-full border-b object-cover"
                    style={{ borderColor: "var(--color-border)" }}
                  />
                  <figcaption className="p-3">
                    <p className="text-[13px] font-medium" style={{ color: "var(--color-ink)" }}>
                      {photo.title}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </details>
        </div>
      </section>

      {/* 06 — CONTACT (SUBTLE #F7F6F3 CLOSING SECTION) */}
      <section
        id="contact"
        className="ds-section scroll-mt-20"
        style={{ background: "var(--color-surface)" }}
      >
        <div className="ds-container grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="technical-label" style={{ color: "var(--color-accent)" }}>
              Contact
            </p>
            <h2 className="type-section mt-2">
              Let&apos;s talk about building something solid.
            </h2>
          </div>
          <div className="lg:col-span-6">
            <div className="border-t" style={{ borderColor: "var(--color-border-strong)" }}>
              <a
                href={`mailto:${SITE_PROFILE.email}`}
                className="flex items-center justify-between border-b py-4 text-[15px] font-medium transition-colors hover:text-[var(--color-accent)]"
                style={{
                  borderColor: "var(--color-border-strong)",
                  color: "var(--color-ink)",
                }}
              >
                <span>{SITE_PROFILE.email}</span>
                <Mail className="h-4 w-4" style={{ color: "var(--color-accent)" }} />
              </a>
              <a
                href={SITE_PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border-b py-4 text-[15px] font-medium transition-colors hover:text-[var(--color-accent)]"
                style={{
                  borderColor: "var(--color-border-strong)",
                  color: "var(--color-ink)",
                }}
              >
                <span>WhatsApp · {SITE_PROFILE.whatsapp}</span>
                <ArrowUpRight className="h-4 w-4" style={{ color: "var(--color-accent)" }} />
              </a>
              <a
                href={SITE_PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border-b py-4 text-[15px] font-medium transition-colors hover:text-[var(--color-accent)]"
                style={{
                  borderColor: "var(--color-border-strong)",
                  color: "var(--color-ink)",
                }}
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-4 w-4" style={{ color: "var(--color-accent)" }} />
              </a>
              <a
                href={SITE_PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border-b py-4 text-[15px] font-medium transition-colors hover:text-[var(--color-accent)]"
                style={{
                  borderColor: "var(--color-border-strong)",
                  color: "var(--color-ink)",
                }}
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-4 w-4" style={{ color: "var(--color-accent)" }} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
