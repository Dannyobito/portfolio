import Link from "next/link";
import { skillArchetypes } from "@/data/skills";
import { getProject } from "@/data/projects";
import { Reveal } from "@/components/effects/Reveal";
import { MobMeter } from "./MobMeter";
import { cn } from "@/lib/utils";
import type { CharacterLine, SkillArchetype } from "@/types";

const accent: Record<string, { text: string; panel: string; spine: string }> = {
  crimson: {
    text: "text-crimson",
    panel: "[--panel-accent:var(--crimson)]",
    spine: "group-hover:text-crimson",
  },
  cyan: { text: "text-cyan", panel: "[--panel-accent:var(--cyan)]", spine: "group-hover:text-cyan" },
  ember: {
    text: "text-ember",
    panel: "[--panel-accent:var(--ember)]",
    spine: "group-hover:text-ember",
  },
  gold: { text: "text-gold", panel: "[--panel-accent:var(--gold)]", spine: "group-hover:text-gold" },
};

/**
 * A canon line is quoted in 「」 with where it's from; a quip is ours, so it
 * reads as an aside in the character's voice — never passed off as canon.
 */
function CharacterSays({
  line,
  character,
  accentText,
}: {
  line: CharacterLine;
  character: string;
  accentText: string;
}) {
  const firstName = character.split(" ")[0];

  if (line.kind === "quip") {
    return (
      <figure className="mt-4 border-t border-line pt-3">
        <blockquote className="text-sm italic leading-snug text-ink">“{line.text}”</blockquote>
        <figcaption className="mt-1 font-mono text-xs text-faint">— {firstName}, probably</figcaption>
      </figure>
    );
  }

  return (
    <figure className="mt-4 border-t border-line pt-3">
      <blockquote className="text-sm font-bold leading-snug">
        <span className={cn("kanji", accentText)} aria-hidden="true">
          「
        </span>
        {line.text}
        <span className={cn("kanji", accentText)} aria-hidden="true">
          」
        </span>
      </blockquote>
      <figcaption className="mt-1 font-mono text-xs text-faint">
        — {firstName}, <cite className="not-italic">{line.source}</cite>
      </figcaption>
    </figure>
  );
}

const strongestRecord = Math.max(...skillArchetypes.map((a) => a.evidence.length));

function ArchetypeCard({ a, index }: { a: SkillArchetype; index: number }) {
  const ac = accent[a.accent];
  const missions = a.evidence.flatMap((slug) => {
    const project = getProject(slug);

    return project ? [project] : [];
  });
  return (
    <article
      className={cn(
        "panel group flex h-full transition-all duration-500 hover:-translate-y-1.5",
        "hover:shadow-xl hover:shadow-black/5 dark:hover:shadow-black/30",
        ac.panel
      )}
    >
      {/* vertical spine — the character owns the edge of the file */}
      <div className="flex w-10 shrink-0 flex-col items-center justify-between border-r border-line py-4">
        <span
          className={cn(
            "v-text eyebrow transition-colors duration-500",
            ac.spine
          )}
        >
          {a.character}
        </span>
        <span
          aria-hidden="true"
          className={cn(
            "size-2 rotate-45 border border-line-strong transition-all duration-500",
            "group-hover:rotate-[135deg] group-hover:border-transparent",
            a.accent === "crimson" && "group-hover:bg-crimson",
            a.accent === "cyan" && "group-hover:bg-cyan",
            a.accent === "ember" && "group-hover:bg-ember",
            a.accent === "gold" && "group-hover:bg-gold"
          )}
        />
      </div>

      <div className="relative flex flex-1 flex-col p-5">
        {/* ghost file number */}
        <span
          aria-hidden="true"
          className="text-outline pointer-events-none absolute -top-1 right-2 select-none font-mono text-6xl font-black"
        >
          {String(index + 1).padStart(2, "0")}
        </span>

        <p className="eyebrow">{a.anime}</p>
        <h3 className="mt-2 pr-12 text-xl font-black leading-tight tracking-tight">{a.jutsu}</h3>
        <p className={cn("mt-0.5 text-sm font-bold", ac.text)}>{a.discipline}</p>

        <div className="mt-4">
          <MobMeter value={missions.length} max={strongestRecord} accent={a.accent} />
        </div>

        {/* the field record — which missions this jutsu was used on */}
        <p className="mt-2 font-mono text-xs leading-relaxed text-faint">
          <span className={ac.text}>field record:</span>{" "}
          {missions.map((m, i) => (
            <span key={m.slug}>
              <Link
                href={m.caseFile ? `/projects/${m.slug}` : "/projects"}
                className="underline decoration-line underline-offset-2 transition-colors hover:text-ink"
              >
                {m.title}
              </Link>
              {i < missions.length - 1 && <span aria-hidden="true"> · </span>}
            </span>
          ))}
        </p>

        {/* skill tokens — a jutsu list, not a chip salad */}
        <p className="mt-4 font-mono text-xs leading-relaxed text-faint">
          {a.skills.map((s, i) => (
            <span key={s}>
              <span className="transition-colors duration-300 hover:text-ink">{s}</span>
              {i < a.skills.length - 1 && <span aria-hidden="true"> ⁄ </span>}
            </span>
          ))}
        </p>

        <p className="mt-4 flex-1 text-sm leading-relaxed text-faint">{a.rationale}</p>

        {/* the character gets the last word */}
        <CharacterSays line={a.line} character={a.character} accentText={ac.text} />
      </div>
    </article>
  );
}

/** The full jutsu library, one character file per discipline. */
export function ArchetypeGrid() {
  return (
    <section className="bg-dots relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" stagger={0.07}>
          {skillArchetypes.map((a, i) => (
            <ArchetypeCard key={a.id} a={a} index={i} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
