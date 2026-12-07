"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

const accentBg: Record<string, string> = {
  crimson: "bg-crimson",
  cyan: "bg-cyan",
  ember: "bg-ember",
  gold: "bg-gold",
};

function missionLabel(n: number) {
  return `${n} ${n === 1 ? "mission" : "missions"}`;
}

/**
 * Mob-style field-record meter: reads "???" until it enters the viewport,
 * then charges up to the number of missions this discipline shipped on.
 * The gauge fills relative to the strongest discipline (`max`).
 */
export function MobMeter({ value, max, accent }: { value: number; max: number; accent: string }) {
  const scope = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const fill = max > 0 ? value / max : 0;

  useGSAP(
    () => {
      const label = labelRef.current;
      const bar = barRef.current;
      if (!label || !bar) return;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        label.textContent = missionLabel(value);
        bar.style.transform = `scaleX(${fill})`;
        return;
      }

      const counter = { n: 0 };
      gsap.set(bar, { scaleX: 0 });
      gsap.to(counter, {
        n: value,
        duration: 1.8,
        ease: "power3.out",
        snap: { n: 1 },
        delay: 0.35,
        scrollTrigger: { trigger: scope.current, start: "top 88%" },
        onUpdate: () => {
          label.textContent = missionLabel(counter.n);
          bar.style.transform = `scaleX(${(counter.n / value) * fill})`;
        },
      });
    },
    { scope, dependencies: [value, fill] }
  );

  return (
    <div ref={scope} className="flex items-center gap-3">
      <div className="relative h-1.5 flex-1 overflow-hidden bg-line">
        <div ref={barRef} className={cn("h-full origin-left", accentBg[accent])} />
        {/* segment ticks over the chakra gauge */}
        <div aria-hidden="true" className="gauge-ticks absolute inset-0" />
      </div>
      <span
        ref={labelRef}
        className="w-20 text-right font-mono text-xs font-black tabular-nums"
        aria-label={`Deployed on ${missionLabel(value)}`}
      >
        ???
      </span>
    </div>
  );
}
