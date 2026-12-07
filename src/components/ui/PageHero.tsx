import { KanjiBackdrop } from "@/components/effects/KanjiBackdrop";
import { ParallaxDrift } from "@/components/effects/ParallaxDrift";
import { ScrambleText } from "@/components/effects/ScrambleText";
import { Reveal } from "@/components/effects/Reveal";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  /** Giant background chapter seal. */
  kanji: string;
  chapter: string;
  eyebrow: string;
  title: string;
  lead: string;
  /** Section motif class for the backdrop texture. */
  motif?: string;
}

/** Opening spread for the inner pages — chapter seal, decrypting title, lead. */
export function PageHero({ kanji, chapter, eyebrow, title, lead, motif = "bg-grid" }: PageHeroProps) {
  return (
    <section className={cn("relative overflow-hidden pb-16 pt-36 sm:pb-24 sm:pt-44", motif)}>
      <ParallaxDrift depth={18} className="pointer-events-none absolute inset-0">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_50%_45%_at_50%_0%,var(--glow-cyan),transparent_70%)]"
        />
      </ParallaxDrift>
      <ParallaxDrift depth={8} className="pointer-events-none absolute inset-0">
        <KanjiBackdrop kanji={kanji} className="-right-10 -top-6" drift={-10} />
      </ParallaxDrift>
      <Reveal className="relative mx-auto max-w-6xl px-6" stagger={0.14}>
        <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-faint">
          <span className="kanji text-base normal-case tracking-normal text-crimson">{chapter}</span>
          <span className="h-px w-10 bg-line-strong" aria-hidden="true" />
          {eyebrow}
        </p>
        <ScrambleText
          as="h1"
          text={title}
          speed={34}
          className="mt-5 block max-w-4xl text-balance text-4xl font-black leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl"
        />
        <p className="mt-6 max-w-2xl text-pretty leading-relaxed text-faint sm:text-lg">{lead}</p>
      </Reveal>
    </section>
  );
}
