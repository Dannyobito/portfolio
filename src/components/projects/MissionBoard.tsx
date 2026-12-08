"use client";

import { useState } from "react";
import { MissionCard } from "./MissionCard";
import { Reveal } from "@/components/effects/Reveal";
import { cn } from "@/lib/utils";
import type { MissionRank, MissionSummary } from "@/types";

type Filter = "ALL" | MissionRank;
const filters: Filter[] = ["ALL", "S", "A", "B"];

const filterHints: Record<Filter, string> = {
  ALL: "every mission on record",
  S: "money, access & national-scale stakes",
  A: "squad-level operations",
  B: "field training missions",
};

/**
 * The mission board: filter by rank, flip a dossier to declassify it.
 * Takes card summaries from the server page so case-file text stays out of
 * the client bundle.
 */
export function MissionBoard({ missions }: { missions: MissionSummary[] }) {
  const [filter, setFilter] = useState<Filter>("ALL");
  const visible = filter === "ALL" ? missions : missions.filter((p) => p.rank === filter);

  return (
    <section className="bg-scanlines relative py-20 sm:py-28" aria-labelledby="mission-board-heading">
      <div className="mx-auto max-w-6xl px-6">
        <h2 id="mission-board-heading" className="sr-only">
          Mission board
        </h2>
        <Reveal className="flex flex-wrap items-center gap-2">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={filter === f ? "true" : "false"}
              className={cn(
                "rounded-full border px-4 py-2 font-mono text-xs font-bold tracking-widest transition-all duration-300",
                filter === f
                  ? "border-crimson bg-crimson text-[#f6f1e6] dark:text-bg-deep"
                  : "border-line text-faint hover:border-line-strong hover:text-ink"
              )}
            >
              {f === "ALL" ? "ALL" : `${f}-RANK`}
            </button>
          ))}
          <span className="ml-2 hidden font-mono text-xs text-faint sm:inline" aria-live="polite">
            → {filterHints[filter]} ({visible.length})
          </span>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 0.08} className="h-full">
              <MissionCard project={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
