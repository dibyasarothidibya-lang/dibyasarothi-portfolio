import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://dibyasarothi.is-a.dev"),
  title: {
    default: "Dibya Sarothi | Full-Stack AI Systems & Product Engineer",
    template: "%s | Dibya Sarothi",
  },
  description:
    "Personal engineering identity platform of Dibya Sarothi. Full-stack software engineer focused on reliable backend architecture, intelligent applications, deterministic validation, and production-ready digital products.",
  keywords: [
    "Dibya Sarothi",
    "Full-Stack Engineer",
    "AI Systems Engineer",
    "Backend Architecture",
    "Django",
    "PostgreSQL",
    "Next.js",
    "TypeScript",
    "Pydantic",
    "Deterministic Validation",
    "ClientForge",
    "MediGuard AI",
    "Bhara Koto",
    "Ashenfall",
    "Bangladesh",
  ],
  authors: [{ name: "Dibya Sarothi", url: "https://dibyasarothi.is-a.dev" }],
  creator: "Dibya Sarothi",
  publisher: "Dibya Sarothi",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://dibyasarothi.is-a.dev",
    siteName: "Dibya Sarothi — Personal Engineering Identity",
    title: "Dibya Sarothi | Full-Stack AI Systems & Product Engineer",
    description:
      "Engineering systems that solve real problems. Evidence first. AI second.",
    images: [
      {
        url: "/images/dibya.png",
        width: 1200,
        height: 630,
        alt: "Dibya Sarothi - Full-Stack AI Systems & Product Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dibya Sarothi | Full-Stack AI Systems & Product Engineer",
    description:
      "Engineering systems that solve real problems. Evidence first. AI second.",
    images: ["/images/dibya.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Dibya Sarothi",
    jobTitle: "Full-Stack AI Systems & Product Engineer",
    url: "https://dibyasarothi.is-a.dev",
    image: "https://dibyasarothi.is-a.dev/images/dibya.png",
    email: "dibyasarothidibya@gmail.com",
    address: {
      "@type": "PostalAddress",
      addressCountry: "Bangladesh",
    },
    sameAs: [
      "https://github.com/dibyasarothidibya-lang",
      "https://linkedin.com/in/dibyasarothidibya",
    ],
    knowsAbout: [
      "Software Engineering",
      "Backend Architecture",
      "Multi-Tenant Systems",
      "Django",
      "PostgreSQL",
      "Next.js",
      "Machine Learning",
      "Deterministic Validation",
      "Game Engineering",
    ],
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="canonical" href="https://dibyasarothi.is-a.dev" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#fbfbf9] text-[#1c1917]">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
