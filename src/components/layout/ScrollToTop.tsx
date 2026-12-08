"use client";

import { useEffect, useState } from "react";
import { yipYip } from "@/lib/jutsu";
import { cn } from "@/lib/utils";

/**
 * Back to top, Air Nomad style: the glyph is an air arrow pointing up, and
 * from deep in a page the sky bison flies the trip ("yip yip!"). Appears
 * after real scrolling; inert while hidden so it never catches focus.
 */
export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 900);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const backToTop = () => {
    // a long way up deserves a ride
    if (window.scrollY > window.innerHeight * 3) yipYip();

    // "auto" follows the page's CSS: smooth, or instant under reduced motion
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  return (
    <button
      type="button"
      aria-label="Back to top"
      inert={!visible}
      onClick={backToTop}
      className={cn(
        "group fixed bottom-5 right-4 z-40 grid size-11 cursor-pointer place-items-center rounded-full",
        "border border-line bg-surface/90 shadow-lg shadow-black/10 backdrop-blur transition-all duration-500 dark:shadow-black/40",
        "hover:-translate-y-1 hover:border-cyan/60 lg:right-12",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      )}
    >
      {/* air arrow, point up */}
      <svg viewBox="0 0 24 24" className="size-5 transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden="true">
        <path d="M12 2.5 18.5 10.5h-4.2V21h-4.6V10.5H5.5L12 2.5Z" fill="var(--cyan)" />
      </svg>

      {/* the visible tooltip is flavor; the accessible name stays "Back to top" */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute right-full mr-2 whitespace-nowrap rounded border border-line bg-surface px-2 py-1",
          "font-mono text-[11px] text-faint opacity-0 transition-opacity duration-200",
          "group-hover:opacity-100 group-focus-visible:opacity-100"
        )}
      >
        yip yip
      </span>
    </button>
  );
}
