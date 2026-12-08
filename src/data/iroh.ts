/**
 * Uncle Iroh's tea-break sign-offs — only lines he actually says, each with
 * its episode (Avatar: The Last Airbender, Book Two). Used at the end of
 * Shadow Wisdom posts and on the 404.
 */
export const irohLines = [
  {
    line: "Sometimes life is like this dark tunnel. You can't always see the light at the end of the tunnel, but if you just keep moving, you will come to a better place.",
    episode: "The Crossroads of Destiny",
  },
  {
    line: "It is important to draw wisdom from many different places. If you take it from only one place, it becomes rigid and stale.",
    episode: "Bitter Work",
  },
  {
    line: "Pride is not the opposite of shame, but its source. True humility is the only antidote to shame.",
    episode: "Bitter Work",
  },
] as const;

/** The tunnel line belongs on the 404: you're lost, keep moving. */
export const lostIroh = irohLines[0];

/** A stable pick per post (static pages must render the same line every build). */
export function irohFor(slug: string, pinned?: number) {
  if (pinned !== undefined && irohLines[pinned]) return irohLines[pinned];

  const hash = [...slug].reduce((sum, ch) => (sum * 31 + ch.charCodeAt(0)) >>> 0, 7);

  return irohLines[hash % irohLines.length];
}
