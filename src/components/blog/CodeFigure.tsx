import type { ComponentProps } from "react";
import { CopyCodeButton } from "./CopyCodeButton";

/**
 * A highlighted code block in the site's terminal chrome. rehype-pretty-code
 * hands over `<figure>` with an optional title `<figcaption>` and the `<pre>`;
 * CSS lifts the title into the window bar (see .code-figure).
 */
export function CodeFigure({ children, ...props }: ComponentProps<"figure">) {
  return (
    <figure
      {...props}
      className="code-figure relative overflow-hidden rounded-xl border border-line bg-surface shadow-xl shadow-black/5 dark:shadow-black/30"
    >
      <div className="flex h-10 items-center gap-2 border-b border-line bg-bg-deep px-4">
        <span className="size-2.5 rounded-full bg-crimson/80" aria-hidden="true" />
        <span className="size-2.5 rounded-full bg-gold/80" aria-hidden="true" />
        <span className="size-2.5 rounded-full bg-cyan/80" aria-hidden="true" />
        <CopyCodeButton className="ml-auto" />
      </div>
      {children}
    </figure>
  );
}
