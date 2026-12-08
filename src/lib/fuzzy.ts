/*
 * A tiny fuzzy matcher for the command palette. A query matches when its
 * letters appear in order; a prefix beats a word start beats a loose match.
 */

const PREFIX = 3;
const WORD_START = 2;
const SUBSEQUENCE = 1;

function isSubsequence(query: string, text: string): boolean {
  let i = 0;

  for (const ch of text) {
    if (ch === query[i]) i += 1;
    if (i === query.length) return true;
  }

  return i === query.length;
}

function score(query: string, text: string): number {
  if (text.startsWith(query)) return PREFIX;
  if (text.split(/[\s\-/·]+/).some((word) => word.startsWith(query))) return WORD_START;
  if (isSubsequence(query, text)) return SUBSEQUENCE;

  return 0;
}

/** Matching items, best first; ties keep their original order. An empty query keeps everything. */
export function rankMatches<T>(query: string, items: T[], toText: (item: T) => string): T[] {
  const q = query.trim().toLowerCase();

  if (q === "") return items;

  return items
    .map((item, index) => ({ item, index, score: score(q, toText(item).toLowerCase()) }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .map((entry) => entry.item);
}
