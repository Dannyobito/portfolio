import Link from "next/link";
import { postTypes } from "@/data/blog";
import type { PostSummary } from "@/types";

function NeighbourLink({ post, direction }: { post: PostSummary; direction: "older" | "newer" }) {
  const isNewer = direction === "newer";

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="panel group flex items-center gap-4 p-5 transition-all duration-500 [--panel-accent:var(--crimson)] hover:-translate-y-1"
    >
      {!isNewer && (
        <span aria-hidden="true" className="font-mono text-faint transition-transform duration-300 group-hover:-translate-x-1">
          ←
        </span>
      )}
      <span className="min-w-0 flex-1">
        <span className="block eyebrow">
          {isNewer ? "newer" : "older"} · {postTypes[post.type].label}
        </span>
        <span className="mt-1 block truncate font-black tracking-tight group-hover:text-crimson">{post.title}</span>
      </span>
      {isNewer && (
        <span aria-hidden="true" className="font-mono text-faint transition-transform duration-300 group-hover:translate-x-1">
          →
        </span>
      )}
    </Link>
  );
}

/** Walk the archive post to post, or go back to the index. */
export function PostNav({ older, newer }: { older: PostSummary | null; newer: PostSummary | null }) {
  return (
    <nav aria-label="More posts" className="mx-auto max-w-3xl px-6 pb-16">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {older ? <NeighbourLink post={older} direction="older" /> : <span />}
        {newer && <NeighbourLink post={newer} direction="newer" />}
      </div>
      <p className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-[0.2em]">
        <Link href="/blog" className="text-faint underline decoration-line underline-offset-4 transition-colors hover:text-crimson">
          all of Shadow Wisdom
        </Link>
        <a href="/blog/rss.xml" className="text-faint underline decoration-line underline-offset-4 transition-colors hover:text-ember">
          rss feed
        </a>
      </p>
    </nav>
  );
}
