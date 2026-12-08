"use client";

import { useEffect, useState } from "react";
import { SharinganMark } from "@/components/logo/SharinganMark";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SHADOW_CLONE_EVENT } from "@/lib/jutsu";
import { cn } from "@/lib/utils";

const CLONES = ["clone-1", "clone-2", "clone-3", "clone-4", "clone-5"];
const DURATION_MS = 1900;

/**
 * Kage Bunshin no Jutsu: five <Obito/> clones burst out of smoke, hold a
 * beat and poof. Cast from the palette or by typing the hand seals. Under
 * reduced motion the clones stay home and a note says so.
 */
export function ShadowClones() {
  const reduced = useReducedMotion();
  const [cast, setCast] = useState(0);
  const [announcement, setAnnouncement] = useState("");

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;

    const onCast = () => {
      clearTimeout(timer);
      setCast((n) => n + 1);
      setAnnouncement("影分身の術 — shadow clone jutsu!");
      timer = setTimeout(() => setCast(0), DURATION_MS);
    };

    window.addEventListener(SHADOW_CLONE_EVENT, onCast);
    return () => {
      window.removeEventListener(SHADOW_CLONE_EVENT, onCast);
      clearTimeout(timer);
    };
  }, []);

  return (
    <>
      <p aria-live="polite" className="sr-only">
        {announcement}
      </p>

      {cast > 0 && reduced && (
        <p
          aria-hidden="true"
          className="fixed bottom-6 left-1/2 z-90 -translate-x-1/2 rounded-full border border-line bg-surface px-4 py-2 font-mono text-xs text-faint shadow-lg"
        >
          <span className="kanji text-crimson">影分身の術</span> — the clones are resting
        </p>
      )}

      {cast > 0 && !reduced && (
        <div key={cast} aria-hidden="true" className="pointer-events-none fixed inset-0 z-90">
          {CLONES.map((clone) => (
            <div key={clone} className={cn("shadow-clone", clone)}>
              <span className="shadow-clone__puff" />
              <span className="shadow-clone__puff shadow-clone__puff--out" />
              <span className="shadow-clone__body">
                <SharinganMark className="size-6" />
                <span className="font-mono text-lg font-bold">&lt;Obito/&gt;</span>
              </span>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
