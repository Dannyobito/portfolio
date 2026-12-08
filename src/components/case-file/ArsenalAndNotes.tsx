import { Reveal } from "@/components/effects/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** The stack, grouped by layer, beside the field notes — decisions and what's next. */
export function ArsenalAndNotes({
  arsenal,
  fieldNotes,
}: {
  arsenal: Record<string, string[]>;
  fieldNotes: string[];
}) {
  return (
    <section className="bg-court relative py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-14 px-6 lg:grid-cols-2">
        <div>
          <SectionHeading chapter="武器" eyebrow="arsenal" title="Tools of the mission." />
          <Reveal className="mt-10 space-y-6" stagger={0.08}>
            {Object.entries(arsenal).map(([layer, tools]) => (
              <div key={layer}>
                <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-cyan">{layer}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-line px-3 py-1 font-mono text-xs text-faint transition-colors duration-300 hover:border-line-strong hover:text-ink"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </Reveal>
        </div>

        <div>
          <SectionHeading chapter="記録" eyebrow="field notes" title="Decisions & what's next." />
          <Reveal className="mt-10 space-y-4" stagger={0.1}>
            {fieldNotes.map((note) => (
              <blockquote key={note} className="panel p-5 text-sm leading-relaxed [--panel-accent:var(--gold)]">
                <span className="kanji text-gold" aria-hidden="true">
                  「
                </span>
                {note}
                <span className="kanji text-gold" aria-hidden="true">
                  」
                </span>
              </blockquote>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
