import { KanjiBackdrop } from "@/components/effects/KanjiBackdrop";
import { Reveal } from "@/components/effects/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { CaseFileTechnique } from "@/types";

function TechniqueScroll({ technique, index }: { technique: CaseFileTechnique; index: number }) {
  return (
    <article className="panel group relative grid gap-4 p-6 [--panel-accent:var(--crimson)] sm:grid-cols-[4rem_1fr] sm:p-8">
      <p
        aria-hidden="true"
        className="text-outline select-none font-mono text-5xl font-black leading-none transition-colors duration-500"
      >
        {String(index + 1).padStart(2, "0")}
      </p>

      <div>
        <h3 className="text-xl font-black tracking-tight sm:text-2xl">{technique.title}</h3>
        <p className="mt-3 text-pretty leading-relaxed text-faint">{technique.body}</p>

        {technique.points && (
          <ul className="mt-4 space-y-2">
            {technique.points.map((point) => (
              <li key={point} className="flex gap-2.5 text-sm leading-relaxed text-faint">
                <span className="mt-0.5 select-none font-mono text-crimson" aria-hidden="true">
                  ▸
                </span>
                {point}
              </li>
            ))}
          </ul>
        )}

        {technique.snippet && (
          <div className="mt-5 overflow-hidden rounded-md border border-line bg-bg-deep">
            <div className="flex items-center gap-1.5 border-b border-line px-3 py-2" aria-hidden="true">
              <span className="size-2 rounded-full bg-crimson/70" />
              <span className="size-2 rounded-full bg-gold/70" />
              <span className="size-2 rounded-full bg-cyan/70" />
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-ink">
              <code>{technique.snippet}</code>
            </pre>
          </div>
        )}
      </div>
    </article>
  );
}

/** The approach, in full — each step a numbered scroll. */
export function Techniques({ techniques }: { techniques: CaseFileTechnique[] }) {
  return (
    <section className="bg-dots relative overflow-hidden py-20 sm:py-24">
      <KanjiBackdrop kanji="術" className="-left-10 top-10" drift={-12} />
      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeading
          chapter="術"
          eyebrow="techniques used"
          title="How it was done."
          lead="The approach, step by step — the decisions behind the outcome."
        />
        <Reveal className="mt-12 space-y-6" stagger={0.08}>
          {techniques.map((technique, i) => (
            <TechniqueScroll key={technique.title} technique={technique} index={i} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
