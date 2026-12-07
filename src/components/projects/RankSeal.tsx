import { cn } from "@/lib/utils";
import type { MissionRank } from "@/types";

const rankStyles: Record<MissionRank, string> = {
  S: "border-crimson text-crimson",
  A: "border-ember text-ember",
  B: "border-cyan text-cyan",
};

/** A hanko-style stamp for the mission's rank. */
export function RankSeal({ rank, className }: { rank: MissionRank; className?: string }) {
  return (
    <span
      className={cn(
        "grid size-11 -rotate-6 place-items-center rounded-md border-2 font-mono text-lg font-black",
        "transition-transform duration-300 group-hover:rotate-3",
        rankStyles[rank],
        className
      )}
      title={`${rank}-rank mission`}
    >
      {rank}
      <span className="sr-only">-rank mission</span>
    </span>
  );
}
