import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { PostList } from "@/components/blog/PostList";
import { CTABand } from "@/components/ui/CTABand";
import { blogCopy } from "@/data/blog";
import { getPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: `Blog — ${blogCopy.name}`,
  description: blogCopy.description,
  alternates: { canonical: "/blog" },
};

export default async function BlogIndexPage() {
  const posts = await getPosts();

  return (
    <div id="content">
      <PageHero
        kanji="叡智"
        chapter="外伝"
        eyebrow="gaiden — shadow wisdom"
        title="Shadow Wisdom."
        lead="Engineering notes from the work behind the case files: deep dives, short field notes, and measured logs. Written in plain language — the drama stays in the margins."
        motif="bg-dots"
      />

      <section className="bg-scanlines relative py-16 sm:py-24" aria-label="Posts">
        <div className="mx-auto max-w-6xl px-6">
          <PostList posts={posts} />
        </div>
      </section>

      <CTABand
        title="Read something you'd like built?"
        lead="The ideas here come from real missions. If one of them matches what you're working on, send word."
      />
    </div>
  );
}
