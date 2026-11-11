import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PROJECTS } from "@/lib/projectsData";
import { ProjectDirectoryClient } from "@/components/ProjectDirectoryClient";

export const metadata: Metadata = {
  title: "Engineering Project Directory",
  description:
    "Comprehensive directory of production-ready software systems, SaaS architectures, AI applications, and game development projects by Dibya Sarothi.",
  alternates: {
    canonical: "/projects/",
  },
};

export default function ProjectsPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-12">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Projects", href: "/projects/" },
        ]}
      />

      {/* Header */}
      <div className="space-y-3 pb-8 border-b border-[#e7e5e4]">
        <div className="text-xs font-mono uppercase tracking-widest text-[#0f766e] font-semibold">
          Software Systems Directory
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1c1917]">
          Engineering Projects & Implementations
        </h1>
        <p className="text-base text-[#57534e] max-w-2xl leading-relaxed">
          Production systems, architectures, and applications engineered independently. Each system is documented with architectural breakdowns, database models, technical challenges, and live or source repository links.
        </p>
      </div>

      {/* Interactive Filterable Client Component */}
      <ProjectDirectoryClient projects={PROJECTS} />
    </div>
  );
}
