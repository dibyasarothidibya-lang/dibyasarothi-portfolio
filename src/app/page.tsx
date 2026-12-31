import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import {
  SITE_PROFILE,
  CAPABILITY_GROUPS,
  VERIFIED_CREDENTIALS,
  getFeaturedHomeWork,
} from "@/lib/portfolioData";
import { StatusBadge } from "@/components/StatusBadge";

export default function HomePage() {
  const featured = getFeaturedHomeWork();

  return (
    <div>
      {/* 1. HERO — Balanced Two-Column with Prominent Real 4:5 Portrait */}
      <section className="border-b border-[#e5e2dc] bg-[#faf9f6] editorial-grid">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 lg:grid-cols-12 lg:items-center lg:py-22">
          <div className="lg:col-span-7">
            <p className="font-mono-tech text-[12px] tracking-[0.12em] uppercase text-[#706e67]">
              {SITE_PROFILE.name} · {SITE_PROFILE.location}
            </p>
            <h1 className="mt-4 max-w-2xl text-[40px] leading-[1.08] font-semibold tracking-[-0.03em] text-[#111110] sm:text-[52px]">
              {SITE_PROFILE.heroHeadline}
            </h1>
            <p className="mt-5 max-w-xl text-[17px] leading-[1.65] text-[#4a4945]">
              {SITE_PROFILE.heroSummary}
            </p>
            <p className="font-mono-tech mt-4 text-[12px] text-[#706e67]">
              {SITE_PROFILE.roleLine}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/work"
                className="inline-flex items-center gap-2 bg-[#111110] px-5 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-[#e56a17]"
              >
                Explore Engineering Work
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={SITE_PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-[#cfccc4] bg-white px-5 py-2.5 text-[14px] font-medium text-[#111110] transition-colors hover:border-[#111110]"
              >
                GitHub
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <Link
                href="/contact"
                className="px-2 py-2.5 text-[14px] font-medium text-[#5e5c56] underline-offset-4 hover:text-[#111110] hover:underline"
              >
                Contact
              </Link>
            </div>
          </div>

          {/* Real, unretouched 4:5 editorial portrait */}
          <div className="lg:col-span-5 lg:flex lg:justify-end">
            <figure className="w-full max-w-[340px]">
              <div className="overflow-hidden border border-[#cfccc4] bg-white p-1.5">
                <img
                  src={SITE_PROFILE.portrait}
                  alt="Portrait of Dibya Sarothi"
                  className="aspect-[4/5] w-full object-cover object-[50%_20%]"
                />
              </div>
              <figcaption className="font-mono-tech mt-2.5 flex items-center justify-between text-[11px] text-[#706e67]">
                <span>DIBYA SAROTHI</span>
                <span>DHAKA, BD</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 2. SELECTED FLAGSHIP ENGINEERING WORK */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="flex flex-col justify-between gap-4 border-b border-[#e5e2dc] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#e56a17]">
              01 / Selected Flagship Systems
            </p>
            <h2 className="mt-2 text-[28px] font-semibold tracking-[-0.02em] text-[#111110]">
              Featured Engineering Work
            </h2>
          </div>
          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#111110] hover:text-[#e56a17]"
          >
            View all 16 projects &amp; archive
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {featured.map((item) => (
            <article key={item.slug} className="hairline-card flex flex-col">
              {item.artwork && (
                <Link
                  href={`/work/${item.slug}`}
                  className="block overflow-hidden border-b border-[#e5e2dc] bg-[#faf9f6]"
                >
                  <img
                    src={item.artwork}
                    alt={`${item.name} conceptual illustration`}
                    className="aspect-[3/2] w-full object-cover"
                  />
                </Link>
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

                <h3 className="mt-3 text-[22px] font-semibold tracking-[-0.02em] text-[#111110]">
                  <Link href={`/work/${item.slug}`} className="hover:text-[#e56a17]">
                    {item.name}
                  </Link>
                </h3>
                <p className="mt-2 flex-1 text-[14.5px] leading-[1.6] text-[#4a4945]">
                  {item.shortDescription}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {item.technologies.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-tech bg-[#f3f2ee] px-2 py-0.5 text-[11.5px] text-[#4a4945]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-5 border-t border-[#ece9e2] pt-4 text-[13.5px] font-medium">
                  <Link
                    href={`/work/${item.slug}`}
                    className="font-mono-tech inline-flex items-center gap-1.5 text-[12px] font-semibold tracking-[0.04em] text-[#111110] hover:text-[#e56a17]"
                  >
                    READ CASE STUDY
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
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
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. ENGINEERING CAPABILITIES */}
      <section className="border-y border-[#e5e2dc] bg-[#faf9f6]">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="border-b border-[#e5e2dc] pb-6">
            <p className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#e56a17]">
              02 / Capabilities
            </p>
            <h2 className="mt-2 text-[28px] font-semibold tracking-[-0.02em] text-[#111110]">
              Technical Capabilities
            </h2>
            <p className="mt-2 max-w-2xl text-[14.5px] text-[#5e5c56]">
              Technologies grouped by practical use—separating what I have built production or functional systems with from what I am actively exploring.
            </p>
          </div>

          <div className="mt-8 grid gap-px bg-[#e5e2dc] md:grid-cols-2 lg:grid-cols-3">
            {CAPABILITY_GROUPS.map((group) => (
              <div key={group.index} className="bg-white p-6">
                <p className="font-mono-tech text-[11px] text-[#e56a17]">
                  {group.index} / {group.title.toUpperCase()}
                </p>
                <ul className="mt-4 space-y-1.5 text-[14px] text-[#111110]">
                  {group.builtWith.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="mt-5 border-t border-[#ece9e2] pt-3 text-[12.5px] text-[#706e67]">
                  <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#8a8880]">
                    Exploring:{" "}
                  </span>
                  {group.exploring.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. VERIFIED CREDENTIALS & BACKGROUND */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#e56a17]">
              03 / Recognition &amp; Credentials
            </p>
            <h2 className="mt-2 text-[24px] font-semibold tracking-[-0.02em] text-[#111110]">
              Recent Verified Highlights
            </h2>
            <ul className="mt-6 divide-y divide-[#e5e2dc] border-y border-[#e5e2dc]">
              <li className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-baseline">
                <div>
                  <p className="text-[15px] font-medium text-[#111110]">
                    {VERIFIED_CREDENTIALS.cloudcamp2026.title}
                  </p>
                  <p className="text-[13.5px] text-[#5e5c56]">
                    {VERIFIED_CREDENTIALS.cloudcamp2026.event} · $350,000 USD potential university grant interest (follow-up stage)
                  </p>
                </div>
                <span className="font-mono-tech text-[12px] text-[#706e67]">Dec 2026</span>
              </li>
              <li className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-baseline">
                <span className="text-[15px] font-medium text-[#111110]">
                  HSC (Science) · GPA 5.00 / 5.00
                </span>
                <span className="font-mono-tech text-[12px] text-[#706e67]">2025</span>
              </li>
              <li className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-baseline">
                <span className="text-[15px] font-medium text-[#111110]">
                  {VERIFIED_CREDENTIALS.language.title} · {VERIFIED_CREDENTIALS.language.detail}
                </span>
                <span className="font-mono-tech text-[12px] text-[#706e67]">2025</span>
              </li>
              <li className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-baseline">
                <span className="text-[15px] font-medium text-[#111110]">
                  Sergeant, Bangladesh National Cadet Corps
                </span>
                <span className="font-mono-tech text-[12px] text-[#706e67]">2023–2025</span>
              </li>
            </ul>
            <Link
              href="/credentials"
              className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-medium text-[#111110] hover:text-[#e56a17]"
            >
              View certificates &amp; documents
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="lg:col-span-5">
            <p className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#e56a17]">
              04 / Background
            </p>
            <h2 className="mt-2 text-[24px] font-semibold tracking-[-0.02em] text-[#111110]">
              About
            </h2>
            <p className="mt-6 text-[15px] leading-[1.7] text-[#4a4945]">
              I&apos;m a developer based in Dhaka, Bangladesh, focused on backend engineering, multi-tenant web architecture, data pipelines, and Rust/Python systems—alongside computer science fundamentals and data structures.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-6 text-[14px] font-medium">
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-[#111110] hover:text-[#e56a17]"
              >
                Read more
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-[#e56a17] hover:text-[#c9580e]"
              >
                Get in touch
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
