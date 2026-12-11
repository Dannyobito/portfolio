"use client";

import { useState } from "react";
import { site, socials } from "@/data/site";
import Link from "next/link";

/** Direct communication jutsu: socials plus a copy-email seal. */
export function Channels() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      /* clipboard blocked — the mailto link right there still works */
    }
  };

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {socials.map((s) =>
        s.label === "Email" ? (
          <button
            key={s.label}
            type="button"
            onClick={copyEmail}
            data-analytics-click="copy-email"
            className="panel group p-5 text-left transition-all duration-300 [--panel-accent:var(--cyan)] hover:-translate-y-1"
          >
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-faint">
              email
            </p>
            <p className="mt-2 truncate text-sm font-bold transition-colors group-hover:text-cyan">
              {site.email}
            </p>
            <p aria-live="polite" className="mt-1 font-mono text-xs text-cyan">
              {copied ? "✓ sealed to clipboard" : "click to copy"}
            </p>
          </button>
        ) : (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noreferrer noopener"
            className="panel group p-5 transition-all duration-300 hover:-translate-y-1"
          >
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-faint">
              {s.label}
            </p>
            <p className="mt-2 truncate text-sm font-bold transition-colors group-hover:text-crimson">
              @{s.handle}
            </p>
            <p className="mt-1 font-mono text-xs text-faint transition-transform duration-300 group-hover:translate-x-1">
              open channel →
            </p>
          </a>
        ),
      )}
      <Link
        href="/resume"
        className="panel group p-5 [--panel-accent:var(--ember)] transition-all duration-300 hover:-translate-y-1"
      >
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-faint">
          Resume
        </p>
        <p className="mt-2 truncate text-sm font-bold transition-colors group-hover:text-ember">
          the full dossier
        </p>
        <p className="mt-1 font-mono text-xs text-faint transition-transform duration-300 group-hover:translate-x-1">
          read it here →
        </p>
      </Link>
    </div>
  );
}
