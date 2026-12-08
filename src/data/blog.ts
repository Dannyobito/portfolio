import type { PostType } from "@/types";

/**
 * The violet "atomic" treatment (The Eminence in Shadow's signature glow) is
 * the one exception to the site's no-purple rule, so it's switchable:
 * - "flagged": only posts with `atomic: true` get it (the trial run)
 * - "all":     every post gets it
 * - "off":     nobody does
 */
export const ATOMIC_MODE: "off" | "flagged" | "all" = "flagged";

export function isAtomic(post: { atomic: boolean }): boolean {
  if (ATOMIC_MODE === "all") return true;
  if (ATOMIC_MODE === "off") return false;

  return post.atomic;
}

export const postTypes: Record<PostType, { label: string; blurb: string; accent: string }> = {
  "intel-report": {
    label: "Intel report",
    blurb: "Deep dives, often with live demos.",
    accent: "text-crimson",
  },
  "field-note": {
    label: "Field note",
    blurb: "Short things learned on the job.",
    accent: "text-cyan",
  },
  "engineering-log": {
    label: "Engineering log",
    blurb: "Measured before-and-after write-ups.",
    accent: "text-ember",
  },
};

export const blogCopy = {
  name: "Shadow Wisdom",
  kanji: "影の叡智",
  description:
    "Engineering notes from the work behind the case files: deep dives, short field notes, and measured logs, by Oluwatobi 'Obito' Abayomi.",
};
