"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Mode = "idle" | "engaged" | "text";

/**
 * Chakra-ring cursor follower. The native cursor stays (precision is
 * sacred); a seal ring trails it and reacts to interactive elements —
 * expanding into a spinning dashed summoning circle over links/buttons,
 * shrinking to a dot over text inputs. Fine pointers only.
 */
export function CursorRing() {
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<Mode>("idle");
  const [pressed, setPressed] = useState(false);
  const [visible, setVisible] = useState(false);
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(fine.matches && !reduced.matches);
    update();
    fine.addEventListener("change", update);
    reduced.addEventListener("change", update);
    return () => {
      fine.removeEventListener("change", update);
      reduced.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let raf = 0;
    let targetX = -100;
    let targetY = -100;
    let x = -100;
    let y = -100;
    let lastMode: Mode = "idle";
    let shown = false;

    // the ring lags behind the pointer and stops animating once it catches up
    const loop = () => {
      x += (targetX - x) * 0.18;
      y += (targetY - y) * 0.18;
      if (ringRef.current) ringRef.current.style.transform = `translate(${x}px, ${y}px)`;

      const settled = Math.abs(targetX - x) < 0.1 && Math.abs(targetY - y) < 0.1;
      raf = settled ? 0 : requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;

      targetX = e.clientX;
      targetY = e.clientY;

      // the dot hugs the pointer, so it moves with the event itself
      if (dotRef.current) dotRef.current.style.transform = `translate(${targetX}px, ${targetY}px)`;
      if (!raf) raf = requestAnimationFrame(loop);

      // React state only changes when the look actually changes
      if (!shown) {
        shown = true;
        setVisible(true);
      }

      const el = e.target as Element | null;
      const next: Mode = el?.closest("input, textarea, select")
        ? "text"
        : el?.closest("a, button, [role='button'], label, summary")
          ? "engaged"
          : "idle";

      if (next !== lastMode) {
        lastMode = next;
        setMode(next);
      }
    };
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => {
      shown = false;
      setVisible(false);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-95">
      {/* the seal ring — lags, reacts */}
      <div ref={ringRef} className="absolute left-0 top-0 will-change-transform">
        <div
          className={cn(
            "-translate-x-1/2 -translate-y-1/2 rounded-full border transition-all duration-300 ease-out",
            visible ? "opacity-100" : "opacity-0",
            mode === "engaged"
              ? "size-11 animate-[spin-slow_6s_linear_infinite] border-[1.5px] border-dashed border-crimson"
              : mode === "text"
                ? "size-2 border-cyan"
                : "size-7 border-line-strong",
            pressed && "scale-75"
          )}
        />
      </div>
      {/* the chakra dot — precise */}
      <div ref={dotRef} className="absolute left-0 top-0 will-change-transform">
        <div
          className={cn(
            "-translate-x-1/2 -translate-y-1/2 rounded-full bg-crimson transition-all duration-200",
            visible && mode !== "text" ? "opacity-80" : "opacity-0",
            pressed ? "size-2.5" : "size-1.5"
          )}
        />
      </div>
    </div>
  );
}
