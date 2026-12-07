import Link from "next/link";
import { ViewTransition } from "react";
import { featuredProjects } from "@/data/projects";
import { KanjiBackdrop } from "@/components/effects/KanjiBackdrop";
import { Reveal } from "@/components/effects/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RankSeal } from "@/components/projects/RankSeal";

/** The top of the S-rank board; each card expands into its case file. */
export function FeaturedMissions() {
  return (
    <section className="bg-dots relative overflow-hidden py-24 sm:py-32">
      <KanjiBackdrop kanji="精鋭" className="-right-6 top-8" drift={-10} />
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            chapter="精鋭"
            eyebrow="s-rank missions"
            title="The elite assignments."
            lead="Access control, money movement, and the line between code and model output — where being wrong is expensive. The rest of the board is waiting in the archive."
          />
          <Reveal delay={0.2}>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 font-mono text-sm text-faint transition-colors hover:text-crimson"
            >
              full mission board
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {featuredProjects.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.12}>
              <ViewTransition name={`dossier-${p.slug}`} share="baika">
                <Link
                  href={p.caseFile ? `/projects/${p.slug}` : "/projects"}
                  className="panel group block overflow-hidden p-8 transition-all duration-500 [--panel-accent:var(--crimson)] hover:-translate-y-2 hover:shadow-2xl hover:shadow-crimson/10"
                >
                  <div className="flex items-start justify-between gap-4">
                    <RankSeal rank={p.rank} />
                    <p className="font-mono text-xs text-faint">{p.period}</p>
                  </div>
                  <h3 className="mt-6 text-2xl font-black tracking-tight transition-colors duration-300 group-hover:text-crimson">
                    {p.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-faint">{p.client}</p>
                  <p className="mt-4 text-sm leading-relaxed text-faint">{p.briefing}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {p.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-faint transition-colors duration-300 group-hover:border-line-strong"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <p className="mt-6 border-t border-line pt-4 font-mono text-xs">
                    <span className="text-ember">BOUNTY:</span>{" "}
                    <span className="text-faint">{p.bounty}</span>
                  </p>
                </Link>
              </ViewTransition>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
