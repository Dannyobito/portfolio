import { sideProjects } from "@/data/side-projects";
import { Reveal } from "@/components/effects/Reveal";
import { ProjectLinkList } from "./ProjectLinkList";

/**
 * The training grounds — side quests and early work, kept off the ranked
 * board and folded away until someone asks to see them.
 */
export function TrainingGrounds() {
  return (
    <section className="bg-court relative border-t border-line py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <details className="group/shelf">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 [&::-webkit-details-marker]:hidden">
            <div>
              <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-faint">
                <span className="kanji text-base normal-case tracking-normal text-gold">修行</span>
                <span className="h-px w-8 bg-line-strong" aria-hidden="true" />
                side quests &amp; early work
              </p>
              <h2 className="mt-3 text-2xl font-black tracking-tight sm:text-3xl">
                Training grounds{" "}
                <span className="font-mono text-base font-bold text-faint">({sideProjects.length})</span>
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-faint">
                Where the jutsu were practised before the missions — personal builds, experiments and the
                early arcs.
              </p>
            </div>
            <span
              aria-hidden="true"
              className="grid size-11 shrink-0 place-items-center rounded-full border border-line-strong font-mono text-lg transition-transform duration-500 group-open/shelf:rotate-45"
            >
              +
            </span>
          </summary>

          <Reveal className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" stagger={0.05}>
            {sideProjects.map((p) => (
              <article key={p.slug} className="panel flex h-full flex-col p-5 [--panel-accent:var(--gold)]">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-base font-black tracking-tight">{p.title}</h3>
                  <span className="font-mono text-[11px] text-faint">{p.year}</span>
                </div>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-faint">{p.blurb}</p>
                <p className="mt-3 font-mono text-[11px] text-faint">{p.stack.join(" ⁄ ")}</p>
                {p.links && <ProjectLinkList links={p.links} className="mt-3" />}
              </article>
            ))}
          </Reveal>
        </details>
      </div>
    </section>
  );
}
