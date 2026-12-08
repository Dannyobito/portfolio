import type { Metadata } from "next";
import { blogCopy } from "@/data/blog";

/** Makes the feed discoverable from every blog page. */
export const metadata: Metadata = {
  alternates: {
    types: {
      "application/rss+xml": [{ url: "/blog/rss.xml", title: blogCopy.name }],
    },
  },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children;
}
