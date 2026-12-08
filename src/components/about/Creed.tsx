import { creedQuotes } from "@/data/interests";
import { KanjiBackdrop } from "@/components/effects/KanjiBackdrop";
import { Reveal } from "@/components/effects/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Engineering values as kakemono — hanging scrolls, one per oath. */
export function Creed() {
  return (
    <section className="bg-scanlines relative overflow-hidden py-24 sm:py-32">
      <KanjiBackdrop kanji="信条" className="-left-12 top-4" drift={-12} />
      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeading
          chapter="信条"
          eyebrow="the creed"
          title="Values, sworn in canon."
          lead="Four rules of engagement — each one borrowed from a character who lived it."
        />
        <Reveal className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4" stagger={0.1}>
          {creedQuotes.map((q, i) => (
            <figure
              key={q.value}
              className="group flex h-full flex-col border border-line bg-surface transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lg hover:shadow-black/5 dark:hover:shadow-black/30"
            >
              {/* top rod */}
              <div className="flex items-center justify-between border-b border-line bg-bg-deep px-4 py-2.5">
                <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-crimson">
                  {String(i + 1).padStart(2, "0")} · {q.value}
                </span>
                <span
                  aria-hidden="true"
                  className="size-1.5 rotate-45 bg-line-strong transition-colors duration-500 group-hover:bg-crimson"
                />
              </div>

              {/* the scroll body */}
              <blockquote className="relative flex-1 px-5 pb-4 pt-6">
                <span
                  aria-hidden="true"
                  className="kanji absolute left-2 top-1 select-none text-3xl text-line-strong transition-colors duration-500 group-hover:text-crimson/50"
                >
                  「
                </span>
                <p className="pl-4 text-base font-bold leading-snug tracking-tight">{q.line.text}</p>
              </blockquote>

              <figcaption className="border-t border-dashed border-line px-5 py-3 font-mono text-xs text-faint">
                {q.character} · <cite className="not-italic">{q.anime}, {q.line.source}</cite>
              </figcaption>

              {/* bottom rod */}
              <div className="mx-4 mb-3 h-1 rounded-full bg-line transition-colors duration-500 group-hover:bg-crimson/40" aria-hidden="true" />
            </figure>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
