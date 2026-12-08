"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

export interface TerminalLine {
  /** Command typed after the prompt. */
  cmd: string;
  /** Output printed instantly once the command finishes typing. */
  out?: string[];
}

/**
 * A terminal window that types its commands when scrolled into view.
 * The cybersecurity thread that runs through the whole site. Every line is
 * laid out from the start and only hidden until it's typed, so the window
 * never grows (and shifts its neighbours) while the session plays.
 */
export function Terminal({
  lines,
  title = "obito@hidden-leaf:~",
  className,
}: {
  lines: TerminalLine[];
  title?: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [typed, setTyped] = useState<{ line: number; chars: number }>({ line: 0, chars: 0 });
  const started = useRef(false);
  // reduced motion: skip the typing act and print the whole session
  const progress = reduced ? { line: lines.length, chars: 0 } : typed;

  useEffect(() => {
    if (reduced) return;
    const el = ref.current;
    if (!el) return;
    let timer: ReturnType<typeof setInterval>;

    const run = () => {
      let line = 0;
      let chars = 0;
      timer = setInterval(() => {
        if (line >= lines.length) {
          clearInterval(timer);
          return;
        }
        chars += 1;
        if (chars > lines[line].cmd.length) {
          line += 1;
          chars = 0;
        }
        setTyped({ line, chars });
      }, 34);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
          run();
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      clearInterval(timer);
    };
  }, [lines, reduced]);

  return (
    <div
      ref={ref}
      className={cn(
        "overflow-hidden rounded-xl border border-line bg-surface shadow-xl shadow-black/5 dark:shadow-black/30",
        className
      )}
    >
      <div className="flex items-center gap-2 border-b border-line bg-bg-deep px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-crimson/80" aria-hidden="true" />
        <span className="size-2.5 rounded-full bg-gold/80" aria-hidden="true" />
        <span className="size-2.5 rounded-full bg-cyan/80" aria-hidden="true" />
        <span className="ml-2 font-mono text-xs text-faint">{title}</span>
      </div>
      <div className="space-y-2 px-4 py-4 font-mono text-[13px] leading-relaxed sm:px-5">
        {lines.map((l, i) => {
          const isDone = i < progress.line;
          const isTyping = i === progress.line;
          const typedCmd = isDone ? l.cmd : isTyping ? l.cmd.slice(0, progress.chars) : "";
          const pendingCmd = l.cmd.slice(typedCmd.length);

          return (
            <div key={i} className={cn(!isDone && !isTyping && "invisible")}>
              <p className="text-ink">
                <span className="mr-2 select-none text-crimson">❯</span>
                {typedCmd}
                {isTyping && <span className="animate-caret ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-cyan" />}
                {pendingCmd && <span className="invisible">{pendingCmd}</span>}
              </p>
              {l.out?.map((o, j) => (
                <p key={j} className={cn("pl-6 text-faint", !isDone && "invisible")}>
                  {o}
                </p>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
