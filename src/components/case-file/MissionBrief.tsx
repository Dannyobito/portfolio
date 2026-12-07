import { Reveal } from "@/components/effects/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { CaseFile } from "@/types";

/** What the product is, who it serves, why it was hard — beside the squad sheet. */
export function MissionBrief({ caseFile }: { caseFile: CaseFile }) {
  const { brief, squad } = caseFile;

  return (
    <section className="bg-seigaiha relative py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <SectionHeading chapter="任務" eyebrow="mission brief" title="The mission." />
          <Reveal className="mt-8 space-y-5" stagger={0.1}>
            {brief.map((paragraph) => (
              <p key={paragraph} className="text-pretty leading-relaxed text-faint sm:text-lg">
                {paragraph}
              </p>
            ))}
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <aside className="panel p-6 [--panel-accent:var(--cyan)]">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-faint">squad &amp; scope</p>
            <dl className="mt-5 space-y-4 text-sm">
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-cyan">operative</dt>
                <dd className="mt-1 font-bold">{squad.role}</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-cyan">squad</dt>
                <dd className="mt-1 text-faint">{squad.team}</dd>
              </div>
              {squad.contribution && (
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-cyan">owned</dt>
                  <dd className="mt-1 text-faint">{squad.contribution}</dd>
                </div>
              )}
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-cyan">timeline</dt>
                <dd className="mt-1 font-mono text-xs text-faint">{squad.dates}</dd>
              </div>
            </dl>
          </aside>
        </Reveal>
      </div>
    </section>
  );
}
