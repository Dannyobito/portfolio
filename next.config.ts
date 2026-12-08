import type { NextConfig } from "next";
import createMDX from "@next/mdx";
import washi from "./src/content/shiki/washi.json";
import nightOps from "./src/content/shiki/night-ops.json";

const nextConfig: NextConfig = {
  // A stray lockfile in the home folder makes Next guess the wrong workspace
  // root; pin it to this project.
  turbopack: {
    root: __dirname,
  },
  experimental: {
    // Case files expand out of their dossier card ("Baika no Jutsu").
    viewTransition: true,
  },
};

/*
 * Blog posts are MDX modules imported by slug (src/content/blog). Turbopack
 * only accepts remark/rehype plugins as string names with JSON-serializable
 * options — no functions — so everything here stays declarative.
 */
const withMDX = createMDX({
  options: {
    remarkPlugins: ["remark-gfm"],
    rehypePlugins: [
      "rehype-slug",
      ["rehype-autolink-headings", { behavior: "wrap" }],
      [
        "rehype-pretty-code",
        {
          // Code themes built from the site's own tokens (both clear 4.5:1).
          theme: { light: washi, dark: nightOps },
          keepBackground: false,
        },
      ],
    ],
  },
});

export default withMDX(nextConfig);
