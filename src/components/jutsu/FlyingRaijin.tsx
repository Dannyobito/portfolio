"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { FLYING_RAIJIN_EVENT } from "@/lib/jutsu";
import { MinatoKunai } from "./MinatoKunai";

const FLIGHT_MS = 1100;

/**
 * Flying Raijin: Minato's kunai streaks across the screen on a golden trail
 * and the page flashes where he lands. Off under reduced motion.
 */
export function FlyingRaijin() {
  const reduced = useReducedMotion();
  const [flight, setFlight] = useState(0);

  useEffect(() => {
    if (reduced) return;

    let timer: ReturnType<typeof setTimeout>;

    const onThrow = () => {
      clearTimeout(timer);
      setFlight((n) => n + 1);
      timer = setTimeout(() => setFlight(0), FLIGHT_MS);
    };

    window.addEventListener(FLYING_RAIJIN_EVENT, onThrow);
    return () => {
      window.removeEventListener(FLYING_RAIJIN_EVENT, onThrow);
      clearTimeout(timer);
    };
  }, [reduced]);

  if (flight === 0) return null;

  return (
    <div key={flight} aria-hidden="true" className="pointer-events-none fixed inset-0 z-90 overflow-hidden">
      <div className="raijin-flash absolute inset-0" />

      <div className="raijin-flight absolute left-0 top-24">
        <div className="raijin-streak absolute left-full top-1/2 -translate-y-1/2" />
        <MinatoKunai className="relative w-40 sm:w-52" />
      </div>
    </div>
  );
}
