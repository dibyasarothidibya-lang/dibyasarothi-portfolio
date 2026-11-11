import type { Metadata } from "next";
import { ArrowUpRight, CheckCircle2, Mail, MapPin, MessageSquare, ShieldCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactFormClient } from "@/components/ContactFormClient";

export const metadata: Metadata = {
  title: "Contact & Professional Inquiries",
  description:
    "Direct engineering communication channel with Dibya Sarothi: software engineering opportunities, university admissions evaluation, and systems architecture consultations.",
  alternates: {
    canonical: "/contact/",
  },
};

export default function ContactPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-16">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Contact", href: "/contact/" },
        ]}
      />

      {/* Header */}
      <section className="space-y-4 pb-8 border-b border-[#e7e5e4]">
        <div className="text-xs font-mono uppercase tracking-widest text-[#0f766e] font-semibold">
          Communication & Opportunities
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1c1917]">
          Initiate Engineering Contact
        </h1>
        <p className="text-base text-[#57534e] max-w-2xl leading-relaxed">
          Open to software engineering roles, international university admissions inquiries, research collaborations, and technical discussions regarding multi-tenant backend architecture and deterministic AI validation.
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Left Information Cards */}
        <div className="md:col-span-5 space-y-6">
          <div className="p-6 bg-[#ffffff] border border-[#e7e5e4] rounded-xl space-y-4 shadow-xs">
            <h2 className="text-base font-bold text-[#1c1917]">
              Direct Contact Details
            </h2>

            <div className="space-y-3 text-xs">
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#0f766e] shrink-0 mt-0.5" />
                <div>
                  <div className="text-[#78716c]">Primary Email</div>
                  <a
                    href="mailto:dibyasarothidibya@gmail.com"
                    className="font-mono font-medium text-[#1c1917] hover:text-[#0f766e] break-all"
                  >
                    dibyasarothidibya@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#0f766e] shrink-0 mt-0.5" />
                <div>
                  <div className="text-[#78716c]">Location</div>
                  <div className="font-medium text-[#1c1917]">Bangladesh (UTC+6)</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <ShieldCheck className="w-4 h-4 text-[#0f766e] shrink-0 mt-0.5" />
                <div>
                  <div className="text-[#78716c]">Availability</div>
                  <div className="font-medium text-[#1c1917]">
                    Full-Stack & Backend Roles • University Admissions
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 bg-[#f0fdfa] border border-[#ccfbf1] rounded-xl space-y-2 text-xs text-[#57534e]">
            <div className="font-bold text-[#0f766e] uppercase tracking-wider">
              Communication Philosophy
            </div>
            <p className="leading-relaxed">
              I value clear, technical communication. Whether you are discussing high-throughput Django backends or international computer science research programs, expect reasoned, honest responses.
            </p>
          </div>
        </div>

        {/* Right Interactive Form */}
        <div className="md:col-span-7">
          <div className="p-6 sm:p-8 bg-[#ffffff] border border-[#e7e5e4] rounded-xl shadow-xs space-y-4">
            <div className="space-y-1">
              <h2 className="text-lg font-bold text-[#1c1917]">
                Send a Message
              </h2>
              <p className="text-xs text-[#78716c]">
                Submissions open a direct mail link pre-formatted with your details.
              </p>
            </div>

            <ContactFormClient />
          </div>
        </div>
      </div>
    </div>
  );
}
