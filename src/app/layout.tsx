import type { Metadata } from "next";
import { Inter, Inter_Tight, IBM_Plex_Mono, EB_Garamond } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-inter-tight",
  display: "swap",
});

export const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-eb-garamond",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Dibya Sarothi Simanta — Software Developer & Backend Systems Engineer",
    template: "%s — Dibya Sarothi Simanta",
  },
  description:
    "Single-page engineering portfolio of Dibya Sarothi Simanta (Dhaka, Bangladesh). Backend systems, full-stack web applications, data pipelines, and applied AI.",
  metadataBase: new URL("https://dibyasarothi.is-a.dev"),
  icons: {
    icon: [
      { url: "/dibya-icon-32.png?v=2", sizes: "32x32", type: "image/png" },
      { url: "/dibya-icon.png?v=2", sizes: "256x256", type: "image/png" },
    ],
    shortcut: "/dibya-icon-32.png?v=2",
    apple: "/apple-touch-icon.png?v=2",
  },
  openGraph: {
    title: "Dibya Sarothi Simanta — Software Developer",
    description:
      "Backend engineering, full-stack systems, and practical AI applications.",
    url: "https://dibyasarothi.is-a.dev",
    siteName: "Dibya Sarothi Simanta",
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
    <html
      lang="en"
      className={`${inter.variable} ${interTight.variable} ${ibmPlexMono.variable} ${ebGaramond.variable}`}
    >
      <body className="min-h-screen flex flex-col">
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
