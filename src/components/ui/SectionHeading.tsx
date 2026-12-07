import { Reveal } from "@/components/effects/Reveal";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  /** Kanji chapter seal, e.g. "第二章". */
  chapter?: string;
  eyebrow: string;
  title: string;
  lead?: string;
  align?: "left" | "center";
  className?: string;
}

/** Consistent section opener: mono eyebrow with chapter seal, display title, optional lead. */
export function SectionHeading({
  chapter,
  eyebrow,
  title,
  lead,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}
      stagger={0.12}
    >
      <p className="mb-3 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-faint">
        {chapter && <span className="kanji text-crimson normal-case tracking-normal">{chapter}</span>}
        <span className={cn("h-px w-8 bg-line-strong", align === "center" && "hidden")} aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className="text-balance text-3xl font-black leading-[1.05] tracking-tight sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {lead && (
        <p className={cn("mt-5 max-w-xl text-pretty leading-relaxed text-faint", align === "center" && "mx-auto")}>
          {lead}
        </p>
      )}
    </Reveal>
  );
}
