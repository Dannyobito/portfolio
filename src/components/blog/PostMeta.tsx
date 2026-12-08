import { postTypes } from "@/data/blog";
import { formatPostDate } from "@/lib/blog-meta";
import { cn } from "@/lib/utils";
import type { PostSummary } from "@/types";

/** Type · date · reading time — the line under every post title. */
export function PostMeta({ post, className }: { post: PostSummary; className?: string }) {
  const type = postTypes[post.type];

  return (
    <p className={cn("flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-faint", className)}>
      <span className={cn("font-bold uppercase tracking-[0.15em]", type.accent)}>{type.label}</span>
      <span aria-hidden="true">·</span>
      <time dateTime={post.published}>{formatPostDate(post.published)}</time>
      <span aria-hidden="true">·</span>
      <span>{post.readingMinutes} min read</span>
      {post.draft && (
        <span className="rounded border border-ember/60 px-1.5 py-0.5 font-bold uppercase tracking-widest text-ember">
          draft
        </span>
      )}
    </p>
  );
}
