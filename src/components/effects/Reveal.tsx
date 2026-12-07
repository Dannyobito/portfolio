"use client";

import { Children, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  /** Extra delay before the entrance, in seconds (snapped to a class). */
  delay?: number;
  /** Reveal direct children one by one instead of the block at once. */
  stagger?: number;
  once?: boolean;
}

/* Static class names so Tailwind can compile them; index-capped stagger. */
const staggerDelays = [
  "delay-0",
  "delay-[70ms]",
  "delay-[140ms]",
  "delay-[210ms]",
  "delay-[280ms]",
  "delay-[350ms]",
  "delay-[420ms]",
  "delay-[490ms]",
  "delay-[560ms]",
  "delay-[630ms]",
  "delay-[700ms]",
  "delay-[770ms]",
];

const baseDelay = (d: number) =>
  d <= 0 ? "" : d <= 0.12 ? "delay-100" : d <= 0.22 ? "delay-200" : "delay-300";

/**
 * Scroll entrance built on IntersectionObserver + CSS transitions — no
 * animation runtime involved, so content can never be stranded hidden.
 * Hidden states only apply once the `js` class exists on <html> (set by the
 * theme init script), so the site is fully readable without JavaScript.
 */
export function Reveal({ children, className, delay = 0, stagger, once = true }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShown(true);
            if (once) io.disconnect();
          } else if (!once) {
            setShown(false);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [once]);

  if (stagger !== undefined) {
    return (
      <div ref={ref} className={cn(className)}>
        {Children.map(children, (child, i) => (
          <div
            className={cn(
              "reveal-item",
              staggerDelays[Math.min(i, staggerDelays.length - 1)],
              shown && "is-in"
            )}
          >
            {child}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div ref={ref} className={cn("reveal-item", baseDelay(delay), shown && "is-in", className)}>
      {children}
    </div>
  );
}
