"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Search, SlidersHorizontal } from "lucide-react";
import { Project } from "@/lib/projectsData";

const CATEGORIES = [
  "All",
  "SaaS",
  "AI Applications",
  "Full-Stack Applications",
  "Game Development",
  "Backend Systems",
  "Developer Tools",
];

export function ProjectDirectoryClient({ projects }: { projects: Project[] }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" || project.category === selectedCategory;
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        project.title.toLowerCase().includes(q) ||
        project.subtitle.toLowerCase().includes(q) ||
        project.summary.toLowerCase().includes(q) ||
        project.techStack.some((t) => t.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [projects, selectedCategory, searchQuery]);

  return (
    <div className="space-y-8">
      {/* Controls: Search and Categories */}
      <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#78716c] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search systems, frameworks, keywords..."
            className="w-full pl-9 pr-4 py-2 text-sm bg-[#ffffff] border border-[#d6d3d1] rounded-md text-[#1c1917] placeholder-[#a8a29e] focus:outline-none focus:ring-2 focus:ring-[#0f766e] focus:border-transparent transition-all"
          />
        </div>

        {/* Categories Bar */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? "bg-[#1c1917] text-[#fbfbf9]"
                  : "bg-[#f4f4f0] text-[#57534e] hover:bg-[#e7e5e4] hover:text-[#1c1917]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <div className="text-xs text-[#78716c] flex items-center justify-between">
        <span>
          Showing {filteredProjects.length} of {projects.length} systems
        </span>
        {selectedCategory !== "All" && (
          <button
            onClick={() => setSelectedCategory("All")}
            className="text-[#0f766e] hover:underline"
          >
            Reset filter
          </button>
        )}
      </div>

      {/* Grid of Projects */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredProjects.map((project) => (
          <div
            key={project.slug}
            className="group bg-[#ffffff] border border-[#e7e5e4] rounded-xl overflow-hidden hover:border-[#d6d3d1] hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              {/* Thumbnail */}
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

              {/* Information */}
              <div className="p-6 space-y-4">
                <div>
                  <h2 className="text-xl font-bold text-[#1c1917] tracking-tight group-hover:text-[#0f766e] transition-colors">
                    <Link href={`/projects/${project.slug}/`}>
                      {project.title}
                    </Link>
                  </h2>
                  <p className="text-xs font-medium text-[#78716c] mt-0.5">
                    {project.subtitle}
                  </p>
                </div>

                <p className="text-sm text-[#57534e] leading-relaxed line-clamp-3">
                  {project.summary}
                </p>

                {/* Architecture Highlights */}
                <div className="space-y-1.5 pt-1">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#78716c]">
                    Architecture Pillars:
                  </div>
                  {project.architectureHighlights.slice(0, 2).map((hi, i) => (
                    <div key={i} className="text-xs text-[#57534e] flex items-start gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0f766e] mt-1.5 shrink-0" />
                      <span>
                        <strong className="text-[#1c1917]">{hi.title}:</strong> {hi.description}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 bg-[#f4f4f0] text-[#57534e] rounded text-[11px] font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="p-6 pt-0 border-t border-[#f4f4f0] mt-4 flex items-center justify-between text-xs">
              <Link
                href={`/projects/${project.slug}/`}
                className="font-semibold text-[#0f766e] hover:text-[#115e59] flex items-center gap-1"
              >
                <span>Read Full Engineering Case Study</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#78716c] hover:text-[#1c1917] flex items-center gap-1 font-mono"
                >
                  <span>Repository</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="p-12 text-center bg-[#ffffff] border border-[#e7e5e4] rounded-xl space-y-3">
          <p className="text-sm font-semibold text-[#1c1917]">No systems matched your search criteria.</p>
          <p className="text-xs text-[#78716c]">Try adjusting your search terms or clearing the category filter.</p>
          <button
            onClick={() => {
              setSelectedCategory("All");
              setSearchQuery("");
            }}
            className="px-4 py-2 bg-[#f4f4f0] hover:bg-[#e7e5e4] text-[#1c1917] rounded text-xs font-semibold"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
}
