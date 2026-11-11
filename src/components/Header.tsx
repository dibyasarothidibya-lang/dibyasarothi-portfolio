"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/profile/", label: "Profile" },
  { href: "/projects/", label: "Projects" },
  { href: "/experience/", label: "Experience" },
  { href: "/education/", label: "Education" },
  { href: "/research/", label: "Research" },
  { href: "/labs/", label: "Labs" },
  { href: "/achievements/", label: "Achievements" },
  { href: "/gallery/", label: "Gallery" },
  { href: "/contact/", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#fbfbf9]/90 backdrop-blur-md border-b border-[#e7e5e4] transition-all">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Identity Branding */}
        <Link 
          href="/" 
          className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 rounded-sm"
        >
          <div className="w-8 h-8 rounded bg-[#1c1917] text-[#fbfbf9] flex items-center justify-center font-bold text-sm tracking-tight group-hover:bg-[#0f766e] transition-colors">
            DS
          </div>
          <div>
            <span className="font-semibold text-base text-[#1c1917] tracking-tight block leading-tight">
              Dibya Sarothi
            </span>
            <span className="text-xs text-[#78716c] block leading-tight">
              AI Systems & Software Engineer
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1 text-sm font-medium">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-1.5 rounded-md transition-colors ${
                  isActive
                    ? "bg-[#e7e5e4] text-[#1c1917] font-semibold"
                    : "text-[#57534e] hover:text-[#1c1917] hover:bg-[#f4f4f0]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Action & External Links */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/links/"
            className="text-xs text-[#57534e] hover:text-[#1c1917] flex items-center gap-1 font-medium px-2 py-1 rounded hover:bg-[#f4f4f0] transition-colors"
          >
            Verified Profiles
            <ArrowUpRight className="w-3 h-3" />
          </Link>
          <Link
            href="/contact/"
            className="text-xs font-semibold px-3 py-1.5 rounded bg-[#1c1917] text-[#fbfbf9] hover:bg-[#0f766e] transition-colors"
          >
            Get in Touch
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-[#57534e] hover:text-[#1c1917] hover:bg-[#f4f4f0] rounded-md focus:outline-none"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-[#e7e5e4] bg-[#fbfbf9] px-4 pt-3 pb-6 space-y-1">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[#e7e5e4] text-[#1c1917] font-semibold"
                    : "text-[#57534e] hover:text-[#1c1917] hover:bg-[#f4f4f0]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="pt-3 border-t border-[#e7e5e4] flex items-center justify-between">
            <Link
              href="/links/"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-[#57534e] hover:text-[#1c1917]"
            >
              External Profiles →
            </Link>
            <Link
              href="/contact/"
              onClick={() => setMobileMenuOpen(false)}
              className="text-xs font-semibold px-3 py-1.5 rounded bg-[#1c1917] text-[#fbfbf9]"
            >
              Contact
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
