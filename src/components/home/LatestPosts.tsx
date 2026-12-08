import Link from "next/link";
import { Reveal } from "@/components/effects/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PostMeta } from "@/components/blog/PostMeta";
import { getPosts } from "@/lib/blog";

/** The newest Shadow Wisdom posts. Renders nothing until something is published. */
export async function LatestPosts() {
  const posts = (await getPosts()).slice(0, 3);

  if (posts.length === 0) return null;

  return (
    <section className="bg-dots relative border-t border-line py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading chapter="外伝" eyebrow="shadow wisdom" title="Notes from the field." />
          <Link
            href="/blog"
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-faint transition-colors hover:text-crimson"
          >
            all posts
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>

        <Reveal className="mt-10 grid gap-6 md:grid-cols-3" stagger={0.08}>
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="panel group flex h-full flex-col p-6 transition-all duration-500 [--panel-accent:var(--crimson)] hover:-translate-y-1.5"
            >
              <PostMeta post={post} />
              <span className="mt-4 text-xl font-black leading-tight tracking-tight transition-colors group-hover:text-crimson">
                {post.title}
              </span>
              <span className="mt-3 flex-1 text-sm leading-relaxed text-faint">{post.summary}</span>
            </Link>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
