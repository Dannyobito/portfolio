"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/** Close enough to the target to stop animating (px). */
const SETTLED = 0.05;

/**
 * Pointer parallax: the wrapped layer drifts against the mouse with a lazy
 * lerp, giving background decor depth. `depth` is the max travel in px;
 * negative values move with the pointer instead of against it.
 * Fine pointers only; inert under reduced motion and on touch. The frame
 * loop only runs while the layer is catching up to the pointer and is on
 * screen — a still mouse costs nothing.
 */
export function ParallaxDrift({
  children,
  depth = 14,
  className,
}: {
  children: React.ReactNode;
  depth?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const el = ref.current;
    if (!el) return;

    let raf = 0;
    let visible = true;
    let targetX = 0;
    let targetY = 0;
    let x = 0;
    let y = 0;

    const loop = () => {
      x += (targetX - x) * 0.06;
      y += (targetY - y) * 0.06;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;

      const settled = Math.abs(targetX - x) < SETTLED && Math.abs(targetY - y) < SETTLED;
      raf = settled ? 0 : requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !visible) return;

      // -1..1 from viewport center, scaled to depth, drifting against the pointer
      targetX = -((e.clientX / window.innerWidth) * 2 - 1) * depth;
      targetY = -((e.clientY / window.innerHeight) * 2 - 1) * depth;

      if (!raf) raf = requestAnimationFrame(loop);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });

    io.observe(el);
    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [depth]);

  return (
    <div ref={ref} className={cn("will-change-transform", className)}>
      {children}
    </div>
  );
}
