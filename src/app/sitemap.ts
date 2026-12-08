import type { MetadataRoute } from "next";
import { navItems, site } from "@/data/site";
import { projects } from "@/data/projects";
import { getPosts } from "@/lib/blog";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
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

  const posts: MetadataRoute.Sitemap = (await getPosts()).map((post) => ({
    url: `${site.url}/blog/${post.slug}`,
    lastModified: new Date(`${post.updated ?? post.published}T00:00:00Z`),
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  return [...pages, ...resumePage, ...caseFiles, ...posts];
}
