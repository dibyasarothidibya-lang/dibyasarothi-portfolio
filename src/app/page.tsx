import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Cpu,
  Database,
  Layers,
  MapPin,
  Shield,
} from "lucide-react";
import { PROJECTS } from "@/lib/projectsData";
import { PROFILE_DATA } from "@/lib/profileData";
import { RESEARCH_ARTICLES } from "@/lib/researchData";

export default function HomePage() {
  const featuredProjects = PROJECTS.filter((p) => p.featured);

  return (
    <div className="space-y-24 pb-20">
      {/* 1. HERO SECTION */}
      <section className="pt-16 pb-12 border-b border-[#e7e5e4] bg-gradient-to-b from-[#fbfbf9] to-[#f4f4f0]/40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Headline & Intro */}
            <div className="lg:col-span-8 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f0fdfa] border border-[#ccfbf1] text-xs font-semibold text-[#0f766e]">
                <span className="w-2 h-2 rounded-full bg-[#0f766e] animate-pulse"></span>
                <span>Available for Engineering Opportunities & International Research</span>
              </div>

              <div className="space-y-3">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#1c1917] leading-[1.1]">
                  Engineering systems that{" "}
                  <span className="underline decoration-[#0f766e]/40 decoration-wavy underline-offset-8">
                    solve real problems
                  </span>
                  .
                </h1>
                <p className="text-lg sm:text-xl text-[#57534e] font-normal max-w-2xl leading-relaxed">
                  Full-stack software engineer focused on reliable backend architecture, intelligent applications, and production-ready digital products.
                </p>
              </div>

              {/* Bio & Philosophy Banner */}
              <div className="p-4 rounded-lg bg-[#ffffff] border border-[#e7e5e4] shadow-xs flex items-start gap-4">
                <div className="p-2 rounded bg-[#f4f4f0] text-[#0f766e] shrink-0 mt-0.5">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#78716c]">
                    Guiding Architectural Principle
                  </div>
                  <div className="text-base font-semibold text-[#1c1917]">
                    &ldquo;Evidence first. AI second.&rdquo;
                  </div>
                  <p className="text-xs text-[#57534e] mt-1 leading-normal">
                    Probabilistic AI must never bypass deterministic validation boundaries, relational constraints, or financial audit trails.
                  </p>
                </div>
              </div>

              {/* Meta & Location */}
              <div className="flex flex-wrap items-center gap-6 text-xs text-[#78716c] pt-1">
                <div className="flex items-center gap-1.5 font-medium text-[#1c1917]">
                  <MapPin className="w-4 h-4 text-[#0f766e]" />
                  <span>Bangladesh</span>
                </div>
                <div className="flex items-center gap-1.5 font-medium text-[#1c1917]">
                  <CheckCircle2 className="w-4 h-4 text-[#0f766e]" />
                  <span>HSC GPA 5.00/5.00 • IELTS 7.0</span>
                </div>
                <div className="flex items-center gap-1.5 font-medium text-[#1c1917]">
                  <Code2 className="w-4 h-4 text-[#0f766e]" />
                  <span>Python • TypeScript • Django • Next.js • C#</span>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/projects/"
                  className="px-5 py-2.5 rounded-md bg-[#1c1917] text-[#fbfbf9] text-sm font-semibold hover:bg-[#0f766e] transition-colors shadow-xs flex items-center gap-2 group"
                >
                  <span>Explore Engineering Projects</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
                <Link
                  href="/profile/"
                  className="px-5 py-2.5 rounded-md bg-[#ffffff] border border-[#d6d3d1] text-[#1c1917] text-sm font-medium hover:bg-[#f4f4f0] transition-colors"
                >
                  Personal Identity & Profile
                </Link>
                <Link
                  href="/contact/"
                  className="px-4 py-2.5 rounded-md text-sm font-medium text-[#57534e] hover:text-[#1c1917] hover:bg-[#f4f4f0] transition-colors"
                >
                  Get in Touch
                </Link>
              </div>
            </div>

            {/* Right Card / Verified Portrait */}
            <div className="lg:col-span-4">
              <div className="p-4 bg-[#ffffff] rounded-xl border border-[#e7e5e4] shadow-xs space-y-4">
                <div className="relative aspect-4/5 w-full rounded-lg overflow-hidden bg-[#f4f4f0] border border-[#e7e5e4]">
                  <Image
                    src="/images/dibya.png"
                    alt="Dibya Sarothi - Full-Stack AI Systems & Product Engineer"
                    fill
                    sizes="(max-width: 768px) 100vw, 350px"
                    priority
                    className="object-cover object-top"
                  />
                  <div className="absolute bottom-2 left-2 right-2 bg-[#1c1917]/85 backdrop-blur-xs text-[#fbfbf9] px-3 py-1.5 rounded text-xs flex items-center justify-between">
                    <span className="font-medium">Dibya Sarothi</span>
                    <span className="text-[#99f6e4] text-[11px] font-mono">Verified Identity</span>
                  </div>
                </div>

                <div className="space-y-2 pt-1 text-xs">
                  <div className="flex justify-between py-1 border-b border-[#f4f4f0]">
                    <span className="text-[#78716c]">Positioning</span>
                    <span className="font-semibold text-[#1c1917] text-right">AI Systems & Full-Stack</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#f4f4f0]">
                    <span className="text-[#78716c]">Focus</span>
                    <span className="font-semibold text-[#1c1917] text-right">Backend Architecture & SaaS</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-[#78716c]">Repositories</span>
                    <a
                      href="https://github.com/dibyasarothidibya-lang"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#0f766e] flex items-center gap-1 hover:underline"
                    >
                      <span>dibyasarothidibya-lang</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SELECTED WORK (FEATURED PROJECTS) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-[#e7e5e4] gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#0f766e] mb-1">
              Engineered Deployments
            </div>
            <h2 className="text-3xl font-bold text-[#1c1917] tracking-tight">
              Featured Software Systems
            </h2>
          </div>
          <Link
            href="/projects/"
            className="text-sm font-semibold text-[#0f766e] hover:text-[#115e59] flex items-center gap-1 group"
          >
            <span>View All Engineering Projects ({PROJECTS.length})</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featuredProjects.map((project) => (
            <div
              key={project.slug}
              className="group bg-[#ffffff] border border-[#e7e5e4] rounded-xl overflow-hidden hover:border-[#d6d3d1] hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                {/* Visual Header / Thumbnail */}
                <div className="relative h-56 w-full bg-[#f4f4f0] border-b border-[#e7e5e4] overflow-hidden">
                  <Image
                    src={project.thumbnail}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 550px"
                    className="object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 bg-[#1c1917]/85 backdrop-blur-xs text-[#fbfbf9] text-xs font-semibold px-2.5 py-1 rounded">
                    {project.category}
                  </div>
                  <div className="absolute top-3 right-3 bg-[#ffffff]/90 backdrop-blur-xs text-[#1c1917] text-xs font-medium px-2.5 py-1 rounded border border-[#e7e5e4]">
                    {project.status}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-[#1c1917] tracking-tight group-hover:text-[#0f766e] transition-colors">
                      <Link href={`/projects/${project.slug}/`}>
                        {project.title}
                      </Link>
                    </h3>
                    <p className="text-xs font-medium text-[#78716c] mt-0.5">
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="text-sm text-[#57534e] leading-relaxed line-clamp-3">
                    {project.problem}
                  </p>

                  {/* Highlights Bullet */}
                  <div className="space-y-1.5 pt-2">
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#78716c]">
                      Architectural Highlights:
                    </div>
                    {project.architectureHighlights.slice(0, 2).map((hi, i) => (
                      <div key={i} className="text-xs text-[#57534e] flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#0f766e] mt-1.5 shrink-0" />
                        <span>
                          <strong className="text-[#1c1917]">{hi.title}:</strong> {hi.description}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Badges */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.techStack.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 bg-[#f4f4f0] text-[#57534e] rounded text-[11px] font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 5 && (
                      <span className="px-2 py-0.5 text-[#78716c] text-[11px]">
                        +{project.techStack.length - 5} more
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="p-6 pt-0 border-t border-[#f4f4f0] mt-4 flex items-center justify-between text-xs">
                <Link
                  href={`/projects/${project.slug}/`}
                  className="font-semibold text-[#0f766e] hover:text-[#115e59] flex items-center gap-1"
                >
                  <span>Read Full Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#78716c] hover:text-[#1c1917] flex items-center gap-1 font-mono"
                  >
                    <span>Source Code</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. ENGINEERING PHILOSOPHY DEEP DIVE */}
      <section className="bg-[#f4f4f0] border-y border-[#e7e5e4] py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mb-12">
            <div className="text-xs font-bold uppercase tracking-wider text-[#0f766e] mb-1">
              Core Philosophy
            </div>
            <h2 className="text-3xl font-bold text-[#1c1917] tracking-tight">
              &ldquo;Evidence first. AI second.&rdquo;
            </h2>
            <p className="text-base text-[#57534e] mt-3 leading-relaxed">
              We live in an era where probabilistic AI models are frequently entrusted with tasks requiring mathematical precision and absolute data integrity. True production software must invert this paradigm.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 bg-[#ffffff] rounded-lg border border-[#e7e5e4] space-y-3">
              <div className="w-10 h-10 rounded bg-[#f0fdfa] text-[#0f766e] flex items-center justify-center font-bold">
                <Database className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-[#1c1917] text-base">
                Deterministic Truth
              </h3>
              <p className="text-xs text-[#57534e] leading-relaxed">
                Relational databases, ACID transactions, and foreign key cascades govern critical state—never an LLM&apos;s latent weights.
              </p>
            </div>

            <div className="p-6 bg-[#ffffff] rounded-lg border border-[#e7e5e4] space-y-3">
              <div className="w-10 h-10 rounded bg-[#f0fdfa] text-[#0f766e] flex items-center justify-center font-bold">
                <Shield className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-[#1c1917] text-base">
                Zero-Trust Validation
              </h3>
              <p className="text-xs text-[#57534e] leading-relaxed">
                Every AI prompt input and JSON output is sanitized and verified by Pydantic schemas before reaching the client or database.
              </p>
            </div>

            <div className="p-6 bg-[#ffffff] rounded-lg border border-[#e7e5e4] space-y-3">
              <div className="w-10 h-10 rounded bg-[#f0fdfa] text-[#0f766e] flex items-center justify-center font-bold">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-[#1c1917] text-base">
                Tenant Isolation
              </h3>
              <p className="text-xs text-[#57534e] leading-relaxed">
                Security by design. Thread-local context and ORM managers scope all database queries automatically, preventing IDOR leaks.
              </p>
            </div>

            <div className="p-6 bg-[#ffffff] rounded-lg border border-[#e7e5e4] space-y-3">
              <div className="w-10 h-10 rounded bg-[#f0fdfa] text-[#0f766e] flex items-center justify-center font-bold">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-[#1c1917] text-base">
                Explain, Don&apos;t Invent
              </h3>
              <p className="text-xs text-[#57534e] leading-relaxed">
                AI is employed to translate, synthesize, and explain verified ground-truth data—never to fabricate critical answers out of thin air.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. TECHNICAL DISCIPLINES */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-8 pb-4 border-b border-[#e7e5e4]">
          <div className="text-xs font-bold uppercase tracking-wider text-[#0f766e] mb-1">
            Core Competencies
          </div>
          <h2 className="text-3xl font-bold text-[#1c1917] tracking-tight">
            Technical Focus & Disciplines
          </h2>
          <p className="text-sm text-[#57534e] mt-1">
            Honest representation of actual production experience across systems, full-stack, and intelligent tools.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PROFILE_DATA.technicalDisciplines.slice(0, 3).map((disc) => (
            <div
              key={disc.category}
              className="p-6 bg-[#ffffff] rounded-lg border border-[#e7e5e4] space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-base text-[#1c1917]">{disc.category}</h3>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-[#f0fdfa] text-[#0f766e] border border-[#ccfbf1]">
                  {disc.proficiency}
                </span>
              </div>
              <p className="text-xs text-[#57534e] leading-relaxed">
                {disc.description}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-2">
                {disc.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2 py-0.5 bg-[#f4f4f0] text-[#1c1917] rounded text-[11px] font-mono"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. RESEARCH & TECHNICAL WRITING PREVIEW */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-[#e7e5e4] gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#0f766e] mb-1">
              Technical Writing & Exploration
            </div>
            <h2 className="text-3xl font-bold text-[#1c1917] tracking-tight">
              Systems Architecture & Research
            </h2>
          </div>
          <Link
            href="/research/"
            className="text-sm font-semibold text-[#0f766e] hover:text-[#115e59] flex items-center gap-1 group"
          >
            <span>Browse All Articles</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {RESEARCH_ARTICLES.map((article) => (
            <Link
              key={article.slug}
              href={`/research/${article.slug}/`}
              className="p-6 bg-[#ffffff] rounded-lg border border-[#e7e5e4] hover:border-[#d6d3d1] hover:shadow-xs transition-all flex flex-col justify-between group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-[#78716c]">
                  <span className="font-semibold text-[#0f766e] uppercase tracking-wider text-[11px]">
                    {article.topic}
                  </span>
                  <span>{article.readTime}</span>
                </div>
                <h3 className="font-bold text-base text-[#1c1917] group-hover:text-[#0f766e] transition-colors leading-snug">
                  {article.title}
                </h3>
                <p className="text-xs text-[#57534e] leading-relaxed line-clamp-3">
                  {article.abstract}
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-[#f4f4f0] text-xs font-semibold text-[#0f766e] flex items-center gap-1">
                <span>Read Technical Article</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. CALL TO ACTION / PROFILE SUMMARY */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="p-8 sm:p-12 rounded-2xl bg-[#1c1917] text-[#fbfbf9] flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-xl">
            <div className="text-xs font-mono uppercase tracking-widest text-[#99f6e4]">
              Independent Engineering Identity
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Looking for an engineer who ships complete, reliable products?
            </h2>
            <p className="text-sm text-[#d6d3d1] leading-relaxed">
              Explore the complete project case studies, test the interactive engineering labs, or get in touch regarding software opportunities, international university evaluations, or technical collaborations.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Link
              href="/profile/"
              className="px-6 py-3 rounded-md bg-[#0f766e] text-[#fbfbf9] text-sm font-semibold hover:bg-[#115e59] transition-colors text-center"
            >
              Read Full Profile
            </Link>
            <Link
              href="/contact/"
              className="px-6 py-3 rounded-md bg-[#292524] text-[#fbfbf9] text-sm font-medium hover:bg-[#44403c] transition-colors text-center border border-[#44403c]"
            >
              Initiate Contact
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
