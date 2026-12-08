"use client";

import Link from "next/link";
import { useRef, useState, ViewTransition } from "react";
import { flushSync } from "react-dom";
import { RankSeal } from "./RankSeal";
import { StatusChip } from "./StatusChip";
import { ProjectLinkList } from "./ProjectLinkList";
import { cn } from "@/lib/utils";
import type { MissionSummary } from "@/types";

/**
 * A mission dossier. The front is the stamped cover; DECLASSIFY flips it
 * over to the field report; Baika expands it into the full case file.
 * The hidden face is inert, and focus follows the flip so keyboard users
 * land on the face they just revealed.
 */
export function MissionCard({ project }: { project: MissionSummary }) {
  const [flipped, setFlipped] = useState(false);
  const declassifyRef = useRef<HTMLButtonElement>(null);
  const reportHeadingRef = useRef<HTMLHeadingElement>(null);
  const fileHref = project.hasCaseFile ? `/projects/${project.slug}` : undefined;

  const flip = (toBack: boolean) => {
    // Commit the inert swap first, or focus can't move onto the new face.
    flushSync(() => setFlipped(toBack));

    if (toBack) reportHeadingRef.current?.focus();
    else declassifyRef.current?.focus();
  };

  return (
    <ViewTransition name={`dossier-${project.slug}`} share="baika">
      <div className="h-full perspective-distant">
        <div
          className={cn(
            "relative grid h-full min-h-95 transition-transform duration-700 transform-3d",
            "motion-reduce:transition-none",
            flipped && "transform-[rotateY(180deg)]"
          )}
        >
          {/* front — the cover */}
          <div inert={flipped} className="panel backface-hidden col-start-1 row-start-1 flex flex-col p-6">
            <div className="flex items-start justify-between gap-4">
              <RankSeal rank={project.rank} className="group" />
              <StatusChip status={project.status} />
            </div>

            <h3 className="mt-5 text-xl font-black leading-tight tracking-tight">{project.title}</h3>
            <p className="mt-1 font-mono text-xs text-faint">
              {project.client} · {project.period}
            </p>
            <p className="mt-4 flex-1 text-sm leading-relaxed text-faint">{project.briefing}</p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span key={tech} className="rounded-full border border-line px-2.5 py-0.5 font-mono text-xs text-faint">
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4">
              <p className="font-mono text-xs leading-snug">
                <span className="text-ember">BOUNTY:</span> <span className="text-faint">{project.bounty}</span>
              </p>
              <button
                ref={declassifyRef}
                type="button"
                onClick={() => flip(true)}
                className="shrink-0 rounded-full border border-crimson/50 px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-widest text-crimson transition-all duration-300 hover:bg-crimson hover:text-on-accent"
              >
                declassify
              </button>
            </div>
            {fileHref && (
              <Link
                href={fileHref}
                className="group/file mt-3 inline-flex items-center gap-1.5 self-end font-mono text-xs uppercase tracking-widest text-faint transition-colors hover:text-crimson"
              >
                full case file
                <span aria-hidden="true" className="transition-transform duration-300 group-hover/file:-translate-y-0.5 group-hover/file:translate-x-0.5">
                  ↗
                </span>
              </Link>
            )}
          </div>

          {/* back — the field report */}
          <div
            inert={!flipped}
            className="panel bg-scanlines backface-hidden col-start-1 row-start-1 flex rotate-y-180 flex-col border-crimson/40 p-6"
          >
            <p className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.25em] text-crimson">
              field report — declassified
              <span className="kanji text-sm" aria-hidden="true">
                機密
              </span>
            </p>
            <h3 ref={reportHeadingRef} tabIndex={-1} className="mt-3 text-lg font-black tracking-tight focus:outline-none">
              {project.title}
            </h3>
            <p className="mt-0.5 font-mono text-xs text-faint">operative role: {project.role}</p>
            <ul className="mt-4 flex-1 space-y-3">
              {project.report.map((line) => (
                <li key={line} className="flex gap-2.5 text-sm leading-relaxed text-faint">
                  <span className="mt-0.5 select-none font-mono text-crimson" aria-hidden="true">
                    ▸
                  </span>
                  {line}
                </li>
              ))}
            </ul>
            {project.links && <ProjectLinkList links={project.links} className="mt-4" />}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => flip(false)}
                className="rounded-full border border-line px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-widest text-faint transition-colors duration-300 hover:border-line-strong hover:text-ink"
              >
                ← reseal dossier
              </button>
              {fileHref && (
                <Link
                  href={fileHref}
                  className="group/baika inline-flex items-center gap-2 rounded-full bg-crimson px-3.5 py-1.5 font-mono text-xs font-bold uppercase tracking-widest text-on-accent transition-transform duration-300 hover:scale-105"
                >
                  <span className="kanji text-xs normal-case tracking-normal" aria-hidden="true">
                    倍化
                  </span>
                  full case file
                  <span aria-hidden="true" className="transition-transform duration-300 group-hover/baika:translate-x-0.5">
                    →
                  </span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </ViewTransition>
  );
}
