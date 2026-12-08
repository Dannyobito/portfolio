"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { clamp, cn } from "@/lib/utils";

const WORDS_PER_MINUTE = 230;

/**
 * A log pose — the Grand Line's compass — that tracks reading progress
 * through one article (not the whole page). The needle swings from -60° to
 * +60° as you read; the chip counts down the minutes left. It only shows
 * while the article is on screen. Under reduced motion the needle stays put
 * and the chip shows a percentage.
 */
export function LogPose({ targetId, words }: { targetId: string; words: number }) {
  const needle = useRef<SVGGElement>(null);
  const reduced = useReducedMotion();
  const [reading, setReading] = useState({ visible: false, progress: 0 });

  useEffect(() => {
    const target = document.getElementById(targetId);
    if (!target) return;

    let frame = 0;

    const measure = () => {
      frame = 0;

      const rect = target.getBoundingClientRect();
      const viewport = window.innerHeight;
      const progress = clamp((viewport * 0.3 - rect.top) / Math.max(rect.height - viewport * 0.4, 1), 0, 1);
      const visible = rect.top < viewport * 0.5 && rect.bottom > viewport * 0.5;
      const rounded = Math.round(progress * 100) / 100;

      if (needle.current && !reduced) {
        needle.current.style.transform = `rotate(${-60 + 120 * progress}deg)`;
      }

      setReading((prev) =>
        prev.visible === visible && prev.progress === rounded ? prev : { visible, progress: rounded }
      );
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [targetId, reduced]);

  const minutesLeft = Math.ceil((words * (1 - reading.progress)) / WORDS_PER_MINUTE);
  const status = reading.progress >= 0.99 ? "island reached" : reduced
    ? `${Math.round(reading.progress * 100)}% read`
    : `${minutesLeft} min left`;

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none fixed bottom-5 left-4 z-40 flex items-center gap-2 transition-all duration-500",
        reading.visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      )}
    >
      <svg viewBox="0 0 48 48" className="size-11 drop-shadow-md">
        {/* the glass orb on its wrist band */}
        <circle cx="24" cy="24" r="21" fill="var(--surface)" stroke="var(--line-strong)" strokeWidth="2" />
        <circle cx="24" cy="24" r="15" fill="none" stroke="var(--line)" strokeWidth="1.5" strokeDasharray="2 3" />
        <path d="M24 5v4" stroke="var(--faint)" strokeWidth="1.5" strokeLinecap="round" />
        <g ref={needle} className="origin-[24px_24px] transition-transform duration-300 ease-out [transform:rotate(-60deg)]">
          <path d="M24 9 27 24h-6Z" fill="var(--crimson)" />
          <path d="M21 24h6l-3 15Z" fill="var(--ink)" opacity="0.7" />
        </g>
        <circle cx="24" cy="24" r="2.2" fill="var(--gold)" />
      </svg>
      <span className="rounded-full border border-line bg-surface/90 px-2.5 py-1 font-mono text-xs text-faint shadow-sm backdrop-blur">
        <span className="text-cyan">Grand Line</span> · {status}
      </span>
    </div>
  );
}
