import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { InteractiveLabsClient } from "@/components/InteractiveLabsClient";
import { LAB_EXPERIMENTS } from "@/lib/labsData";

export const metadata: Metadata = {
  title: "Interactive Engineering Labs & Prototypes",
  description:
    "Interactive engineering playground: test deterministic AI schema validation, simulate multi-tenant QuerySet isolation, run transit fare matrix algorithms, and visualize boss combat state machines.",
  alternates: {
    canonical: "/labs/",
  },
};

export default function LabsPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-12">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Labs", href: "/labs/" },
        ]}
      />

      {/* Header */}
      <section className="space-y-4 pb-8 border-b border-[#e7e5e4]">
        <div className="text-xs font-mono uppercase tracking-widest text-[#0f766e] font-semibold">
          Engineering Playground & Verification Lab
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1c1917]">
          Interactive Systems Demonstrations
        </h1>
        <p className="text-base text-[#57534e] max-w-2xl leading-relaxed">
          Functioning, client-side engineering simulators proving the architectural concepts behind my production systems: deterministic AI schema validation, thread-safe multi-tenant SQL scoping, transit graph math, and combat state machines.
        </p>
      </section>

      {/* Interactive Labs Component */}
      <InteractiveLabsClient experiments={LAB_EXPERIMENTS} />
    </div>
  );
}
