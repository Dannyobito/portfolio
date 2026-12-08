"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { YIP_YIP_EVENT } from "@/lib/jutsu";

const FLIGHT_MS = 1700;

/** An original, stylized sky bison: fluffy body, six stubby legs, a beaver tail and an air arrow. */
function Bison() {
  return (
    <svg viewBox="0 0 120 64" className="w-28 sm:w-36" aria-hidden="true">
      {/* tail, flat and wide, trailing behind (right: it flies leftward) */}
      <path d="M96 30c10-6 20-4 22 2-2 6-12 8-22 4Z" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
      {/* six stubby legs */}
      {[30, 42, 54, 66, 78, 88].map((x) => (
        <path key={x} d={`M${x} 42v13c0 2 5 2 5 0v-12`} fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
      ))}
      {/* fluffy body */}
      <path
        d="M22 34c-2-10 6-18 16-18 4-4 12-5 18-2 6-3 14-3 20 1 8-1 16 4 18 12 4 4 3 12-3 14-4 5-12 6-18 4-6 3-14 3-20 0-6 3-14 3-19-1-8 0-13-4-12-10Z"
        fill="var(--surface)"
        stroke="var(--ink)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* head with horns */}
      <path d="M8 30c0-8 6-12 14-11 6 1 9 6 8 12-1 6-7 9-13 8-6-1-9-4-9-9Z" fill="var(--surface)" stroke="var(--ink)" strokeWidth="2" />
      <path d="M12 20c-3-4-3-8 0-10M24 19c2-4 6-6 9-5" fill="none" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
      {/* the air arrow on the forehead */}
      <path d="M15 22l3-4 3 4h-2v6h-2v-6Z" fill="var(--cyan)" />
      <circle cx="13" cy="30" r="1.4" fill="var(--ink)" />
      {/* reins and a little saddle */}
      <path d="M22 26c10 2 20 0 28-6" fill="none" stroke="var(--crimson)" strokeWidth="1.5" />
      <rect x="48" y="12" width="16" height="6" rx="2" fill="var(--ember)" />
    </svg>
  );
}

/** "Yip yip!" — the sky bison glides across the top of the screen. Off under reduced motion. */
export function SkyBison() {
  const reduced = useReducedMotion();
  const [flight, setFlight] = useState(0);

  useEffect(() => {
    if (reduced) return;

    let timer: ReturnType<typeof setTimeout>;

    const onTakeOff = () => {
      clearTimeout(timer);
      setFlight((n) => n + 1);
      timer = setTimeout(() => setFlight(0), FLIGHT_MS);
    };

    window.addEventListener(YIP_YIP_EVENT, onTakeOff);
    return () => {
      window.removeEventListener(YIP_YIP_EVENT, onTakeOff);
      clearTimeout(timer);
    };
  }, [reduced]);

  if (flight === 0) return null;

  return (
    <div key={flight} aria-hidden="true" className="sky-bison pointer-events-none fixed left-0 top-20 z-90">
      <div className="sky-bison__bob">
        <Bison />
      </div>
    </div>
  );
}
