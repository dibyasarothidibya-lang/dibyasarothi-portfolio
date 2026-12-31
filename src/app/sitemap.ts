import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://dibyasarothi.is-a.dev/",
      lastModified: new Date(),
    },
  ];
}
