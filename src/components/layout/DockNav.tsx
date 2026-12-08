"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navItems } from "@/data/site";
import { cn } from "@/lib/utils";
import { SharinganMark } from "@/components/logo/SharinganMark";
import { ThemeToggle } from "@/components/providers/ThemeToggle";
import type { NavItem } from "@/types";

/** Hand-drawn line icons, one per destination. */
function NavIcon({ icon }: { icon: NavItem["icon"] }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  } as const;
  switch (icon) {
    case "torii": // home — a torii gate
      return (
        <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true" {...common}>
          <path d="M3 6.5c6-1.8 12-1.8 18 0M4.5 6.2 5 10.5m14.5-4.3-.5 4.3M4 10.5h16M6.5 10.5 6 20m12.5-9.5.5 9.5" />
        </svg>
      );
    case "scroll": // about — an unrolling scroll
      return (
        <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true" {...common}>
          <path d="M7 4.5h10.5a2 2 0 0 1 2 2V17M7 4.5a2 2 0 0 0-2 2V17m2-12.5a2 2 0 0 1 2 2v11a2 2 0 1 1-4 0V17m12.5 2.5H9M19.5 17a2.5 2.5 0 0 1 0 5H9" />
          <path d="M10.5 9h6m-6 3.5h4.5" />
        </svg>
      );
    case "shuriken": // skills — a four-point shuriken
      return (
        <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true" {...common}>
          <path d="M12 2.5c1.2 3.4 2.4 5.4 4.2 5.3 3.4-1.2 5.3.1 5.3 4.2-3.4 1.2-5.4 2.4-5.3 4.2 1.2 3.4-.1 5.3-4.2 5.3-1.2-3.4-2.4-5.4-4.2-5.3-3.4 1.2-5.3-.1-5.3-4.2 3.4-1.2 5.4-2.4 5.3-4.2-1.2-3.4.1-5.3 4.2-5.3Z" />
          <circle cx="12" cy="12" r="2" />
        </svg>
      );
    case "missions": // projects — a mission dossier
      return (
        <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true" {...common}>
          <path d="M3.5 7.5v11a1.5 1.5 0 0 0 1.5 1.5h14a1.5 1.5 0 0 0 1.5-1.5v-9A1.5 1.5 0 0 0 19 8h-8L9 5.5H5a1.5 1.5 0 0 0-1.5 2Z" />
          <path d="M8 13.5h8M8 16.5h5" />
        </svg>
      );
    case "shadow": // blog — a crescent moon over the shadows, three motes of light
      return (
        <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true" {...common}>
          <path d="M15.5 3.8a8.2 8.2 0 1 0 4.7 12.6A6.6 6.6 0 0 1 15.5 3.8Z" />
          <circle cx="18.2" cy="5.2" r="0.9" fill="currentColor" stroke="none" />
          <circle cx="20.6" cy="9.4" r="0.7" fill="currentColor" stroke="none" />
          <circle cx="16" cy="10" r="0.6" fill="currentColor" stroke="none" />
        </svg>
      );
    case "summon": // contact — a summoning seal
      return (
        <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true" {...common}>
          <circle cx="12" cy="12" r="8.5" />
          <path d="M12 5.5 17.6 15H6.4L12 5.5Z" />
          <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
        </svg>
      );
  }
}

/** A nav item owns its route and everything nested under it (e.g. case files under /projects). */
function ownsRoute(href: string, pathname: string) {
  if (href === "/") return pathname === "/";

  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Mac-dock style navbar. Floats free of the edge at rest, snaps tight with
 * blur once scrolling starts. One ink pill glides behind the active page;
 * items magnify near the pointer on desktop. Labels stay plain; each item's
 * themed `hint` appears as a tooltip on hover or keyboard focus.
 */
export function DockNav() {
  const pathname = usePathname();
  const [stuck, setStuck] = useState(false);
  const dockRef = useRef<HTMLElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const itemRefs = useRef<Array<HTMLAnchorElement | null>>([]);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* The ink pill glides to whichever item owns the current route. */
  useEffect(() => {
    const move = () => {
      const pill = pillRef.current;
      if (!pill) return;
      const idx = navItems.findIndex((n) => ownsRoute(n.href, pathname));
      const target = idx >= 0 ? itemRefs.current[idx] : null;
      if (!target) {
        pill.style.opacity = "0";
        return;
      }
      pill.style.opacity = "1";
      pill.style.left = `${target.offsetLeft}px`;
      pill.style.top = `${target.offsetTop}px`;
      pill.style.width = `${target.offsetWidth}px`;
      pill.style.height = `${target.offsetHeight}px`;
    };
    // measure after layout settles (fonts can shift label widths)
    const raf = requestAnimationFrame(move);
    window.addEventListener("resize", move);
    document.fonts?.ready.then(move).catch(() => {});
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", move);
    };
  }, [pathname]);

  /* Dock magnification — subtle, fine pointers only. */
  useEffect(() => {
    const dock = dockRef.current;
    if (!dock) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const relax = () => {
      itemRefs.current.forEach((el) => {
        if (el) el.style.transform = "";
      });
    };
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        itemRefs.current.forEach((el) => {
          if (!el) return;
          const rect = el.getBoundingClientRect();
          const dist = Math.abs(e.clientX - (rect.left + rect.width / 2));
          const scale = Math.max(1, 1.16 - dist / 260);
          const lift = Math.max(0, (scale - 1) * 9);
          el.style.transform = `translateY(-${lift}px) scale(${scale})`;
        });
      });
    };
    const onLeave = () => {
      cancelAnimationFrame(raf);
      relax();
    };
    dock.addEventListener("pointermove", onMove);
    dock.addEventListener("pointerleave", onLeave);
    return () => {
      dock.removeEventListener("pointermove", onMove);
      dock.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center">
      <a
        href="#content"
        className="pointer-events-auto absolute left-2 top-2 -translate-y-16 rounded-md bg-surface px-3 py-2 font-mono text-xs text-ink transition-transform focus-visible:translate-y-0"
      >
        Skip to content
      </a>
      <nav
        ref={dockRef}
        aria-label="Primary"
        className={cn(
          "pointer-events-auto relative flex items-center gap-0.5 rounded-full border px-1.5 py-1.5 transition-all duration-500 min-[380px]:px-2 sm:px-2.5",
          stuck
            ? "mt-2 border-line-strong bg-surface/85 shadow-lg shadow-black/10 backdrop-blur-xl dark:shadow-black/40"
            : "mt-4 border-line bg-surface/60 backdrop-blur-md sm:mt-6"
        )}
      >
        <Link
          href="/"
          aria-label="Obito — home"
          className="group mr-0.5 grid size-9 place-items-center rounded-full"
        >
          <SharinganMark className="size-5 transition-transform duration-700 ease-out group-hover:rotate-240 group-hover:scale-110" />
        </Link>

        {/* the ink pill — positioned by the effect above */}
        <span
          ref={pillRef}
          aria-hidden="true"
          className="absolute rounded-full bg-bg-deep opacity-0 transition-all duration-400 ease-[cubic-bezier(0.3,1.2,0.4,1)]"
        />

        {navItems.map((item, i) => {
          const active = ownsRoute(item.href, pathname);
          return (
            <Link
              key={item.href}
              href={item.href}
              ref={(el) => {
                itemRefs.current[i] = el;
              }}
              aria-current={active ? "page" : undefined}
              className={cn(
                // six items must fit a 320px phone: tighter padding on the narrowest screens
                "group/item relative flex items-center gap-1.5 rounded-full px-1.5 py-2 min-[380px]:px-2.5 sm:px-3",
                "origin-bottom transition-colors duration-300 will-change-transform",
                active ? "text-crimson" : "text-faint hover:text-ink"
              )}
            >
              <NavIcon icon={item.icon} />
              {/* icon-only on small screens, but the name is always announced */}
              <span className="sr-only text-sm font-bold tracking-wide md:not-sr-only">{item.label}</span>
              {/* themed flavor line — decoration, the label above is what's announced */}
              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute left-1/2 top-full mt-2.5 hidden -translate-x-1/2 -translate-y-1 whitespace-nowrap md:block",
                  "rounded border border-line bg-surface px-2 py-1 font-mono text-[11px] text-faint shadow-sm",
                  "opacity-0 transition-all duration-200",
                  "group-hover/item:translate-y-0 group-hover/item:opacity-100",
                  "group-focus-visible/item:translate-y-0 group-focus-visible/item:opacity-100"
                )}
              >
                {item.hint}
              </span>
            </Link>
          );
        })}

        <ThemeToggle className="ml-0.5 cursor-pointer border-none" />
      </nav>
    </div>
  );
}
