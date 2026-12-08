import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { KanjiBackdrop } from "@/components/effects/KanjiBackdrop";
import { AtomicEndMark } from "@/components/blog/AtomicEndMark";
import { IrohTeaBreak } from "@/components/blog/IrohTeaBreak";
import { PostMeta } from "@/components/blog/PostMeta";
import { PostNav } from "@/components/blog/PostNav";
import { LogPose } from "@/components/effects/LogPose";
import { blogCopy, isAtomic } from "@/data/blog";
import { site } from "@/data/site";
import { getPost, getPosts } from "@/lib/blog";
import { cn } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

/** Only published posts (plus drafts in dev) get a page; anything else is the 404 genjutsu. */
export const dynamicParams = false;

export async function generateStaticParams() {
  const posts = await getPosts();

  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) return {};

  const { summary } = post;

  return {
    title: `${summary.title} — ${blogCopy.name}`,
    description: summary.summary,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      type: "article",
      title: summary.title,
      description: summary.summary,
      siteName: site.name,
      publishedTime: summary.published,
      modifiedTime: summary.updated ?? summary.published,
      authors: [site.fullName],
      tags: summary.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: summary.title,
      description: summary.summary,
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) notFound();

  const { summary, Content, older, newer } = post;
  const atomic = isAtomic(summary);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: summary.title,
    description: summary.summary,
    datePublished: summary.published,
    dateModified: summary.updated ?? summary.published,
    url: `${site.url}/blog/${slug}`,
    keywords: summary.tags.join(", "),
    wordCount: summary.words,
    author: { "@type": "Person", name: site.fullName, alternateName: site.name, url: site.url },
    isPartOf: { "@type": "Blog", name: blogCopy.name, url: `${site.url}/blog` },
  };

  return (
    <div id="content" className={cn(atomic && "atomic")}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="bg-dots relative overflow-hidden pb-12 pt-36 sm:pt-44">
        <KanjiBackdrop kanji="叡智" className="-right-10 -top-6" drift={-10} />
        {atomic && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_45%_at_50%_0%,var(--glow-atomic),transparent_70%)]"
          />
        )}
        <div className="relative mx-auto max-w-3xl px-6">
          <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-faint">
            <span className="kanji text-base normal-case tracking-normal text-crimson">外伝</span>
            <span className="h-px w-10 bg-line-strong" aria-hidden="true" />
            {blogCopy.name}
          </p>
          <h1 className="mt-5 text-balance text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl">
            {summary.title}
          </h1>
          <PostMeta post={summary} className="mt-5" />
          {summary.epigraph && (
            <figure className="mt-8 border-l-2 border-[color:var(--post-accent,var(--crimson))] pl-4">
              <blockquote className="post-epigraph text-lg italic text-faint">{summary.epigraph}</blockquote>
              <figcaption className="mt-1 font-mono text-xs text-faint">— Shadow</figcaption>
            </figure>
          )}
        </div>
      </header>

      <article id="post-body" className="post-body mx-auto max-w-3xl px-6 pb-12">
        <Content />
      </article>
      <LogPose targetId="post-body" words={summary.words} />

      <div className="mx-auto max-w-3xl space-y-12 px-6 pb-16">
        {atomic && <AtomicEndMark />}
        <IrohTeaBreak slug={slug} pinned={summary.iroh} />
      </div>

      <PostNav older={older} newer={newer} />
    </div>
  );
}
