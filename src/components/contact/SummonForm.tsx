"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

const inputClasses = cn(
  "w-full rounded-lg border border-line bg-bg px-4 py-3 text-sm text-ink placeholder:text-faint/60",
  "transition-colors duration-300 hover:border-line-strong focus:border-cyan focus:outline-none"
);

/**
 * The summoning scroll. Composes a prefilled email in the visitor's own
 * mail client — no backend, no data stored, fully honest contact form.
 */
export function SummonForm() {
  const [summoned, setSummoned] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const body = String(data.get("message") ?? "").trim();
    const subject = encodeURIComponent(`Summon from ${name || "a mysterious shinobi"}`);
    const content = encodeURIComponent(`${body}\n\n— ${name}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${content}`;
    setSummoned(true);
  };

  return (
    <form onSubmit={onSubmit} className="panel p-7 [--panel-accent:var(--cyan)] sm:p-8">
      <p className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.25em] text-faint">
        summoning scroll
        <span className="kanji text-base text-crimson" aria-hidden="true">
          口寄せ
        </span>
      </p>

      <div className="mt-6 space-y-4">
        <div>
          <label htmlFor="summon-name" className="mb-1.5 block text-xs font-bold text-faint">
            Your name
          </label>
          <input
            id="summon-name"
            name="name"
            required
            autoComplete="name"
            placeholder="Uchiha… something?"
            className={inputClasses}
          />
        </div>
        <div>
          <label htmlFor="summon-message" className="mb-1.5 block text-xs font-bold text-faint">
            The mission
          </label>
          <textarea
            id="summon-message"
            name="message"
            required
            rows={5}
            placeholder="Role, project, or the hill you'll die on about anime — all valid."
            className={cn(inputClasses, "resize-y")}
          />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <Button type="submit">Perform summoning jutsu</Button>
        <p
          aria-live="polite"
          className={cn(
            "font-mono text-xs text-cyan transition-opacity duration-500",
            summoned ? "opacity-100" : "opacity-0"
          )}
        >
          ✓ scroll unrolled — your mail client has the seal
        </p>
      </div>

      <p className="mt-5 border-t border-line pt-4 font-mono text-[11px] leading-relaxed text-faint">
        This scroll opens your own mail app with everything pre-written — nothing is stored here.
        Every input is treated as hostile until proven otherwise (the cybersecurity kanji made me say it).
      </p>
    </form>
  );
}
