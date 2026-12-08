"use client";

import Link from "next/link";
import { lostIroh } from "@/data/iroh";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

/** A crow from the murder Itachi lent us. Flap speed varies per bird. */
function Crow({ className, flap }: { className?: string; flap: string }) {
  return (
    <span aria-hidden="true" className={cn("absolute", className)}>
      <svg viewBox="0 0 32 14" className={cn("w-7 fill-black sm:w-9", flap)}>
        <path d="M1 8 Q8 0 15 6 L16 2 L18 6 Q25 1 31 7 Q24 6 18 9 L16 12 L14 9 Q7 7 1 8 Z" />
      </svg>
    </span>
  );
}

/** The red moon of Tsukuyomi, tomoe drifting around its pupil. */
function RedMoon() {
  return (
    <div aria-hidden="true" className="absolute -top-10 right-[8%] sm:top-6 sm:right-[14%]">
      {/* halo */}
      <div className="absolute -inset-10 rounded-full bg-[#e0453f] opacity-25 blur-3xl" />
      <svg viewBox="0 0 200 200" className="relative w-40 sm:w-56">
        <defs>
          <radialGradient id="tsukuyomi-moon" cx="42%" cy="38%" r="65%">
            <stop offset="0%" stopColor="#ff5a4d" />
            <stop offset="55%" stopColor="#c30000" />
            <stop offset="100%" stopColor="#7c0d08" />
          </radialGradient>
        </defs>
        <circle cx="100" cy="100" r="92" fill="url(#tsukuyomi-moon)" />
        <circle cx="100" cy="100" r="58" fill="none" stroke="#4a0503" strokeWidth="3" opacity="0.8" />
        <g className="animate-[spin-slow_36s_linear_infinite] origin-center motion-reduce:animate-none">
          {[0, 120, 240].map((deg) => (
            <g key={deg} transform={`rotate(${deg} 100 100)`}>
              <circle cx="100" cy="42" r="11" fill="#2a0202" />
              <path d="M100 53 Q86 55 80 44 Q84 60 100 62 Z" fill="#2a0202" />
            </g>
          ))}
        </g>
        <circle cx="100" cy="100" r="14" fill="#2a0202" />
      </svg>
    </div>
  );
}

/**
 * The 404 as an actual Tsukuyomi: red moon, circling crows, a Kamui spiral
 * warping the sky. "Release" dispels the illusion and returns you home.
 */
export function Genjutsu404() {
  const router = useRouter();
  const reduced = useReducedMotion();
  const [dispelled, setDispelled] = useState(false);

  const release = () => {
    if (reduced) {
      router.push("/");
      return;
    }
    setDispelled(true);
    setTimeout(() => router.push("/"), 950);
  };

  return (
    <section data-genjutsu className="relative min-h-svh overflow-hidden bg-bg">
      {/* reality, waiting underneath the illusion */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0 grid place-items-center transition-opacity duration-500",
          dispelled ? "opacity-100 delay-300" : "opacity-0"
        )}
      >
        <div className="text-center">
          <p className="kanji text-8xl text-crimson">解</p>
          <p className="mt-4 font-mono text-xs uppercase tracking-[0.4em] text-faint">released</p>
        </div>
      </div>

      {/* the illusion */}
      <div
        className={cn(
          "relative flex min-h-svh flex-col items-center justify-center px-6 text-center",
          "bg-[#0c0203] text-[#f2e6df] transition-all duration-700 ease-in",
          dispelled && "pointer-events-none scale-110 opacity-0 blur-sm"
        )}
      >
        {/* the sky only exists inside the technique */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_20%,rgba(195,0,0,0.28),transparent_65%),radial-gradient(ellipse_50%_45%_at_15%_90%,rgba(120,8,4,0.35),transparent_70%)]"
        />

        {/* SMIL-animated warp — the world refuses to hold still */}
        {!reduced && (
          <svg aria-hidden="true" className="absolute size-0">
            <filter id="genjutsu-warp">
              <feTurbulence type="fractalNoise" baseFrequency="0.002 0.007" numOctaves="2" result="noise">
                <animate
                  attributeName="baseFrequency"
                  values="0.002 0.007;0.005 0.011;0.002 0.007"
                  dur="9s"
                  repeatCount="indefinite"
                />
              </feTurbulence>
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="16" />
            </filter>
          </svg>
        )}

        {/* warped decor layer: spiral, moon, crows */}
        <div aria-hidden="true" className={cn("absolute inset-0", !reduced && "[filter:url(#genjutsu-warp)]")}>
          {/* Kamui spiral — Obito's own technique, slowly winding */}
          <svg
            viewBox="0 0 600 600"
            className="absolute left-1/2 top-1/2 w-[min(150vmin,900px)] -translate-x-1/2 -translate-y-1/2 animate-[spin-slow_50s_linear_infinite_reverse] opacity-25 motion-reduce:animate-none"
          >
            <path
              d="M300 300 a18 18 0 0 1 18-18 a36 36 0 0 1 36 36 a60 60 0 0 1-60 60 a90 90 0 0 1-90-90 a126 126 0 0 1 126-126 a168 168 0 0 1 168 168 a216 216 0 0 1-216 216"
              fill="none"
              stroke="#a01812"
              strokeWidth="26"
              strokeLinecap="round"
            />
          </svg>

          <RedMoon />

          {/* the murder */}
          <Crow flap="animate-[crow-flap_0.45s_ease-in-out_infinite]" className="left-0 top-[22%] animate-[crow-fly_17s_linear_infinite] [--crow-scale:1] motion-reduce:animate-none motion-reduce:left-[20%]" />
          <Crow flap="animate-[crow-flap_0.6s_ease-in-out_infinite]" className="left-0 top-[34%] animate-[crow-fly_23s_linear_infinite_2s] [--crow-scale:0.7] motion-reduce:animate-none motion-reduce:left-[55%]" />
          <Crow flap="animate-[crow-flap_0.5s_ease-in-out_infinite]" className="left-0 top-[14%] animate-[crow-fly_20s_linear_infinite_6s] [--crow-scale:0.85] motion-reduce:animate-none motion-reduce:left-[70%]" />
          <Crow flap="animate-[crow-flap_0.7s_ease-in-out_infinite]" className="left-0 top-[64%] animate-[crow-fly_28s_linear_infinite_4s] [--crow-scale:0.55] motion-reduce:animate-none motion-reduce:left-[35%]" />
          <Crow flap="animate-[crow-flap_0.4s_ease-in-out_infinite]" className="left-0 top-[76%] animate-[crow-fly_15s_linear_infinite_9s] [--crow-scale:0.75] motion-reduce:animate-none motion-reduce:left-[80%]" />
        </div>

        {/* the message — crisp, above the warp */}
        <div className="relative">
          <p className="font-mono text-xs uppercase tracking-[0.35em] text-[#e8938c]">
            error 404 — <span className="kanji normal-case tracking-normal">月読</span> tsukuyomi active
          </p>
          <h1 className="mt-4 text-balance text-4xl font-black tracking-tight sm:text-6xl">
            You&apos;re caught in a <span className="text-[#ff4a44]">genjutsu</span>.
          </h1>
          <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-[#d8b8b2] sm:text-base">
            This page doesn&apos;t exist — it never did. Don&apos;t worry: 72 hours in here is
            about three seconds outside. Form the seal and release yourself.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-5">
            <button
              type="button"
              onClick={release}
              className="group relative cursor-pointer overflow-hidden rounded-full bg-[#c22622] px-7 py-3 text-sm font-bold tracking-wide text-[#f6f1e6] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#c22622]/40"
            >
              <span aria-hidden="true" className="absolute inset-y-0 -left-full w-1/2 -skew-x-[24deg] bg-white/20 transition-transform duration-700 ease-out group-hover:translate-x-[320%]" />
              Release — <span className="kanji">解</span>
            </button>
            <Link
              href="/projects"
              className="font-mono text-sm text-[#d8b8b2] underline decoration-[#7a3a34] underline-offset-4 transition-colors hover:text-[#f2e6df]"
            >
              or inspect the mission board
            </Link>
          </div>

          {/* a voice from another world entirely — you're lost, keep moving */}
          <figure className="mx-auto mt-12 max-w-md border-t border-[#7a3a34]/60 pt-5">
            <blockquote className="text-pretty text-sm italic leading-relaxed text-[#d8b8b2]">“{lostIroh.line}”</blockquote>
            <figcaption className="mt-2 font-mono text-xs text-[#e8938c]">
              — Iroh, <cite className="not-italic">“{lostIroh.episode}”</cite>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
