"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { timeline } from "@/data/timeline";
import { Reveal } from "@/components/effects/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";
import type { TimelineEpisode } from "@/types";

const arcCount = new Set(timeline.map((ep) => ep.arc)).size;

function Episode({ ep, flip }: { ep: TimelineEpisode; flip: boolean }) {
  return (
    <Reveal
      className={cn(
        "relative grid gap-4 pl-12 md:grid-cols-2 md:gap-16 md:pl-0",
        flip ? "md:text-left" : "md:text-right"
      )}
    >
      {/* node on the thread */}
      <span
        aria-hidden="true"
        className={cn(
          "absolute left-[13px] top-1.5 z-10 size-3 -translate-x-1/2 rounded-full border-2 border-bg md:left-1/2",
          ep.current ? "bg-crimson" : "bg-line-strong"
        )}
      >
        {ep.current && <span className="absolute inset-0 animate-ping rounded-full bg-crimson/60" />}
      </span>

      <div className={cn(flip ? "md:order-2" : "md:order-1")}>
        <p className="flex flex-wrap items-baseline gap-3 font-mono text-xs text-faint md:justify-start">
          <span className="font-black tracking-widest text-crimson">
            EP {String(ep.episode).padStart(2, "0")}
          </span>
          <span className="rounded-full border border-line px-2 py-0.5 text-[10px] uppercase tracking-wider">
            {ep.arc}
          </span>
          {ep.current && (
            <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-cyan">
              <span className="size-1.5 animate-pulse rounded-full bg-cyan" aria-hidden="true" />
              now airing
            </span>
          )}
        </p>
        <h3 className="mt-2 text-xl font-black tracking-tight sm:text-2xl">{ep.title}</h3>
        <p className="mt-1 text-sm font-bold text-faint">{ep.org}</p>
        <p className="font-mono text-xs text-faint">
          {ep.period} · {ep.location}
        </p>
      </div>

      <div className={cn("md:text-left", flip ? "md:order-1 md:text-right" : "md:order-2")}>
        <p className="text-sm leading-relaxed text-faint">{ep.summary}</p>
        <div className={cn("mt-3 flex flex-wrap gap-2", !flip && "md:justify-start", flip && "md:justify-end")}>
          {ep.highlights.map((h) => (
            <span
              key={h}
              className="rounded-full bg-bg-deep px-3 py-1 font-mono text-[11px] text-faint transition-colors duration-300 hover:text-ink"
            >
              {h}
            </span>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

/**
 * The origin story as an episode guide. A chakra thread draws itself down
 * the middle as you scroll through the arcs.
 */
export function OriginTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const threadRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.fromTo(
        threadRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 70%",
            end: "bottom 75%",
            scrub: 0.8,
          },
        }
      );
    },
    { scope: ref }
  );

  return (
    <section className="bg-seigaiha relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading
          chapter="時間軸"
          eyebrow="episode guide"
          title="The story so far."
          lead={`${timeline.length} episodes, ${arcCount} arcs, zero filler. Scroll to draw the thread.`}
        />

        <div ref={ref} className="relative mt-16">
          {/* the chakra thread */}
          <div aria-hidden="true" className="absolute inset-y-0 left-[13px] w-px bg-line md:left-1/2">
            <div ref={threadRef} className="h-full w-px origin-top scale-y-0 bg-crimson" />
          </div>
          <div className="space-y-16">
            {timeline.map((ep, i) => (
              <Episode key={ep.episode} ep={ep} flip={i % 2 === 1} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
