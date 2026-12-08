import { navItems } from "@/data/site";
import { projects } from "@/data/projects";
import { postTypes } from "@/data/blog";
import { getPosts } from "@/lib/blog";
import type { PaletteEntry } from "@/types";

/**
 * Everything the ⌘K palette can jump to. Built on the server and sent with
 * every page, so it carries titles and links only (a few KB), never case
 * file or post text.
 */
export async function buildPaletteIndex(): Promise<PaletteEntry[]> {
  const pages: PaletteEntry[] = [
    ...navItems.map((item) => ({ group: "Pages" as const, label: item.label, hint: item.hint, href: item.href })),
    { group: "Pages", label: "Résumé", hint: "read & download", href: "/resume" },
  ];

  const missions: PaletteEntry[] = projects.map((project) => ({
    group: "Projects",
    label: project.title,
    hint: `${project.rank}-rank`,
    href: project.caseFile ? `/projects/${project.slug}` : "/projects",
  }));

  const posts: PaletteEntry[] = (await getPosts()).map((post) => ({
    group: "Posts",
    label: post.title,
    hint: postTypes[post.type].label,
    href: `/blog/${post.slug}`,
  }));

  return [...pages, ...missions, ...posts];
}
