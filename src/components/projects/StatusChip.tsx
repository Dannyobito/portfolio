import { cn } from "@/lib/utils";
import type { ProjectStatus } from "@/types";

const labels: Record<ProjectStatus, string> = {
  deployed: "deployed",
  building: "in development",
  classified: "classified",
  archived: "archived",
};

/** Mission status: deployed pulses cyan, in-development pulses ember. */
export function StatusChip({ status, className }: { status: ProjectStatus; className?: string }) {
  const live = status === "deployed";
  const building = status === "building";

  return (
    <span
      className={cn(
        "flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider",
        live ? "text-cyan" : building ? "text-ember" : "text-faint",
        className
      )}
    >
      <span
        className={cn(
          "size-1.5 rounded-full",
          live && "animate-pulse bg-cyan",
          building && "animate-pulse bg-ember",
          !live && !building && "bg-line-strong"
        )}
        aria-hidden="true"
      />
      {labels[status]}
    </span>
  );
}
