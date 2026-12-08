"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * A number that counts to its value when scrolled into view — up from zero
 * by default, or down from `from` (a shot clock running out). The prefix
 * only appears once the count lands, so "<1 s" never reads as "<0 s".
 * The server renders the final value (no-JS readers get the real number);
 * the start value is swapped in at mount, usually while still off screen,
 * so it never visibly snaps back when the count begins.
 */
export function CountUp({
  value,
  from = 0,
  prefix = "",
  suffix = "",
  className,
}: {
  value: number;
  from?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const counter = { n: from };
      const render = () => {
        const landed = counter.n === value;
        el.textContent = `${landed ? prefix : ""}${counter.n}${suffix}`;
      };

      render();
      gsap.to(counter, {
        n: value,
        duration: 1.6,
        ease: "power2.out",
        snap: { n: 1 },
        onUpdate: render,
        scrollTrigger: { trigger: el, start: "top 88%" },
      });
    },
    { scope: ref }
  );

  return (
    <span ref={ref} className={className}>
      {prefix}
      {value}
      {suffix}
    </span>
  );
}
