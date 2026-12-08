"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/effects/Reveal";
import { cn } from "@/lib/utils";

interface Chapter {
  number: string;
  kanji: string;
  title: string;
  story: string;
  href: string;
  cta: string;
  motif: string;
  accent: string;
  panelAccent: string;
}

const chapters: Chapter[] = [
  {
    number: "02",
    kanji: "起源",
    title: "Origin Story",
    story:
      "Every shinobi has one. From the academy at Ilorin to leading dev squads in Lagos — plus the anime, the hoops and the playlists that shaped the training arc.",
    href: "/about",
    cta: "Read the origin",
    motif: "bg-seigaiha",
    accent: "text-crimson",
    panelAccent: "[--panel-accent:var(--crimson)]",
  },
  {
    number: "03",
    kanji: "術",
    title: "The Arsenal",
    story:
      "Every discipline, channeled through the character who mastered it. Shadow-clone components, emotional state management, copy-ninja version control.",
    href: "/skills",
    cta: "Open the arsenal",
    motif: "bg-dots",
    accent: "text-cyan",
    panelAccent: "[--panel-accent:var(--cyan)]",
  },
  {
    number: "04",
    kanji: "任務",
    title: "Missions",
    story:
      "Ranked S to B: a multi-tenant real-estate platform, a crypto wallet's ledger, an AI sales bot, national tax portals, and the squads that shipped them. Every dossier declassified.",
    href: "/projects",
    cta: "Browse missions",
    motif: "bg-scanlines",
    accent: "text-ember",
    panelAccent: "[--panel-accent:var(--ember)]",
  },
  {
    number: "05",
    kanji: "召喚",
    title: "Send a Summon",
    story:
      "The summoning scroll is open. Recruiting for your squad, plotting a product, or just want to argue about the best Naruto arc — the seal answers.",
    href: "/contact",
    cta: "Perform the summon",
    motif: "bg-court",
    accent: "text-gold",
    panelAccent: "[--panel-accent:var(--gold)]",
  },
];

function ChapterCard({ chapter }: { chapter: Chapter }) {
  return (
    <Link
      href={chapter.href}
      className={cn(
        "panel group flex h-105 w-[min(78vw,400px)] shrink-0 flex-col justify-between overflow-hidden p-7",
        "transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-black/10 dark:hover:shadow-black/40",
        chapter.motif,
        chapter.panelAccent
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "kanji absolute -right-4 -top-6 select-none text-[9rem] leading-none opacity-[0.07]",
          "transition-transform duration-700 group-hover:scale-110 group-hover:opacity-[0.12]"
        )}
      >
        {chapter.kanji}
      </span>
      <div>
        <p className="font-mono text-xs tracking-[0.3em] text-faint">CHAPTER {chapter.number}</p>
        <h3 className={cn("mt-3 text-3xl font-black tracking-tight", chapter.accent)}>
          {chapter.title}
        </h3>
        <p className="mt-4 max-w-xs text-sm leading-relaxed text-faint">{chapter.story}</p>
      </div>
      <p className="inline-flex items-center gap-2 text-sm font-bold">
        {chapter.cta}
        <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1.5">
          →
        </span>
      </p>
    </Link>
  );
}

/**
 * The table of contents, told sideways: the section pins and the chapter cards
 * scrub horizontally with scroll, on every screen size. The row layout only
 * exists while the pin runs (`data-scrub` on the section) — with reduced motion
 * or without JavaScript the cards stack, so none is ever cut off.
 */
export function Chapters() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          desktop: "(min-width: 1024px)",
          motion: "(prefers-reduced-motion: no-preference)",
        },
        (context) => {
          const track = trackRef.current;
          const section = sectionRef.current;
          const { desktop, motion } = context.conditions ?? {};

          if (!track || !section || !motion) return;

          section.dataset.scrub = "";

          // Travel until the last card lands flush with the content column's
          // right edge — measured against the track's own column, not the
          // full-width section, which is wider on large screens.
          const distance = () => Math.max(0, track.scrollWidth - track.clientWidth);

          if (distance() === 0) {
            delete section.dataset.scrub;
            return;
          }

          gsap.to(track, {
            x: () => -distance(),
            ease: "none",
            scrollTrigger: {
              // Desktop pins the whole section at the top. On phones the section
              // is taller than the screen, so pin once the cards are centred.
              trigger: desktop ? section : track,
              start: desktop ? "top top" : "center center",
              end: () => `+=${distance()}`,
              pin: section,
              anticipatePin: 1,
              scrub: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                if (progressRef.current) {
                  progressRef.current.style.transform = `scaleX(${self.progress})`;
                }
              },
            },
          });

          return () => {
            delete section.dataset.scrub;
          };
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="group relative overflow-hidden border-y border-line bg-bg-deep">
      <div className="mx-auto flex min-h-svh max-w-6xl flex-col justify-center px-6 py-24">
        <SectionHeading
          chapter="目次"
          eyebrow="table of contents"
          title="One story, five chapters."
          lead="This portfolio reads like a season. Scroll through the arcs — or skip straight to the one you came for."
        />

        {/* pinned: horizontal scrub track / otherwise: vertical stack */}
        <div
          ref={trackRef}
          className="mt-14 flex flex-col gap-6 will-change-transform group-data-scrub:flex-row lg:gap-8"
        >
          {chapters.map((c) => (
            <Reveal key={c.href} className="shrink-0 group-data-scrub:transform-none!">
              <ChapterCard chapter={c} />
            </Reveal>
          ))}
        </div>

        {/* progress rail (only while pinned) */}
        <div className="mt-12 hidden h-px w-full bg-line group-data-scrub:block" aria-hidden="true">
          <div ref={progressRef} className="h-px origin-left scale-x-0 bg-crimson" />
        </div>
      </div>
    </section>
  );
}
