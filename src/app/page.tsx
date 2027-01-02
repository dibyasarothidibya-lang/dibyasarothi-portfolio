import { ArrowUpRight } from "lucide-react";
import {
  SITE_PROFILE,
  VERIFIED_CREDENTIALS,
} from "@/lib/portfolioData";
import {
  InlineDocumentViewer,
} from "@/components/OnePagePortfolioClient";
import { VerificationMachine } from "@/components/interactions/VerificationMachine";
import { ScraperFreeContact } from "@/components/ScraperFreeContact";
import { GrandAlmirah } from "@/components/revolving-almirah/GrandAlmirah";
import { SurpriseMe } from "@/components/interactions/SurpriseMe";
import { VisitorJourneys } from "@/components/interactions/VisitorJourneys";
import { SECTION_COPY } from "@/data/sectionCopy";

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
      {/* 01 — HERO (PHOTO LEFT + ORGANIZED BIOGRAPHY & RESUME RIGHT) */}
      <section id="about" className="ds-section scroll-mt-20 border-b" style={{ borderColor: "var(--color-border)" }}>
        <div className="ds-container grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-5 lg:flex lg:justify-start">
            <div className="ds-media w-full max-w-[380px]">
              <img
                src={SITE_PROFILE.portrait}
                alt="Dibya Sarothi Simanta"
                className="aspect-[4/5] w-full object-cover object-[50%_20%]"
              />
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <p className="technical-label" style={{ color: "var(--color-accent)" }}>
              {SECTION_COPY.about.eyebrow} · {SITE_PROFILE.name} · {SITE_PROFILE.location}
            </p>
            <h1 className="type-editorial-heading mt-3 !text-[clamp(2.25rem,3.6vw,3.35rem)] !leading-[1.06]">
              {SECTION_COPY.about.heading}
            </h1>
            <p className="type-editorial-intro mt-3">
              {SECTION_COPY.about.intro}
            </p>

            <div className="mt-5 space-y-3 border-t pt-5 type-body" style={{ borderColor: "var(--color-border)" }}>
              <p>
                I&apos;m a software developer in Dhaka focused on backend engineering, full-stack web systems, and computer science fundamentals including data structures and algorithms.
              </p>
              <p>
                Most of my work involves taking messy, real-world problems—medicine verification, multi-tenant operations, web extraction, and voice workflows—and turning them into structured software with clear boundaries and explicit failure handling.
              </p>
            </div>

            {/* Compact Organized Academic Summary Strip */}
            <div className="mt-6 grid gap-2.5 sm:grid-cols-3">
              <div className="border px-3.5 py-2.5" style={{ background: "var(--color-surface)", borderColor: "var(--color-border)", borderRadius: "var(--radius-small)" }}>
                <p className="technical-label !text-[10px]" style={{ color: "var(--color-accent)" }}>HSC Science · 2025</p>
                <p className="mt-0.5 text-[14px] font-semibold" style={{ color: "var(--color-ink)", fontVariantNumeric: "tabular-nums" }}>GPA 5.00 / 5.00</p>
              </div>
              <div className="border px-3.5 py-2.5" style={{ background: "var(--color-surface)", borderColor: "var(--color-border)", borderRadius: "var(--radius-small)" }}>
                <p className="technical-label !text-[10px]" style={{ color: "var(--color-accent)" }}>SSC Science · 2023</p>
                <p className="mt-0.5 text-[14px] font-semibold" style={{ color: "var(--color-ink)", fontVariantNumeric: "tabular-nums" }}>Golden 5.00 / 5.00</p>
              </div>
              <div className="border px-3.5 py-2.5" style={{ background: "var(--color-surface)", borderColor: "var(--color-border)", borderRadius: "var(--radius-small)" }}>
                <p className="technical-label !text-[10px]" style={{ color: "var(--color-accent)" }}>IELTS Academic</p>
                <p className="mt-0.5 text-[14px] font-semibold" style={{ color: "var(--color-ink)", fontVariantNumeric: "tabular-nums" }}>Band 7.0</p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a href="#work" className="btn-primary">
                See the work
              </a>
              <a
                href="/Dibya-Sarothi-Simanta-Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                Resume (PDF) <ArrowUpRight className="h-4 w-4" style={{ color: "var(--color-accent)" }} />
              </a>
              <a href="#principles" className="btn-text ml-1">
                How I think
              </a>
              <a href="#contact" className="btn-text ml-1">
                Contact
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 02 — THE GRAND CURIOSITY CABINET (WIDE GALLERY BREAKOUT — ZERO OVERLAP) */}
      <section id="atlas" className="ds-section scroll-mt-20 pb-0">
        <div id="work" className="mx-auto w-full max-w-[1440px] scroll-mt-20 space-y-6 px-4 md:px-6 lg:px-6">
          <div className="max-w-2xl">
            <p className="technical-label" style={{ color: "var(--color-accent)" }}>
              {SECTION_COPY.atlas.eyebrow}
            </p>
            <h2 className="type-editorial-heading mt-2">{SECTION_COPY.atlas.heading}</h2>
            <p className="type-editorial-intro mt-2">{SECTION_COPY.atlas.intro}</p>
          </div>
          <VisitorJourneys />
          <GrandAlmirah />
          <SurpriseMe />
        </div>
      </section>

      {/* 02B — THE VERIFICATION MACHINE */}
      <section id="mediguard" className="ds-section scroll-mt-20">
        <div className="ds-container">
          <VerificationMachine />
        </div>
      </section>

      {/* 03 — ENGINEERING EXPERTISE & PRINCIPLES (OCCASIONAL #F7F6F3 SURFACE) */}
      <section
        id="principles"
        className="ds-section scroll-mt-20 border-y"
        style={{
          background: "var(--color-surface)",
          borderColor: "var(--color-border)",
        }}
      >
        <div className="ds-container">
          <div className="border-b pb-5" style={{ borderColor: "var(--color-border)" }}>
            <p className="technical-label" style={{ color: "var(--color-accent)" }}>
              {SECTION_COPY.instruments.eyebrow}
            </p>
            <h2 className="type-editorial-heading mt-2">{SECTION_COPY.instruments.heading}</h2>
            <p className="type-editorial-intro mt-2">{SECTION_COPY.instruments.intro}</p>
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

      {/* 04 — RECOGNITION & CREDENTIALS (WHITE CANVAS) */}
      <section
        id="recognition"
        className="ds-section scroll-mt-20 border-b"
        style={{ borderColor: "var(--color-border)" }}
      >
        <div className="ds-container">
          <div className="border-b pb-5" style={{ borderColor: "var(--color-border)" }}>
            <p className="technical-label" style={{ color: "var(--color-accent)" }}>
              {SECTION_COPY.recognition.eyebrow}
            </p>
            <h2 className="type-editorial-heading mt-2">{SECTION_COPY.recognition.heading}</h2>
            <p className="type-editorial-intro mt-2">{SECTION_COPY.recognition.intro}</p>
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
                  GPA 5.00 / 5.00 · Dhaka Board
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
                  Golden GPA 5.00 / 5.00 · Dhaka Board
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
              {SECTION_COPY.contact.eyebrow}
            </p>
            <h2 className="type-editorial-heading mt-2">
              {SECTION_COPY.contact.heading}
            </h2>
            <p className="type-editorial-intro mt-3">
              {SECTION_COPY.contact.intro}
            </p>
          </div>
          <div className="lg:col-span-6">
            <ScraperFreeContact />
          </div>
        </div>
      </section>
    </div>
  );
}
