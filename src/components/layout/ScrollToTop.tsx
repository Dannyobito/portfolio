"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/** A kunai thrown back to the top of the page. Appears after real scrolling. */
export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 900);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label="Back to top"
      title="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={cn(
        "group fixed bottom-5 right-4 z-40 grid size-11 cursor-pointer place-items-center rounded-full",
        "border border-line bg-surface/90 shadow-lg shadow-black/10 backdrop-blur transition-all duration-500 dark:shadow-black/40",
        "hover:-translate-y-1 hover:border-crimson/50 lg:right-12",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      )}
    >
      {/* kunai, point up */}
      <svg viewBox="0 0 24 24" className="size-5 transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden="true">
        <path
          d="M12 2.5 15 10c.6 1.6-.2 3.2-1.6 3.8v2.4h-2.8v-2.4C9.2 13.2 8.4 11.6 9 10L12 2.5Z"
          fill="var(--ink)"
        />
        <path d="M10.6 16.2h2.8l.4 2.2h-3.6l.4-2.2Z" fill="var(--crimson)" />
        <circle cx="12" cy="20.6" r="1.6" fill="none" stroke="var(--ink)" strokeWidth="1.4" />
      </svg>
    </button>
  );
}
