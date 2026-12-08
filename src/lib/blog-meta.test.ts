import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { countWords, parsePostMeta, readingMinutes, visiblePosts } from "./blog-meta.ts";

const validMeta = {
  title: "50 buyers, 10 seats",
  summary: "Overselling made impossible at the database.",
  type: "engineering-log",
  published: "2026-12-20",
  tags: ["postgres"],
};

describe("parsePostMeta", () => {
  it("accepts a valid post and fills in the optional defaults", () => {
    const meta = parsePostMeta("seats", validMeta);

    assert.equal(meta.title, "50 buyers, 10 seats");
    assert.equal(meta.type, "engineering-log");
    assert.deepEqual(meta.logIds, []);
    assert.equal(meta.atomic, false);
    assert.equal(meta.draft, false);
  });

  it("rejects an unknown post type, naming the slug", () => {
    assert.throws(
      () => parsePostMeta("seats", { ...validMeta, type: "rant" }),
      /seats.*type/
    );
  });

  it("rejects a date that isn't a real YYYY-MM-DD day", () => {
    assert.throws(() => parsePostMeta("seats", { ...validMeta, published: "2026-13-40" }), /published/);
    assert.throws(() => parsePostMeta("seats", { ...validMeta, published: "Dec 20" }), /published/);
  });

  it("rejects a missing post export", () => {
    assert.throws(() => parsePostMeta("seats", undefined), /seats/);
  });

  it("rejects malformed engineering-log ids", () => {
    assert.throws(() => parsePostMeta("seats", { ...validMeta, logIds: ["46"] }), /logIds/);
  });
});

describe("countWords", () => {
  it("counts prose but not code fences or the ESM metadata block", () => {
    const source = [
      "export const post = {",
      '  title: "ignored words here",',
      "};",
      "",
      "import Demo from './demo';",
      "",
      "Seats cannot be oversold.",
      "",
      "```sql",
      "UPDATE ticket_types SET held = held + 1;",
      "```",
      "",
      "Two more words.",
    ].join("\n");

    assert.equal(countWords(source), 7);
  });
});

describe("readingMinutes", () => {
  it("rounds to whole minutes and never says zero", () => {
    assert.equal(readingMinutes(0), 1);
    assert.equal(readingMinutes(460), 2);
  });
});

describe("visiblePosts", () => {
  const posts = [
    { slug: "old", published: "2026-01-01", draft: false },
    { slug: "draft", published: "2026-06-01", draft: true },
    { slug: "new", published: "2026-03-01", draft: false },
  ];

  it("hides drafts in production and sorts newest first", () => {
    assert.deepEqual(
      visiblePosts(posts, { includeDrafts: false }).map((p) => p.slug),
      ["new", "old"]
    );
  });

  it("shows drafts while writing", () => {
    assert.deepEqual(
      visiblePosts(posts, { includeDrafts: true }).map((p) => p.slug),
      ["draft", "new", "old"]
    );
  });
});
