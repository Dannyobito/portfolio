import { CountUp } from "@/components/effects/CountUp";
import { Reveal } from "@/components/effects/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { CaseFileResult } from "@/types";

function ResultTile({ result, index }: { result: CaseFileResult; index: number }) {
  return (
    <div className="panel flex h-full flex-col p-5 [--panel-accent:var(--ember)]">
      <p className="text-3xl font-black tabular-nums tracking-tight sm:text-4xl">
        {result.countTo !== undefined ? (
          <CountUp value={result.countTo} prefix={result.prefix} suffix={result.suffix} />
        ) : (
          result.value
        )}
        <sup className="ml-1 font-mono text-[10px] font-bold text-ember">{index + 1}</sup>
      </p>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-faint">{result.label}</p>
    </div>
  );
}

/** Results with their receipts — every number is footnoted to its source. */
export function BountyLedger({ results, outcomes }: { results: CaseFileResult[]; outcomes?: string[] }) {
  return (
    <section className="bg-scanlines relative border-y border-line py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading chapter="懸賞" eyebrow="bounty ledger" title="What it delivered." />

        <Reveal className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" stagger={0.08}>
          {results.map((result, i) => (
            <ResultTile key={result.label} result={result} index={i} />
          ))}
        </Reveal>

        {outcomes && outcomes.length > 0 && (
          <Reveal delay={0.1}>
            <ul className="mt-8 space-y-2">
              {outcomes.map((outcome) => (
                <li key={outcome} className="flex gap-2.5 text-sm leading-relaxed">
                  <span className="mt-0.5 select-none font-mono text-ember" aria-hidden="true">
                    ✦
                  </span>
                  {outcome}
                </li>
              ))}
            </ul>
          </Reveal>
        )}

        <Reveal delay={0.15}>
          <ol className="mt-10 space-y-1 border-t border-dashed border-line-strong pt-5 font-mono text-[11px] leading-relaxed text-faint">
            {results.map((result, i) => (
              <li key={result.label}>
                <span className="text-ember">[{i + 1}]</span> {result.source}
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
