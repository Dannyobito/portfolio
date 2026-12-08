"use client";

import { useRef } from "react";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { gsap, useGSAP } from "@/lib/gsap";
import { interests } from "@/data/interests";
import { Terminal } from "@/components/effects/Terminal";
import { Reveal } from "@/components/effects/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

// Registered here rather than in @/lib/gsap: only the About court play uses
// it, so other pages don't pay for the plugin.
gsap.registerPlugin(MotionPathPlugin);

const series = [
  { name: "Naruto", lesson: "outwork everyone, believe it" },
  { name: "One Piece", lesson: "the crew is the treasure" },
  { name: "Mob Psycho 100", lesson: "power means nothing without restraint" },
  { name: "The Eminence in Shadow", lesson: "master the fundamentals in secret" },
];

const shellAccent: Record<string, string> = {
  anime: "[--panel-accent:var(--crimson)]",
  music: "[--panel-accent:var(--cyan)]",
  basketball: "[--panel-accent:var(--ember)]",
  cybersecurity: "[--panel-accent:var(--gold)]",
};

function InterestShell({
  id,
  className,
  children,
}: {
  id: string;
  className?: string;
  children: React.ReactNode;
}) {
  const data = interests.find((i) => i.id === id)!;
  return (
    <div
      className={cn(
        "panel group flex flex-col p-6",
        "transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-black/5 dark:hover:shadow-black/30",
        shellAccent[id],
        className
      )}
    >
      <div className="flex items-center gap-3">
        {/* hanko seal chip */}
        <span
          aria-hidden="true"
          className="kanji grid size-10 shrink-0 place-items-center border-2 border-line-strong text-lg transition-all duration-500 group-hover:-rotate-6 group-hover:border-crimson group-hover:text-crimson"
        >
          {data.kanji}
        </span>
        <div className="min-w-0">
          <h3 className="text-lg font-black tracking-tight">{data.title}</h3>
          <p className="truncate font-mono text-xs text-crimson">{data.tagline}</p>
        </div>
      </div>
      <div className="mt-5 flex-1">{children}</div>
    </div>
  );
}

/** Half-court diagram; the play draws itself and the ball runs the route on scroll. */
function CourtPlay() {
  const ref = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      const svg = ref.current;
      if (!svg) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const route = svg.querySelector<SVGPathElement>(".play-route");
      const ball = svg.querySelector<SVGCircleElement>(".play-ball");
      if (!route || !ball) return;
      const len = route.getTotalLength();
      gsap.set(route, { strokeDasharray: `${len}`, strokeDashoffset: len });

      const tl = gsap.timeline({
        // start when the court scrolls in; pause the endless loop whenever it's off-screen
        scrollTrigger: { trigger: svg, start: "top 80%", end: "bottom top", toggleActions: "play pause resume pause" },
        repeat: -1,
        repeatDelay: 1.6,
      });
      tl.to(route, { strokeDashoffset: 0, duration: 1.4, ease: "power1.inOut" }).to(
        ball,
        { motionPath: { path: route, align: route, alignOrigin: [0.5, 0.5] }, duration: 1.4, ease: "power1.inOut" },
        0
      );
    },
    { scope: ref }
  );

  return (
    <svg ref={ref} viewBox="0 0 300 170" className="w-full text-faint" aria-label="An animated basketball play: a drive from the corner to the rim">
      {/* half court */}
      <rect x="4" y="4" width="292" height="162" rx="8" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
      <path d="M4 85 A 110 110 0 0 1 296 85" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.35" />
      <rect x="110" y="110" width="80" height="56" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
      <circle cx="150" cy="110" r="24" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.35" />
      {/* rim */}
      <circle cx="150" cy="152" r="6" fill="none" stroke="var(--crimson)" strokeWidth="2" />
      {/* the play */}
      <path
        className="play-route"
        d="M24 24 C 90 20, 200 30, 240 60 S 190 120, 150 148"
        fill="none"
        stroke="var(--ember)"
        strokeWidth="2"
        strokeDasharray="6 6"
        strokeLinecap="round"
      />
      <circle className="play-ball" cx="24" cy="24" r="7" fill="var(--ember)" stroke="#7a2a05" strokeWidth="1.5" />
    </svg>
  );
}

/** The four interests, each behaving like itself. */
export function InterestsGrid() {
  return (
    <section className="bg-dots relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          chapter="趣味"
          eyebrow="off the clock"
          title="Training outside the dojo."
          lead="The interests aren't decoration — they're where the engineering instincts come from."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-6">
          {/* anime — the shelf */}
          <Reveal className="md:col-span-4">
            <InterestShell id="anime" className="h-full">
            <ul className="divide-y divide-line">
              {series.map((s) => (
                <li key={s.name} className="group/row flex flex-wrap items-baseline justify-between gap-2 py-2.5">
                  <span className="font-bold transition-colors duration-300 group-hover/row:text-crimson">
                    {s.name}
                  </span>
                  <span className="font-mono text-xs text-faint transition-colors duration-300 group-hover/row:text-ink">
                    → {s.lesson}
                  </span>
                </li>
              ))}
            </ul>
            </InterestShell>
          </Reveal>

          {/* music — the equalizer */}
          <Reveal className="md:col-span-2" delay={0.1}>
            <InterestShell id="music" className="h-full">
            <div className="flex h-full min-h-24 items-end gap-1.5" aria-hidden="true">
              {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <span
                  key={i}
                  className={cn(
                    "animate-equalize w-full rounded-t-sm bg-cyan/70 transition-colors duration-300 group-hover:bg-cyan",
                    ["h-1/2 [animation-delay:0ms]", "h-4/5 [animation-delay:120ms]", "h-2/3 [animation-delay:240ms]", "h-full [animation-delay:360ms]", "h-3/5 [animation-delay:480ms]", "h-4/5 [animation-delay:600ms]", "h-1/2 [animation-delay:720ms]", "h-5/6 [animation-delay:840ms]", "h-2/3 [animation-delay:960ms]"][i]
                  )}
                />
              ))}
            </div>
            <p className="mt-3 font-mono text-xs text-faint">now playing: deep-focus.flac</p>
            </InterestShell>
          </Reveal>

          {/* cybersecurity — recon terminal */}
          <Reveal className="md:col-span-3" delay={0.15}>
            <InterestShell id="cybersecurity" className="h-full">
            <Terminal
              title="obito@shadow-garden:~"
              className="border-0 shadow-none"
              lines={[
                { cmd: "nmap -sV curiosity.local", out: ["PORT 443  open  how-things-break/1.0"] },
                { cmd: "cat threat-model.md", out: ["assume every input is hostile", "then be pleasantly surprised"] },
              ]}
            />
            </InterestShell>
          </Reveal>

          {/* basketball — the play */}
          <Reveal className="md:col-span-3" delay={0.2}>
            <InterestShell id="basketball" className="h-full">
              <CourtPlay />
            </InterestShell>
          </Reveal>
        </div>

        {/* the why, in prose */}
        <Reveal className="mt-10 grid gap-6 sm:grid-cols-2" stagger={0.08}>
          {interests.map((i) => (
            <p key={i.id} className="border-l-2 border-line pl-4 text-sm leading-relaxed text-faint transition-colors duration-300 hover:border-crimson">
              <span className="font-bold text-ink">{i.title}. </span>
              {i.body}
            </p>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
