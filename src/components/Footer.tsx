import Link from "next/link";
import { ArrowUpRight, Mail, ShieldCheck } from "lucide-react";

export function Footer() {
  const currentYear = 2026;

  return (
    <footer className="border-t border-[#e7e5e4] bg-[#f4f4f0] text-[#57534e] text-sm mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Identity & Core Positioning */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2 text-[#1c1917] font-semibold text-base">
              <span className="w-6 h-6 rounded bg-[#1c1917] text-[#fbfbf9] text-xs flex items-center justify-center font-bold">
                DS
              </span>
              Dibya Sarothi
            </div>
            <p className="text-xs text-[#78716c] uppercase tracking-wider font-semibold">
              Full-Stack AI Systems & Product Engineer • Bangladesh
            </p>
            <p className="text-sm text-[#57534e] max-w-md leading-relaxed">
              Engineering reliable multi-tenant backend architectures, deterministic validation safeguards for AI workflows, and resilient digital products.
            </p>
            <div className="pt-2 flex items-center gap-2 text-xs text-[#0f766e] font-medium">
              <ShieldCheck className="w-4 h-4" />
              <span>Independent Digital Identity • Evidence First. AI Second.</span>
            </div>
          </div>

          {/* Directory Navigation */}
          <div>
            <h4 className="font-semibold text-[#1c1917] text-xs uppercase tracking-wider mb-3">
              Platform Directory
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/profile/" className="hover:text-[#1c1917] transition-colors">
                  Personal Profile
                </Link>
              </li>
              <li>
                <Link href="/projects/" className="hover:text-[#1c1917] transition-colors">
                  Engineering Projects
                </Link>
              </li>
              <li>
                <Link href="/research/" className="hover:text-[#1c1917] transition-colors">
                  Research & Architecture
                </Link>
              </li>
              <li>
                <Link href="/labs/" className="hover:text-[#1c1917] transition-colors">
                  Interactive Labs
                </Link>
              </li>
              <li>
                <Link href="/experience/" className="hover:text-[#1c1917] transition-colors">
                  Experience & Timeline
                </Link>
              </li>
              <li>
                <Link href="/education/" className="hover:text-[#1c1917] transition-colors">
                  Education & Qualifications
                </Link>
              </li>
            </ul>
          </div>

          {/* External & Verified Destinations */}
          <div>
            <h4 className="font-semibold text-[#1c1917] text-xs uppercase tracking-wider mb-3">
              Verified Links
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://github.com/dibyasarothidibya-lang"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#1c1917] transition-colors"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                  <span>GitHub Repositories</span>
                  <ArrowUpRight className="w-3 h-3 text-[#a8a29e]" />
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com/in/dibyasarothidibya"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#1c1917] transition-colors"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.64 1.64 0 1 0 0-3.28 1.64 1.64 0 0 0 0 3.28m1.4 9.74v-8.37H5.06v8.37h2.8z" />
                  </svg>
                  <span>LinkedIn Profile</span>
                  <ArrowUpRight className="w-3 h-3 text-[#a8a29e]" />
                </a>
              </li>
              <li>
                <a
                  href="mailto:dibyasarothidibya@gmail.com"
                  className="inline-flex items-center gap-1.5 hover:text-[#1c1917] transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>Direct Email</span>
                </a>
              </li>
              <li>
                <Link href="/links/" className="hover:text-[#1c1917] transition-colors block text-xs pt-1">
                  View Full Verification Index →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Metadata & Copyright */}
        <div className="pt-8 border-t border-[#e7e5e4] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#78716c]">
          <p>
            © {currentYear} Dibya Sarothi. All rights reserved. Built with Next.js, TypeScript, and clean semantic architecture.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/contact/" className="hover:text-[#1c1917]">
              Contact
            </Link>
            <span>•</span>
            <Link href="/links/" className="hover:text-[#1c1917]">
              Verified Identity
            </Link>
            <span>•</span>
            <a href="/sitemap.xml" className="hover:text-[#1c1917]">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
