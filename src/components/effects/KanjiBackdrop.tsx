"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface KanjiBackdropProps {
  kanji: string;
  /** Positioning classes — where in the section the glyph floats. */
  className?: string;
  /** Parallax travel in percent of its own height (negative rises). */
  drift?: number;
}

/**
 * A giant watermark kanji that drifts on scroll — each section's chapter
 * seal. Purely decorative.
 */
export function KanjiBackdrop({ kanji, className, drift = -18 }: KanjiBackdropProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.to(ref.current, {
        yPercent: drift,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.2,
        },
      });
    },
    { scope: ref }
  );

  return (
    <span
      ref={ref}
      aria-hidden="true"
      className={cn(
        "kanji pointer-events-none absolute select-none text-[clamp(10rem,28vw,26rem)] leading-none",
        "text-ink opacity-[0.045] dark:opacity-[0.055]",
        className
      )}
    >
      {kanji}
    </span>
  );
}
