import { Metadata } from "next";

export function generateSitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://dibyasarothi.is-a.dev";
  const currentDate = new Date().toISOString();

  const staticRoutes = [
    "",
    "/profile/",
    "/about/",
    "/education/",
    "/experience/",
    "/projects/",
    "/projects/clientforge/",
    "/projects/mediguard/",
    "/projects/bhara-koto/",
    "/projects/ashenfall/",
    "/research/",
    "/research/evidence-first-ai-architecture/",
    "/research/multi-tenant-data-isolation-django/",
    "/research/deterministic-game-state-machines/",
    "/labs/",
    "/achievements/",
    "/gallery/",
    "/links/",
    "/contact/",
  ];

  return staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: currentDate,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : route.startsWith("/projects/") ? 0.9 : 0.8,
  }));
}

import { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  return generateSitemap();
}
