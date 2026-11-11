import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { GALLERY_DATA } from "@/lib/achievementsData";

export const metadata: Metadata = {
  title: "Engineering Gallery & Visual Documentation",
  description:
    "Visual documentation and architectural artifacts: multi-tenant platform interfaces, responsive healthcare verification dashboards, metro fare algorithms, and Metroidvania combat screenshots.",
  alternates: {
    canonical: "/gallery/",
  },
};

export default function GalleryPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-16">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Gallery", href: "/gallery/" },
        ]}
      />

      {/* Header */}
      <section className="space-y-4 pb-8 border-b border-[#e7e5e4]">
        <div className="text-xs font-mono uppercase tracking-widest text-[#0f766e] font-semibold">
          Visual Artifacts & Milestones
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1c1917]">
          Engineering Gallery & Artifacts
        </h1>
        <p className="text-base text-[#57534e] max-w-2xl leading-relaxed">
          Visual evidence from production applications, architecture blueprints, transit algorithms, and real-time game combat systems engineered by Dibya Sarothi.
        </p>
      </section>

      {/* Gallery Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {GALLERY_DATA.map((item) => (
          <div
            key={item.id}
            className="group bg-[#ffffff] border border-[#e7e5e4] rounded-xl overflow-hidden hover:border-[#d6d3d1] hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              <div className="relative aspect-16/10 w-full bg-[#f4f4f0] border-b border-[#e7e5e4] overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
                <div className="absolute top-2.5 left-2.5 bg-[#1c1917]/85 backdrop-blur-xs text-[#fbfbf9] text-[11px] font-semibold px-2 py-0.5 rounded">
                  {item.category}
                </div>
              </div>

              <div className="p-5 space-y-2">
                <div className="flex items-center justify-between text-[11px] text-[#78716c] font-mono">
                  <span>{item.date}</span>
                </div>
                <h2 className="font-bold text-base text-[#1c1917] tracking-tight group-hover:text-[#0f766e] transition-colors leading-snug">
                  {item.title}
                </h2>
                <p className="text-xs text-[#57534e] leading-relaxed">
                  {item.caption}
                </p>
              </div>
            </div>

            <div className="p-5 pt-0 border-t border-[#f4f4f0] mt-3">
              <div className="flex flex-wrap gap-1 pt-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 bg-[#f4f4f0] text-[#57534e] rounded text-[10px] font-mono"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
