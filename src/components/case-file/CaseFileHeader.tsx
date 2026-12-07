import Link from "next/link";
import { ViewTransition } from "react";
import { KanjiBackdrop } from "@/components/effects/KanjiBackdrop";
import { ParallaxDrift } from "@/components/effects/ParallaxDrift";
import { ScrambleText } from "@/components/effects/ScrambleText";
import { RankSeal } from "@/components/projects/RankSeal";
import { StatusChip } from "@/components/projects/StatusChip";
import { ProjectLinkList } from "@/components/projects/ProjectLinkList";
import type { Project } from "@/types";

/**
 * The opening spread of a case file. The panel shares its view-transition
 * name with the dossier card, so the card visibly expands into it.
 */
export function CaseFileHeader({ project }: { project: Project }) {
  return (
    <section className="bg-grid relative overflow-hidden pb-14 pt-32 sm:pb-20 sm:pt-40">
      <ParallaxDrift depth={18} className="pointer-events-none absolute inset-0">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_50%_45%_at_50%_0%,var(--glow-crimson),transparent_70%)]"
        />
      </ParallaxDrift>
      <ParallaxDrift depth={8} className="pointer-events-none absolute inset-0">
        <KanjiBackdrop kanji="倍化" className="-right-10 -top-6" drift={-10} />
      </ParallaxDrift>

      <div className="relative mx-auto max-w-6xl px-6">
        <Link
          href="/projects"
          className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-faint transition-colors hover:text-crimson"
        >
          <span aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-x-1">
            ←
          </span>
          mission board
        </Link>

        <ViewTransition name={`dossier-${project.slug}`} share="baika">
          <article className="panel group relative mt-6 overflow-hidden p-6 [--panel-accent:var(--crimson)] sm:p-10">
            {/* the stamp — this file is open now */}
            <p
              aria-hidden="true"
              className="absolute right-5 top-5 hidden -rotate-6 border-2 border-crimson/60 px-3 py-1 font-mono text-[10px] font-black uppercase tracking-[0.3em] text-crimson sm:block"
            >
              full file — declassified
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <RankSeal rank={project.rank} />
              <StatusChip status={project.status} />
              <span className="kanji text-sm text-crimson" aria-hidden="true">
                倍化の術
              </span>
            </div>

            <ScrambleText
              as="h1"
              text={project.title}
              speed={30}
              className="mt-6 block max-w-4xl text-balance text-4xl font-black leading-[1.02] tracking-tight sm:text-6xl"
            />
            <p className="mt-3 font-mono text-xs text-faint sm:text-sm">
              {project.client} · {project.period} · {project.role}
            </p>
            <p className="mt-6 max-w-3xl text-pretty leading-relaxed text-faint sm:text-lg">{project.briefing}</p>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
              <p className="font-mono text-xs sm:text-sm">
                <span className="text-ember">BOUNTY:</span> <span className="font-bold">{project.bounty}</span>
              </p>
              {project.links && <ProjectLinkList links={project.links} />}
            </div>
          </article>
        </ViewTransition>
      </div>
    </section>
  );
}
