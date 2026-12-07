"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

type Phase = "hidden" | "weaving" | "kai" | "opening";

const STORAGE_KEY = "obito-preloaded";

/** The seal sequence, woven in order. */
const SIGNS = [
  { kanji: "寅", name: "tora — tiger" },
  { kanji: "巳", name: "mi — snake" },
  { kanji: "未", name: "hitsuji — ram" },
  { kanji: "申", name: "saru — monkey" },
  { kanji: "酉", name: "tori — bird" },
];

const SIGN_MS = 320;

const noSubscription = () => () => {};
/** Eligible = first visit this session, and the visitor is okay with motion. */
const readEligibility = () => {
  try {
    return (
      !sessionStorage.getItem(STORAGE_KEY) &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  } catch {
    return false;
  }
};

/** One half of the torn 封 seal tag; the kanji is split across the seam. */
function SealTagHalf({ side }: { side: "left" | "right" }) {
  return (
    <div
      className={cn(
        "absolute top-[62%] z-10 h-32 w-7 -translate-y-1/2 overflow-hidden border border-[#8a6a2f]/40 bg-[#e8dcc0] shadow-md",
        side === "left" ? "right-0 rounded-l-sm border-r-0" : "left-0 rounded-r-sm border-l-0"
      )}
    >
      <span
        className={cn(
          "kanji absolute top-1/2 w-14 -translate-y-1/2 text-center text-4xl font-bold text-[#8a2018]",
          side === "left" ? "left-0" : "-left-7"
        )}
      >
        封
      </span>
    </div>
  );
}

/** A bamboo gate door: vertical slats, two crossbars, half the seal tag. */
function GateDoor({ side, open }: { side: "left" | "right"; open: boolean }) {
  return (
    <div
      className={cn(
        "absolute inset-y-0 w-1/2 bg-bg-deep transition-transform duration-800 ease-[cubic-bezier(0.7,0,0.3,1)]",
        "bg-[repeating-linear-gradient(90deg,transparent_0px,transparent_30px,var(--line)_30px,var(--line)_33px)]",
        side === "left"
          ? "left-0 border-r border-line-strong"
          : "right-0 border-l border-line-strong",
        open && (side === "left" ? "-translate-x-full" : "translate-x-full")
      )}
    >
      {/* crossbars lashing the bamboo together */}
      <div className="absolute inset-x-0 top-[16%] h-3 border-y border-line-strong bg-bg opacity-70" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-[16%] h-3 border-y border-line-strong bg-bg opacity-70" aria-hidden="true" />
      <SealTagHalf side={side} />
    </div>
  );
}

/**
 * First-visit preloader: hand signs are woven one after another, the seal
 * releases on 開 (kai), and the bamboo gate swings open from the center —
 * tearing the 封 talisman pasted across the seam. Once per session;
 * skipped entirely under prefers-reduced-motion.
 */
export function Preloader() {
  const eligible = useSyncExternalStore(noSubscription, readEligibility, () => false);
  const [override, setOverride] = useState<Phase | null>(null);
  const [sign, setSign] = useState(0);
  const phase: Phase = override ?? (eligible ? "weaving" : "hidden");

  /* Hand off from the CSS pre-hydration cover to React. This effect runs
     after the gate has painted (eligible) — or immediately when there's
     nothing to show — so the cover never outlives the component. */
  useEffect(() => {
    try {
      delete document.documentElement.dataset.preloading;
    } catch {
      /* fine */
    }
  }, []);

  /* weave the signs, one stamp at a time */
  useEffect(() => {
    if (phase !== "weaving") return;
    const timer = setInterval(() => {
      setSign((s) => {
        if (s + 1 >= SIGNS.length) {
          clearInterval(timer);
          setTimeout(() => setOverride("kai"), SIGN_MS);
          return s;
        }
        return s + 1;
      });
    }, SIGN_MS);
    return () => clearInterval(timer);
  }, [phase]);

  useEffect(() => {
    if (phase !== "kai") return;
    const t = setTimeout(() => setOverride("opening"), 420);
    return () => clearTimeout(t);
  }, [phase]);

  useEffect(() => {
    if (phase !== "opening") return;
    const t = setTimeout(() => {
      setOverride("hidden");
      try {
        sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        /* fine */
      }
    }, 850);
    return () => clearTimeout(t);
  }, [phase]);

  if (phase === "hidden") return null;

  const opening = phase === "opening";

  return (
    <div className="fixed inset-0 z-100" aria-hidden="true">
      <GateDoor side="left" open={opening} />
      <GateDoor side="right" open={opening} />

      {/* the weaver's hands, front and center */}
      <div
        className={cn(
          "absolute inset-0 grid place-items-center transition-opacity duration-300",
          opening && "opacity-0"
        )}
      >
        <div className="flex -translate-y-24 flex-col items-center gap-5 sm:-translate-y-28">
          {phase === "kai" ? (
            <div
              key="kai"
              className="grid size-24 animate-[stamp_0.28s_ease-out] place-items-center border-2 border-crimson bg-surface sm:size-28"
            >
              <span className="kanji text-6xl font-bold text-crimson">開</span>
            </div>
          ) : (
            <div
              key={sign}
              className="grid size-24 animate-[stamp_0.26s_ease-out] place-items-center border-2 border-line-strong bg-surface sm:size-28"
            >
              <span className="kanji text-6xl font-bold text-ink">{SIGNS[sign].kanji}</span>
            </div>
          )}

          <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-faint">
            {phase === "kai" ? "kai — release!" : SIGNS[sign].name}
          </p>

          {/* seal progress ticks */}
          <div className="flex items-center gap-2">
            {SIGNS.map((s, i) => (
              <span
                key={s.kanji}
                className={cn(
                  "size-1.5 rotate-45 transition-colors duration-200",
                  phase === "kai" || i <= sign ? "bg-crimson" : "bg-line-strong"
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
