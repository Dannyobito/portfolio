import { irohFor } from "@/data/iroh";

/** Uncle Iroh signs off every post — a real line, credited to its episode. */
export function IrohTeaBreak({ slug, pinned }: { slug: string; pinned?: number }) {
  const { line, episode } = irohFor(slug, pinned);

  return (
    <figure className="panel bg-seigaiha px-6 py-5 [--panel-accent:var(--gold)]">
      <p className="eyebrow flex items-center gap-2">
        <span aria-hidden="true">🍵</span> tea break
      </p>
      <blockquote className="mt-3 text-pretty text-lg font-bold leading-snug">“{line}”</blockquote>
      <figcaption className="mt-3 font-mono text-xs text-faint">
        — Iroh, <cite className="not-italic">Avatar: The Last Airbender, “{episode}”</cite>
      </figcaption>
    </figure>
  );
}
