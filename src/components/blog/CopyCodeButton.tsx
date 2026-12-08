"use client";

import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

/** Copies the code block it sits in. */
export function CopyCodeButton({ className }: { className?: string }) {
  const ref = useRef<HTMLButtonElement>(null);
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    const code = ref.current?.closest("figure")?.querySelector("pre")?.innerText;

    if (!code) return;

    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked — the code is still selectable */
    }
  };

  return (
    <button
      ref={ref}
      type="button"
      onClick={copy}
      className={cn(
        "rounded border border-line px-2 py-0.5 font-mono text-xs text-faint transition-colors",
        "hover:border-line-strong hover:text-ink",
        className
      )}
    >
      <span aria-live="polite">{copied ? "copied ✓" : "copy"}</span>
    </button>
  );
}
