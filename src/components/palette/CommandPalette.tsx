"use client";

import { useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useTheme } from "@/components/providers/ThemeProvider";
import { site } from "@/data/site";
import { rankMatches } from "@/lib/fuzzy";
import { castShadowClones, flyingRaijin } from "@/lib/jutsu";
import { cn } from "@/lib/utils";
import type { PaletteEntry } from "@/types";

type Item =
  | (PaletteEntry & { kind: "link" })
  | { kind: "action"; group: "Actions"; label: string; hint?: string; run: () => void };

/**
 * The jutsu scroll: a ⌘K / Ctrl+K command palette. A native modal <dialog>
 * provides the focus trap, inert page and Esc; the input and list follow the
 * ARIA combobox pattern (↑ ↓ to move, Enter to go). Loaded on first open.
 */
export default function CommandPalette({ entries, onClose }: { entries: PaletteEntry[]; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const router = useRouter();
  const { toggleTheme } = useTheme();
  const listId = useId();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  const items = useMemo<Item[]>(() => {
    const actions: Item[] = [
      { kind: "action", group: "Actions", label: "Toggle light / dark theme", run: toggleTheme },
      {
        kind: "action",
        group: "Actions",
        label: "Copy email address",
        hint: site.email,
        run: () => void navigator.clipboard?.writeText(site.email).catch(() => {}),
      },
      {
        kind: "action",
        group: "Actions",
        label: "Download résumé (PDF)",
        run: () => window.location.assign("/resume.pdf"),
      },
      { kind: "action", group: "Actions", label: "Kage Bunshin no Jutsu", hint: "shadow clones", run: castShadowClones },
      {
        kind: "action",
        group: "Actions",
        label: "Flying Raijin",
        hint: "back to the top, kunai first",
        run: () => {
          window.scrollTo({ top: 0 });
          flyingRaijin();
        },
      },
    ];

    const links: Item[] = entries.map((entry) => ({ ...entry, kind: "link" }));

    return rankMatches(query, [...links, ...actions], (item) => `${item.label} ${item.hint ?? ""}`);
  }, [entries, query, toggleTheme]);

  const run = (item: Item | undefined) => {
    if (!item) return;

    dialogRef.current?.close();
    if (item.kind === "link") router.push(item.href);
    else item.run();
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((i) => Math.min(i + 1, items.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (event.key === "Enter") {
      event.preventDefault();
      run(items[active]);
    }
  };

  // keep the highlighted option in view while arrowing through a long list
  useEffect(() => {
    document.getElementById(`${listId}-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [active, listId]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => {
        // a click on the backdrop (the dialog element itself) dismisses it
        if (event.target === dialogRef.current) dialogRef.current.close();
      }}
      aria-label="Command palette"
      className={cn(
        "m-0 mx-auto mt-[12vh] w-[min(92vw,36rem)] max-w-none bg-transparent p-0 text-ink",
        "backdrop:bg-black/45 backdrop:backdrop-blur-sm"
      )}
    >
      <div className="border border-line-strong bg-surface shadow-2xl shadow-black/30">
        {/* the scroll's top rod */}
        <div className="flex items-center justify-between border-b border-line bg-bg-deep px-4 py-2">
          <span className="eyebrow">jutsu scroll</span>
          <kbd className="font-mono text-xs text-faint">esc</kbd>
        </div>

        <input
          autoFocus
          role="combobox"
          aria-expanded="true"
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={items[active] ? `${listId}-${active}` : undefined}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActive(0);
          }}
          onKeyDown={onKeyDown}
          placeholder="Search pages, projects, posts…"
          className="w-full border-b border-line bg-transparent px-4 py-3.5 text-base outline-none placeholder:text-faint"
        />

        <ul id={listId} role="listbox" aria-label="Results" className="max-h-[50vh] overflow-y-auto py-2">
          {items.length === 0 && <li className="px-4 py-6 text-center font-mono text-sm text-faint">No such jutsu.</li>}
          {items.map((item, i) => {
            const startsGroup = i === 0 || items[i - 1].group !== item.group;

            return (
              <li key={`${item.group}-${item.label}`} role="presentation">
                {startsGroup && (
                  <p className="eyebrow px-4 pb-1 pt-3" aria-hidden="true">
                    {item.group}
                  </p>
                )}
                <div
                  id={`${listId}-${i}`}
                  role="option"
                  aria-selected={i === active}
                  onMouseMove={() => setActive(i)}
                  onClick={() => run(item)}
                  className={cn(
                    "mx-2 flex cursor-pointer items-baseline justify-between gap-4 rounded px-3 py-2 text-sm",
                    i === active ? "bg-bg-deep text-ink" : "text-faint"
                  )}
                >
                  <span className={cn("font-bold", i === active && "text-crimson")}>{item.label}</span>
                  {item.hint && <span className="truncate font-mono text-xs text-faint">{item.hint}</span>}
                </div>
              </li>
            );
          })}
        </ul>

        {/* bottom rod */}
        <div className="flex gap-4 border-t border-line bg-bg-deep px-4 py-2 font-mono text-xs text-faint" aria-hidden="true">
          <span>↑↓ move</span>
          <span>↵ go</span>
        </div>
      </div>
    </dialog>
  );
}
