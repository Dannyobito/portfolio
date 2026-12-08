/**
 * A frame for a live, interactive demo inside a post. The demo itself is a
 * client component the post imports; this just labels and frames it.
 */
export function Demo({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <figure className="panel bg-grid overflow-hidden [--panel-accent:var(--cyan)]">
      <figcaption className="flex items-center gap-2 border-b border-line bg-bg-deep px-4 py-2 font-mono text-xs text-faint">
        <span className="size-1.5 animate-pulse rounded-full bg-cyan motion-reduce:animate-none" aria-hidden="true" />
        live demo · {title}
      </figcaption>
      <div className="p-5 sm:p-6">{children}</div>
    </figure>
  );
}
