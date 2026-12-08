/*
 * Pure helpers for blog post metadata: validation at the content boundary,
 * word counts and ordering. No Node or Next imports, so they're unit-tested
 * directly with `node --test`.
 */
import type { PostFrontmatter, PostType } from "@/types";

const POST_TYPES: readonly PostType[] = ["intel-report", "field-note", "engineering-log"];

const WORDS_PER_MINUTE = 230;

type Raw = Record<string, unknown>;

function fail(slug: string, problem: string): never {
  throw new Error(`Blog post "${slug}": ${problem}`);
}

function isRealDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;

  const date = new Date(`${value}T00:00:00Z`);

  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

function requireString(slug: string, raw: Raw, key: string): string {
  const value = raw[key];

  if (typeof value !== "string" || value.trim() === "") {
    fail(slug, `\`${key}\` must be a non-empty string`);
  }

  return value;
}

function optionalString(slug: string, raw: Raw, key: string): string | undefined {
  const value = raw[key];

  if (value === undefined) return undefined;
  if (typeof value !== "string") fail(slug, `\`${key}\` must be a string`);

  return value;
}

function stringList(slug: string, raw: Raw, key: string): string[] {
  const value = raw[key] ?? [];

  if (!Array.isArray(value) || !value.every((item) => typeof item === "string")) {
    fail(slug, `\`${key}\` must be a list of strings`);
  }

  return value;
}

/**
 * Validates a post's exported `post` object once, when content enters the
 * app. Throws (failing the build) with the slug and the offending field.
 */
export function parsePostMeta(slug: string, input: unknown): PostFrontmatter {
  if (typeof input !== "object" || input === null) {
    fail(slug, "missing `export const post = { … }`");
  }

  const raw = input as Raw;

  const type = raw.type;
  if (!POST_TYPES.includes(type as PostType)) {
    fail(slug, `\`type\` must be one of ${POST_TYPES.join(", ")}`);
  }

  if (!isRealDate(raw.published)) fail(slug, "`published` must be a real YYYY-MM-DD date");
  if (raw.updated !== undefined && !isRealDate(raw.updated)) {
    fail(slug, "`updated` must be a real YYYY-MM-DD date");
  }

  const logIds = stringList(slug, raw, "logIds");
  if (!logIds.every((id) => /^E-\d{3}$/.test(id))) {
    fail(slug, "`logIds` entries look like E-046");
  }

  const iroh = raw.iroh;
  if (iroh !== undefined && !(Number.isInteger(iroh) && (iroh as number) >= 0)) {
    fail(slug, "`iroh` must be a list index");
  }

  return {
    title: requireString(slug, raw, "title"),
    summary: requireString(slug, raw, "summary"),
    type: type as PostType,
    published: raw.published,
    updated: raw.updated as string | undefined,
    tags: stringList(slug, raw, "tags"),
    logIds,
    epigraph: optionalString(slug, raw, "epigraph"),
    atomic: raw.atomic === true,
    draft: raw.draft === true,
    iroh: iroh as number | undefined,
  };
}

/**
 * Words a reader actually reads: drops fenced code and MDX's ESM blocks
 * (`import` / `export` statements run until the next blank line).
 */
export function countWords(source: string): number {
  const withoutCode = source.replace(/^(`{3,}|~{3,})[^\n]*\n[\s\S]*?^\1[^\S\n]*$/gm, "");

  const prose = withoutCode
    .split(/\n\s*\n/)
    .filter((block) => !/^\s*(import|export)\s/.test(block))
    .join("\n")
    .replace(/<[^>]+>/g, " ");

  return prose.match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu)?.length ?? 0;
}

export function readingMinutes(words: number): number {
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

/** Newest first; drafts only while writing (dev), never in production. */
export function visiblePosts<T extends { published: string; draft: boolean }>(
  posts: T[],
  { includeDrafts }: { includeDrafts: boolean }
): T[] {
  return posts
    .filter((post) => includeDrafts || !post.draft)
    .sort((a, b) => b.published.localeCompare(a.published));
}

/** "20 Dec 2026" — fixed locale and UTC so server and client always agree. */
export function formatPostDate(isoDay: string): string {
  return new Date(`${isoDay}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
