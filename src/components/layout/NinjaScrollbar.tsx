"use client";

import { useEffect, useRef, useState } from "react";
import { cn, clamp } from "@/lib/utils";

type Pose = "idle" | "sliding" | "climbing";

const NINJA_H = 34;

/**
 * The site scrollbar: a bamboo stalk with a tiny ninja who slides down as
 * you scroll and climbs back up when you return. Draggable like a real
 * scrollbar; the native one is hidden in globals.css.
 */
export function NinjaScrollbar() {
  const railRef = useRef<HTMLDivElement>(null);
  const ninjaRef = useRef<HTMLDivElement>(null);
  const [pose, setPose] = useState<Pose>("idle");
  const [dragging, setDragging] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let lastY = window.scrollY;
    let idleTimer: ReturnType<typeof setTimeout>;
    let raf = 0;

    const update = () => {
      const rail = railRef.current;
      const ninja = ninjaRef.current;
      if (!rail || !ninja) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? clamp(window.scrollY / max, 0, 1) : 0;
      ninja.style.transform = `translateY(${p * (rail.clientHeight - NINJA_H)}px)`;
      setProgress(p);
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
      const y = window.scrollY;
      if (Math.abs(y - lastY) > 2) {
        setPose(y > lastY ? "sliding" : "climbing");
        lastY = y;
        clearTimeout(idleTimer);
        idleTimer = setTimeout(() => setPose("idle"), 220);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
      clearTimeout(idleTimer);
      cancelAnimationFrame(raf);
    };
  }, []);

  /* Pointer scrollbar: click to jump, drag to scrub. Keyboard and assistive
     tech keep native page scrolling, so the rail itself is hidden from them.
     "instant" (not "auto") because `html` has smooth scrolling, which "auto"
     would inherit and make every drag step lag behind the pointer. */
  const scrollToPointer = (clientY: number) => {
    const rail = railRef.current;
    if (!rail) return;
    const rect = rail.getBoundingClientRect();
    const ratio = clamp((clientY - rect.top - NINJA_H / 2) / (rect.height - NINJA_H), 0, 1);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({ top: ratio * max, behavior: "instant" });
  };

  return (
    <div
      aria-hidden="true"
      data-ninja-rail=""
      className={cn(
        "fixed inset-y-0 right-0 z-40 hidden w-10 select-none lg:block",
        dragging ? "cursor-grabbing" : "cursor-grab"
      )}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        setDragging(true);
        scrollToPointer(e.clientY);
      }}
      onPointerMove={(e) => dragging && scrollToPointer(e.clientY)}
      onPointerUp={() => setDragging(false)}
      onPointerCancel={() => setDragging(false)}
    >
      <div ref={railRef} className="group absolute inset-y-5 right-0 w-10">
        {/* bamboo stalk — ink-brush style, segment nodes every 76px */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-1/2 w-[5px] -translate-x-1/2 rounded-full bg-[repeating-linear-gradient(180deg,var(--line-strong)_0px,var(--line-strong)_72px,var(--faint)_72px,var(--faint)_76px)] opacity-80 transition-opacity duration-300 group-hover:opacity-100"
        />
        {/* bamboo leaves at the crown */}
        <svg
          aria-hidden="true"
          viewBox="0 0 40 24"
          className="absolute -top-1 left-1/2 w-9 -translate-x-1/2 text-faint"
          fill="currentColor"
        >
          <path d="M20 12C14 10 6 10 1 3c8-2 15 2 19 9Z" opacity="0.8" />
          <path d="M20 12c5-8 11-11 19-10-4 8-13 10-19 10Z" opacity="0.6" />
          <path d="M20 12c-1-6 1-10 5-12 2 6-1 10-5 12Z" opacity="0.9" />
        </svg>

        {/* the ninja */}
        <div ref={ninjaRef} className="absolute left-1/2 top-0 -ml-3 will-change-transform">
          <div
            className={cn(
              "transition-transform duration-300 ease-out",
              pose === "sliding" && "rotate-6 scale-y-95",
              pose === "climbing" && "-rotate-6",
              dragging && "scale-110"
            )}
          >
            <svg viewBox="0 0 24 34" className="h-[34px] w-6" aria-hidden="true">
              {/* trailing headband tails — crimson, direction-aware via pose */}
              <g
                className={cn(
                  "origin-[6px_7px] transition-transform duration-300",
                  pose === "sliding" && "-rotate-[24deg]",
                  pose === "climbing" && "rotate-[16deg]"
                )}
              >
                <path d="M7 6C4 4 2 4.5.5 3.2 1.5 6 4 7.4 7 7.4Z" fill="var(--crimson)" />
                <path d="M7 7.6C4.4 8 2.5 9.5 1.6 11.5 4.2 11 6 9.6 7.2 8.4Z" fill="var(--crimson)" opacity="0.85" />
              </g>
              {/* head */}
              <circle cx="12" cy="8" r="6" fill="var(--ink)" />
              {/* headband */}
              <rect x="6.2" y="4.6" width="11.6" height="2.6" rx="1.3" fill="var(--crimson)" />
              {/* eye slit + eyes */}
              <rect x="8" y="8" width="8" height="2.6" rx="1.3" fill="var(--bg)" />
              <circle cx="10.6" cy="9.3" r="0.9" fill="var(--ink)" />
              <circle cx="13.8" cy="9.3" r="0.9" fill="var(--ink)" />
              {/* body hugging the stalk */}
              <rect x="8" y="13.4" width="8" height="10.5" rx="3.6" fill="var(--ink)" />
              {/* gripping arms */}
              <path d="M9 15c-2.4.4-3.4 2-3.2 4.2 1.8-.4 3-1.8 3.2-4.2Z" fill="var(--ink)" />
              <path d="M15 15c2.4.4 3.4 2 3.2 4.2-1.8-.4-3-1.8-3.2-4.2Z" fill="var(--ink)" />
              {/* bent legs */}
              <path d="M9.6 23.6c-1.6 2-1.8 4-1 6.4 1.8-1.4 2.4-3.8 2.4-6Z" fill="var(--ink)" />
              <path d="M14.4 23.6c1.6 2 1.8 4 1 6.4-1.8-1.4-2.4-3.8-2.4-6Z" fill="var(--ink)" />
            </svg>
          </div>
          {/* progress chip — appears while hovering or dragging */}
          <span
            className={cn(
              "absolute right-8 top-1/2 -translate-y-1/2 whitespace-nowrap rounded border border-line bg-surface px-1.5 py-0.5",
              "font-mono text-[11px] text-faint transition-opacity duration-200",
              dragging ? "opacity-100" : "opacity-0 group-hover:opacity-100"
            )}
          >
            {Math.round(progress * 100)}%
          </span>
        </div>
      </div>
    </div>
  );
}
