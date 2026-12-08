import { CountUp } from "@/components/effects/CountUp";
import { Reveal } from "@/components/effects/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import Link from "next/link";
import type { CaseFileResult, PostSummary } from "@/types";

function ResultTile({ result }: { result: CaseFileResult }) {
  return (
    <div className="panel flex h-full flex-col p-5 [--panel-accent:var(--ember)]">
      <p className="text-3xl font-black tabular-nums tracking-tight sm:text-4xl">
        {result.countTo !== undefined ? (
          <CountUp value={result.countTo} prefix={result.prefix} suffix={result.suffix} />
        ) : (
          result.value
        )}
      </p>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-faint">{result.label}</p>
    </div>
  );
}

/**
 * The results a mission delivered, with any qualitative outcomes underneath,
 * and — when Shadow Wisdom has written up one of these results — a link to
 * that engineering log.
 */
export function BountyLedger({
  results,
  outcomes,
  log,
}: {
  results: CaseFileResult[];
  outcomes?: string[];
  log?: PostSummary | null;
}) {
  return (
    <section className="bg-scanlines relative border-y border-line py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading chapter="懸賞" eyebrow="bounty ledger" title="What it delivered." />

        <Reveal className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" stagger={0.08}>
          {results.map((result) => (
            <ResultTile key={result.label} result={result} />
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

        {log && (
          <Reveal delay={0.15}>
            <Link
              href={`/blog/${log.slug}`}
              className="group mt-10 inline-flex items-baseline gap-2 font-mono text-xs text-faint transition-colors hover:text-ink"
            >
              <span className="font-bold uppercase tracking-[0.2em] text-ember">engineering log</span>
              <span className="underline decoration-line underline-offset-4 group-hover:decoration-ember">{log.title}</span>
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </Reveal>
        )}
      </div>
    </section>
  );
}
