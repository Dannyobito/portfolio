import Link from "next/link";
import { RankSeal } from "@/components/projects/RankSeal";
import type { Project } from "@/types";

function NeighbourLink({ project, direction }: { project: Project; direction: "previous" | "next" }) {
  const isNext = direction === "next";

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="panel group flex items-center gap-4 p-5 transition-all duration-500 [--panel-accent:var(--crimson)] hover:-translate-y-1"
    >
      {!isNext && (
        <span aria-hidden="true" className="font-mono text-faint transition-transform duration-300 group-hover:-translate-x-1">
          ←
        </span>
      )}
      <RankSeal rank={project.rank} />
      <span className="min-w-0 flex-1">
        <span className="block font-mono text-[10px] uppercase tracking-[0.25em] text-faint">
          {isNext ? "next file" : "previous file"}
        </span>
        <span className="mt-1 block truncate font-black tracking-tight group-hover:text-crimson">{project.title}</span>
      </span>
      {isNext && (
        <span aria-hidden="true" className="font-mono text-faint transition-transform duration-300 group-hover:translate-x-1">
          →
        </span>
      )}
    </Link>
  );
}

/** Walk the archive file to file, or go back to the board. */
export function CaseFileNav({ previous, next }: { previous?: Project; next?: Project }) {
  return (
    <nav aria-label="Case files" className="mx-auto max-w-6xl px-6 py-16">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {previous ? <NeighbourLink project={previous} direction="previous" /> : <span />}
        {next && <NeighbourLink project={next} direction="next" />}
      </div>
      <p className="mt-8 text-center">
        <Link
          href="/projects"
          className="font-mono text-xs uppercase tracking-[0.25em] text-faint underline decoration-line underline-offset-4 transition-colors hover:text-crimson"
        >
          reseal &amp; return to the mission board
        </Link>
      </p>
    </nav>
  );
}
