import { cn } from "@/lib/utils";
import type { ProjectLinks } from "@/types";

/** Outbound repo / live links for a mission or side project. */
export function ProjectLinkList({
  links,
  focusable = true,
  className,
}: {
  links: ProjectLinks;
  focusable?: boolean;
  className?: string;
}) {
  const entries = [
    links.live && { label: "live", href: links.live },
    links.repo && { label: "source", href: links.repo },
  ].filter((entry): entry is { label: string; href: string } => Boolean(entry));

  if (entries.length === 0) return null;

  return (
    <p className={cn("flex flex-wrap gap-3 font-mono text-[11px]", className)}>
      {entries.map((entry) => (
        <a
          key={entry.label}
          href={entry.href}
          target="_blank"
          rel="noreferrer noopener"
          tabIndex={focusable ? 0 : -1}
          className="text-cyan underline decoration-cyan/40 underline-offset-4 transition-colors hover:decoration-cyan"
        >
          {entry.label} ↗
        </a>
      ))}
    </p>
  );
}
