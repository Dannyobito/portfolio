import type { MetadataRoute } from "next";
import { navItems, site } from "@/data/site";
import { projects } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = navItems.map((item) => ({
    url: `${site.url}${item.href === "/" ? "" : item.href}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: item.href === "/" ? 1 : 0.8,
  }));

  const caseFiles: MetadataRoute.Sitemap = projects
    .filter((p) => p.caseFile)
    .map((p) => ({
      url: `${site.url}/projects/${p.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: p.rank === "S" ? 0.7 : 0.6,
    }));

  const resumePage: MetadataRoute.Sitemap = [
    {
      url: `${site.url}/resume`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  return [...pages, ...resumePage, ...caseFiles];
}
