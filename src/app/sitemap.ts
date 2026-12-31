import type { MetadataRoute } from "next";
import { WORK_ITEMS } from "@/lib/portfolioData";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://dibyasarothi.is-a.dev";
  const staticRoutes = ["", "/work", "/about", "/credentials", "/contact"].map(
    (route) => ({
      url: `${base}${route}`,
      lastModified: new Date(),
    })
  );
  const caseStudies = WORK_ITEMS.filter((i) => i.hasCaseStudy).map((i) => ({
    url: `${base}/work/${i.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...caseStudies];
}
