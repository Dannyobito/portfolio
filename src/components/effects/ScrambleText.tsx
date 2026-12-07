"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

const GLYPHS = "アイウエオカキクケコサシスセソタチツテト01</>{}#$_";

interface ScrambleTextProps {
  text: string;
  className?: string;
  /** ms per decode step; lower = faster. */
  speed?: number;
  /** Start scrambled and decode when scrolled into view. */
  as?: "span" | "p" | "h1" | "h2" | "h3";
}

/**
 * Cyber decrypt effect: characters cycle through katakana/code glyphs and
 * resolve left-to-right once the element enters the viewport.
 */
export function ScrambleText({ text, className, speed = 28, as: Tag = "span" }: ScrambleTextProps) {
  const ref = useRef<HTMLElement>(null);
  const [display, setDisplay] = useState(text);
  const reduced = useReducedMotion();
  const played = useRef(false);

  useEffect(() => {
    if (reduced) return;
    const el = ref.current;
    if (!el) return;

    let interval: ReturnType<typeof setInterval>;
    const run = () => {
      let step = 0;
      const total = text.length;
      interval = setInterval(() => {
        step += 1;
        setDisplay(
          text
            .split("")
            .map((ch, i) => {
              if (ch === " " || i < step) return ch;
              return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
            })
            .join("")
        );
        if (step >= total) clearInterval(interval);
      }, speed);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !played.current) {
          played.current = true;
          run();
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      clearInterval(interval);
    };
  }, [text, speed, reduced]);

  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Tag ref={ref as any} className={cn(className)} aria-label={text}>
      {reduced ? text : display}
    </Tag>
  );
}
