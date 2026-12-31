import type { Metadata } from "next";
import { Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Dibya Sarothi — Software Developer & Backend Systems Engineer",
    template: "%s — Dibya Sarothi",
  },
  description:
    "Engineering portfolio of Dibya Sarothi (Dhaka, Bangladesh). Backend systems, full-stack web applications, data pipelines, and applied AI.",
  metadataBase: new URL("https://dibyasarothi.is-a.dev"),
  openGraph: {
    title: "Dibya Sarothi — Software Developer",
    description:
      "Backend engineering, full-stack systems, and practical AI applications.",
    url: "https://dibyasarothi.is-a.dev",
    siteName: "Dibya Sarothi",
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${ibmPlexMono.variable}`}>
      <body className="min-h-screen flex flex-col bg-white text-[#111110]">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
