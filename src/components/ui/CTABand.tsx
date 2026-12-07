import { Magnetic } from "@/components/effects/Magnetic";
import { Reveal } from "@/components/effects/Reveal";
import { Button } from "@/components/ui/Button";

/** Closing call-to-action band, shared by pages that end mid-story. */
export function CTABand({
  title,
  lead,
  ctaLabel = "Send a summon",
  ctaHref = "/contact",
}: {
  title: string;
  lead: string;
  ctaLabel?: string;
  ctaHref?: string;
}) {
  return (
    <section className="bg-seigaiha relative overflow-hidden border-t border-line py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_45%_60%_at_50%_100%,var(--glow-crimson),transparent_70%)]"
      />
      <Reveal className="relative mx-auto flex max-w-3xl flex-col items-center px-6 text-center" stagger={0.12}>
        <p className="kanji text-2xl text-crimson" aria-hidden="true">
          参上
        </p>
        <h2 className="mt-4 text-balance text-3xl font-black tracking-tight sm:text-4xl">{title}</h2>
        <p className="mt-4 max-w-xl text-pretty text-sm leading-relaxed text-faint sm:text-base">{lead}</p>
        <Magnetic className="mt-8">
          <Button href={ctaHref}>{ctaLabel}</Button>
        </Magnetic>
      </Reveal>
    </section>
  );
}
