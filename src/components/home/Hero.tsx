"use client";

import { useState } from "react";
import { ObitoLogo } from "@/components/logo/ObitoLogo";
import { KanjiBackdrop } from "@/components/effects/KanjiBackdrop";
import { Magnetic } from "@/components/effects/Magnetic";
import { ParallaxDrift } from "@/components/effects/ParallaxDrift";
import { Button } from "@/components/ui/Button";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

/**
 * Chapter one: The Awakening. The logo performs its full sequence, then the
 * introduction fades in beneath it.
 */
export function Hero() {
  const [landed, setLanded] = useState(false);

  const entrance = (extra: string) =>
    cn(
      "transition-all duration-700 ease-out",
      landed ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
      extra
    );

  return (
    <section className="bg-grid relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-6">
      {/* soft chakra glows — the only gradients allowed in the village.
          Glow and kanji drift against the pointer at different depths. */}
      <ParallaxDrift depth={22} className="pointer-events-none absolute inset-0">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_50%_38%,var(--glow-cyan),transparent_70%),radial-gradient(ellipse_40%_30%_at_78%_75%,var(--glow-crimson),transparent_70%)]"
        />
      </ParallaxDrift>
      <ParallaxDrift depth={10} className="pointer-events-none absolute inset-0">
        <KanjiBackdrop kanji="覚醒" className="-right-8 top-16" drift={-12} />
      </ParallaxDrift>

      <div className="relative flex w-full max-w-full flex-col items-center pt-20">
        <p
          className={cn(
            "mb-8 font-mono text-xs tracking-[0.3em] text-faint uppercase",
            "transition-opacity duration-1000",
            landed ? "opacity-100" : "opacity-0"
          )}
        >
          chapter 01 — the awakening
        </p>

        <ObitoLogo onLanded={() => setLanded(true)} />

        <p className={entrance("mt-10 max-w-full text-center font-mono text-xs text-faint delay-100 sm:text-sm")}>
          <span className="text-cyan">const</span> engineer ={" "}
          <span className="text-crimson">&quot;{site.fullName}&quot;</span>;
        </p>

        <h1 className={entrance("mt-4 max-w-2xl text-center text-2xl font-black leading-tight tracking-tight sm:text-3xl delay-200")}>
          {site.role} building the parts of a product where being wrong is expensive — with{" "}
          <span className="text-crimson">precision</span>,{" "}
          <span className="text-cyan">speed</span> &amp; a little{" "}
          <span className="text-ember">drama</span>.
        </h1>

        <p className={entrance("mt-4 max-w-xl text-center text-sm leading-relaxed text-faint sm:text-base delay-300")}>
          {site.tagline}
        </p>

        <div className={entrance("mt-8 flex flex-wrap items-center justify-center gap-4 delay-500")}>
          <Magnetic>
            <Button href="/projects">
              View missions
              <span aria-hidden="true" className="transition-transform duration-300 group-hover/btn:translate-x-1">→</span>
            </Button>
          </Magnetic>
          <Magnetic>
            <Button href="/contact" variant="outline">
              Send a summon
            </Button>
          </Magnetic>
        </div>
      </div>

      {/* scroll cue */}
      <div
        className={cn(
          "absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-faint transition-opacity duration-1000 delay-700",
          landed ? "opacity-100" : "opacity-0"
        )}
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">scroll to begin</span>
        <span className="h-8 w-px overflow-hidden bg-line" aria-hidden="true">
          <span className="block h-3 w-px animate-[scroll-cue_1.6s_ease-in-out_infinite] bg-crimson motion-reduce:animate-none" />
        </span>
      </div>
    </section>
  );
}
