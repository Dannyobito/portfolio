import { Marquee } from "@/components/effects/Marquee";
import { toolbelt } from "@/data/skills";

/** Tiny inline glyphs for the interest marquee. */
function Shuriken() {
  return (
    <svg viewBox="0 0 24 24" className="size-4 animate-spin-slow text-crimson" aria-hidden="true" fill="currentColor">
      <path d="M12 2.5c1.2 3.4 2.4 5.4 4.2 5.3 3.4-1.2 5.3.1 5.3 4.2-3.4 1.2-5.4 2.4-5.3 4.2 1.2 3.4-.1 5.3-4.2 5.3-1.2-3.4-2.4-5.4-4.2-5.3-3.4 1.2-5.3-.1-5.3-4.2 3.4-1.2 5.4-2.4 5.3-4.2-1.2-3.4.1-5.3 4.2-5.3Z" />
    </svg>
  );
}

function Equalizer() {
  return (
    <span className="flex h-4 items-end gap-0.5" aria-hidden="true">
      <span className="animate-equalize h-full w-0.5 bg-cyan [animation-delay:0ms]" />
      <span className="animate-equalize h-full w-0.5 bg-cyan [animation-delay:150ms]" />
      <span className="animate-equalize h-full w-0.5 bg-cyan [animation-delay:300ms]" />
      <span className="animate-equalize h-full w-0.5 bg-cyan [animation-delay:450ms]" />
    </span>
  );
}

function Ball() {
  return <span className="animate-bounce-ball inline-block size-3 rounded-full border border-[#7a2a05] bg-ember" aria-hidden="true" />;
}

function Shadow() {
  return (
    <svg viewBox="0 0 24 24" className="size-4 text-faint" aria-hidden="true" fill="currentColor">
      <path d="M12 3a6 6 0 0 1 6 6c0 2.5-1.5 4.3-3 5.5V17a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-2.5C7.5 13.3 6 11.5 6 9a6 6 0 0 1 6-6Z" opacity="0.85" />
      <path d="M9 20h6v1.2a.8.8 0 0 1-.8.8H9.8a.8.8 0 0 1-.8-.8V20Z" />
    </svg>
  );
}

const interestItems = [
  { icon: <Shuriken />, label: "anime — named after an Uchiha" },
  { icon: <Equalizer />, label: "music — compiles code at 128 BPM" },
  { icon: <Ball />, label: "basketball — point-guard vision" },
  { icon: <Shadow />, label: "cybersecurity — eminence in shadow" },
];

/** Two counter-rotating marquees: the person, then the toolbelt. */
export function InterestsStrip() {
  return (
    <section aria-label="Interests and tools" className="border-y border-line bg-bg py-6">
      <Marquee>
        {interestItems.map((item) => (
          <span key={item.label} className="flex items-center gap-3 font-mono text-sm text-faint">
            {item.icon}
            {item.label}
            <span className="kanji ml-4 text-line-strong" aria-hidden="true">
              ・
            </span>
          </span>
        ))}
      </Marquee>
      <Marquee reverse className="mt-4 opacity-80">
        {toolbelt.map((tool) => (
          <span key={tool} className="font-mono text-xs uppercase tracking-[0.2em] text-faint">
            {tool}
          </span>
        ))}
      </Marquee>
    </section>
  );
}
