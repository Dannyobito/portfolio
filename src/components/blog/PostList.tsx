"use client";

import Link from "next/link";
import { useState } from "react";
import { PostMeta } from "./PostMeta";
import { postTypes } from "@/data/blog";
import { cn } from "@/lib/utils";
import type { PostSummary, PostType } from "@/types";

type Filter = "all" | PostType;

const filters: Filter[] = ["all", "intel-report", "field-note", "engineering-log"];

/**
 * The archive, filterable by post type. Gets summaries from the server page,
 * so post bodies never reach the client bundle.
 */
export function PostList({ posts }: { posts: PostSummary[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const visible = filter === "all" ? posts : posts.filter((post) => post.type === filter);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            className={cn(
              "rounded-full border px-4 py-2 font-mono text-xs font-bold tracking-widest uppercase transition-all duration-300",
              filter === f
                ? "border-crimson bg-crimson text-on-accent"
                : "border-line text-faint hover:border-line-strong hover:text-ink"
            )}
          >
            {f === "all" ? "all" : postTypes[f].label}
          </button>
        ))}
        <span className="ml-2 hidden font-mono text-xs text-faint sm:inline" aria-live="polite">
          → {filter === "all" ? "everything in the archive" : postTypes[filter].blurb} ({visible.length})
        </span>
      </div>

      {visible.length === 0 ? (
        <p className="mt-10 font-mono text-sm text-faint">Nothing filed here yet. The shadows are still writing.</p>
      ) : (
        <ol className="mt-10 divide-y divide-line border-y border-line">
          {visible.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="group grid gap-2 py-6 transition-colors sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-8"
              >
                <span>
                  <span className="block text-xl font-black tracking-tight transition-colors group-hover:text-crimson sm:text-2xl">
                    {post.title}
                  </span>
                  <span className="mt-2 block max-w-2xl text-pretty leading-relaxed text-faint">{post.summary}</span>
                </span>
                <PostMeta post={post} className="sm:justify-end" />
              </Link>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
