"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { castShadowClones } from "@/lib/jutsu";
import { createSealMatcher } from "@/lib/seal-sequence";
import type { PaletteEntry } from "@/types";

/* The palette UI isn't in the first-load bundle; it loads on first ⌘K. */
const CommandPalette = dynamic(() => import("./CommandPalette"), { ssr: false });

function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;

  return target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName);
}

let greeted = false;

/** For the devs who open DevTools on a portfolio (all of us). */
function greetDevs() {
  if (greeted) return;
  greeted = true;

  console.info(
    "%c<Obito/>%c\n\nYou opened the console — respect.\n· ⌘K / Ctrl+K opens the jutsu scroll.\n· The preloader's five seals, typed in order, do something.\n\nSource of truth for the jokes: dannyobito05@gmail.com",
    "font: 900 20px system-ui; color: #e8544e",
    "font: 12px ui-monospace, monospace"
  );
}

/**
 * Global keyboard layer: ⌘K / Ctrl+K toggles the command palette, and
 * typing the hand seals (t s r m b) outside form fields casts shadow clones.
 * Focus returns to wherever it was when the palette closes.
 */
export function CommandPaletteHost({ entries }: { entries: PaletteEntry[] }) {
  const [open, setOpen] = useState(false);
  const openRef = useRef(false);
  const returnFocus = useRef<HTMLElement | null>(null);

  const show = () => {
    returnFocus.current = document.activeElement as HTMLElement | null;
    openRef.current = true;
    setOpen(true);
  };

  const hide = () => {
    openRef.current = false;
    setOpen(false);
    returnFocus.current?.focus?.();
  };

  useEffect(() => {
    greetDevs();

    const matchSeal = createSealMatcher();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        if (openRef.current) hide();
        else show();
        return;
      }

      if (isTypingTarget(event.target) || event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key.length === 1 && matchSeal(event.key, event.timeStamp)) castShadowClones();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  if (!open) return null;

  return <CommandPalette entries={entries} onClose={hide} />;
}
