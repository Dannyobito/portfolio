import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { blogCopy, postTypes } from "@/data/blog";
import { site } from "@/data/site";
import { getPost, getPosts } from "@/lib/blog";
import { formatPostDate } from "@/lib/blog-meta";

export const alt = `${blogCopy.name} — a post by ${site.fullName}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export async function generateStaticParams() {
  const posts = await getPosts();

  return posts.map((post) => ({ slug: post.slug }));
}

function loadFont(file: string) {
  return readFile(path.join(process.cwd(), "public", "fonts", "nexa", file));
}

/**
 * The share card for a post, in Night Ops colours. Latin text only: Nexa has
 * no kanji, and the card must render offline at build time.
 */
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [post, black, book] = await Promise.all([getPost(slug), loadFont("NexaBlack.otf"), loadFont("NexaBook.otf")]);

  const title = post?.summary.title ?? blogCopy.name;
  const type = post ? postTypes[post.summary.type].label : "";
  const date = post ? formatPostDate(post.summary.published) : "";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "radial-gradient(ellipse 60% 55% at 85% 0%, rgba(232,84,78,0.16), transparent 70%), #0a0b10",
          color: "#f1ede3",
          fontFamily: "Nexa",
          borderLeft: "10px solid #e8544e",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 26, color: "#97a0b5", letterSpacing: 6 }}>
          <span style={{ color: "#e8544e" }}>SHADOW WISDOM</span>
          <span>·</span>
          <span>{type.toUpperCase()}</span>
        </div>

        <div style={{ display: "flex", fontSize: title.length > 48 ? 68 : 84, fontWeight: 900, lineHeight: 1.05, letterSpacing: -2 }}>
          {title}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", fontSize: 28, color: "#97a0b5" }}>
          <span style={{ fontSize: 40, fontWeight: 900, color: "#f1ede3" }}>{"<Obito/>"}</span>
          <span>{date}</span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Nexa", data: black, weight: 900, style: "normal" },
        { name: "Nexa", data: book, weight: 400, style: "normal" },
      ],
    }
  );
}
