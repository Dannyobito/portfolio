import { cn } from "@/lib/utils";

const kinds = {
  intel: { label: "intel", kanji: "情報", accent: "text-crimson", panel: "[--panel-accent:var(--crimson)]" },
  warning: { label: "caution", kanji: "注意", accent: "text-ember", panel: "[--panel-accent:var(--ember)]" },
  note: { label: "note", kanji: "記", accent: "text-cyan", panel: "[--panel-accent:var(--cyan)]" },
} as const;

/** An aside in a post: `<Callout type="warning" title="…">…</Callout>`. */
export function Callout({
  type = "note",
  title,
  children,
}: {
  type?: keyof typeof kinds;
  title?: string;
  children: React.ReactNode;
}) {
  const kind = kinds[type];

  return (
    <aside className={cn("panel px-5 py-4", kind.panel)}>
      <p className={cn("flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.2em]", kind.accent)}>
        <span className="kanji text-sm normal-case tracking-normal" aria-hidden="true">
          {kind.kanji}
        </span>
        {title ?? kind.label}
      </p>
      <div className="mt-2 text-[0.98rem] leading-relaxed [&>*+*]:mt-3">{children}</div>
    </aside>
  );
}
