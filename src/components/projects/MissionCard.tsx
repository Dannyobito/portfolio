"use client";

import { useState } from "react";
import { RankSeal } from "./RankSeal";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

/**
 * A mission dossier. The front is the stamped cover; DECLASSIFY flips it
 * over to the full field report.
 */
export function MissionCard({ project }: { project: Project }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="h-full perspective-distant">
      <div
        className={cn(
          "relative grid h-full min-h-95 transition-transform duration-700 transform-3d",
          "motion-reduce:transition-none",
          flipped && "transform-[rotateY(180deg)]"
        )}
      >
        {/* front — the cover */}
        <div className="panel backface-hidden col-start-1 row-start-1 flex flex-col p-6">
          <div className="flex items-start justify-between gap-4">
            <RankSeal rank={project.rank} className="group" />
            <span
              className={cn(
                "flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider",
                project.status === "deployed" ? "text-cyan" : "text-faint"
              )}
            >
              <span
                className={cn(
                  "size-1.5 rounded-full",
                  project.status === "deployed" ? "animate-pulse bg-cyan" : "bg-line-strong"
                )}
                aria-hidden="true"
              />
              {project.status}
            </span>
          </div>

          <h3 className="mt-5 text-xl font-black leading-tight tracking-tight">{project.title}</h3>
          <p className="mt-1 font-mono text-xs text-faint">
            {project.client} · {project.period}
          </p>
          <p className="mt-4 flex-1 text-sm leading-relaxed text-faint">{project.briefing}</p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span key={tech} className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[11px] text-faint">
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4">
            <p className="font-mono text-[11px] leading-snug">
              <span className="text-ember">BOUNTY:</span> <span className="text-faint">{project.bounty}</span>
            </p>
            <button
              type="button"
              onClick={() => setFlipped(true)}
              className="shrink-0 rounded-full border border-crimson/50 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-crimson transition-all duration-300 hover:bg-crimson hover:text-[#f6f1e6]"
            >
              declassify
            </button>
          </div>
        </div>

        {/* back — the field report */}
        <div
          className="panel bg-scanlines backface-hidden col-start-1 row-start-1 flex rotate-y-180 flex-col border-crimson/40 p-6"
          aria-hidden={flipped ? undefined : "true"}
        >
          <p className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.25em] text-crimson">
            field report — declassified
            <span className="kanji text-sm" aria-hidden="true">
              機密
            </span>
          </p>
          <h3 className="mt-3 text-lg font-black tracking-tight">{project.title}</h3>
          <p className="mt-0.5 font-mono text-xs text-faint">operative role: {project.role}</p>
          <ul className="mt-4 flex-1 space-y-3">
            {project.report.map((line, i) => (
              <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-faint">
                <span className="mt-0.5 select-none font-mono text-crimson" aria-hidden="true">
                  ▸
                </span>
                {line}
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => setFlipped(false)}
            tabIndex={flipped ? 0 : -1}
            className="mt-4 self-start rounded-full border border-line px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-faint transition-colors duration-300 hover:border-line-strong hover:text-ink"
          >
            ← reseal dossier
          </button>
        </div>
      </div>
    </div>
  );
}
