/*
 * Server-side access to Shadow Wisdom posts (src/content/blog/*.mdx). Each
 * post exports `post` metadata, validated here once; client components only
 * ever receive PostSummary values, never post bodies.
 */
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { cache, type ComponentType } from "react";
import { countWords, parsePostMeta, readingMinutes, visiblePosts } from "./blog-meta";
import type { PostSummary } from "@/types";

const POSTS_DIR = path.join(process.cwd(), "src", "content", "blog");

/** Drafts render while writing (`next dev`) and never ship. */
const includeDrafts = process.env.NODE_ENV !== "production";

interface PostModule {
  default: ComponentType;
  post?: unknown;
}

function loadPostModule(slug: string): Promise<PostModule> {
  return import(`@/content/blog/${slug}.mdx`);
}

async function loadSummary(file: string): Promise<PostSummary> {
  const slug = file.replace(/\.mdx$/, "");

  const [module, source] = await Promise.all([
    loadPostModule(slug),
    readFile(path.join(POSTS_DIR, file), "utf8"),
  ]);

  const meta = parsePostMeta(slug, module.post);
  const words = countWords(source);

  return { ...meta, slug, words, readingMinutes: readingMinutes(words) };
}

/** Every visible post, newest first. */
export const getPosts = cache(async (): Promise<PostSummary[]> => {
  const files = (await readdir(POSTS_DIR)).filter((file) => file.endsWith(".mdx"));
  const posts = await Promise.all(files.map(loadSummary));

  return visiblePosts(posts, { includeDrafts });
});

export async function getPost(slug: string) {
  const posts = await getPosts();
  const index = posts.findIndex((post) => post.slug === slug);

  if (index === -1) return null;

  const { default: Content } = await loadPostModule(slug);

  return {
    summary: posts[index],
    Content,
    // posts are newest first: "newer" is the one before, "older" after
    newer: posts[index - 1] ?? null,
    older: posts[index + 1] ?? null,
  };
}

/** The post that writes up any of these engineering-log ids, if one exists. */
export async function postForLogIds(ids: string[]): Promise<PostSummary | null> {
  const posts = await getPosts();

  return posts.find((post) => post.logIds.some((id) => ids.includes(id))) ?? null;
}
