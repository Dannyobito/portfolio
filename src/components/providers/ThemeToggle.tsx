"use client";

import { useTheme } from "./ThemeProvider";
import { cn } from "@/lib/utils";

/**
 * Day/night toggle — a rising sun for Washi mode, a crescent for Night Ops.
 * The two icons rotate through each other like a day passing. Which icon
 * shows is decided by CSS from <html data-theme>, not React state, so the
 * right one is painted before hydration (no flip on load).
 */
export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      title={isDark ? "Day mission" : "Night ops"}
      className={cn(
        "group relative grid size-9 place-items-center overflow-hidden rounded-full border border-line cursor-pointer",
        "text-ink transition-colors duration-300 hover:border-line-strong hover:bg-surface",
        className
      )}
    >
      {/* sun — the red sun of a washi print */}
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className={cn(
          "absolute size-5 transition-all duration-500 ease-out",
          "translate-y-0 rotate-0 opacity-100",
          "dark:translate-y-6 dark:rotate-90 dark:opacity-0"
        )}
      >
        <circle cx="12" cy="12" r="5" fill="var(--crimson)" />
        <g stroke="var(--crimson)" strokeWidth="1.6" strokeLinecap="round">
          <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.5 1.5M17.2 17.2l1.5 1.5M18.7 5.3l-1.5 1.5M6.8 17.2l-1.5 1.5" />
        </g>
      </svg>
      {/* moon + a tiny shuriken star */}
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className={cn(
          "absolute size-5 transition-all duration-500 ease-out",
          "-translate-y-6 -rotate-90 opacity-0",
          "dark:translate-y-0 dark:rotate-0 dark:opacity-100"
        )}
      >
        <path
          d="M20 13.2A8 8 0 0 1 10.8 4a8 8 0 1 0 9.2 9.2Z"
          fill="none"
          stroke="var(--cyan)"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M17.5 4.5l.6 1.6 1.6.6-1.6.6-.6 1.6-.6-1.6-1.6-.6 1.6-.6.6-1.6Z"
          fill="var(--gold)"
          className="origin-[17.5px_7.3px] transition-transform duration-700 group-hover:rotate-180"
        />
      </svg>
    </button>
  );
}
