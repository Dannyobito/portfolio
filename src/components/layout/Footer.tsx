import Link from "next/link";
import { navItems, site, socials } from "@/data/site";
import { SharinganMark } from "@/components/logo/SharinganMark";
import { InkSplash } from "@/components/effects/InkSplash";

/** Tiny always-on equalizer for the credits roll. */
function MiniEqualizer() {
  return (
    <span className="inline-flex h-3 items-end gap-0.5 align-baseline" aria-hidden="true">
      <span className="animate-equalize h-full w-0.5 bg-cyan [animation-delay:0ms]" />
      <span className="animate-equalize h-full w-0.5 bg-cyan [animation-delay:180ms]" />
      <span className="animate-equalize h-full w-0.5 bg-cyan [animation-delay:360ms]" />
    </span>
  );
}

const credits = [
  { role: "Direction, code & stunts", credit: `${site.fullName} — no double was used` },
  { role: "Soundtrack", credit: "deep-focus playlists, 128 BPM", extra: <MiniEqualizer /> },
  {
    role: "Court vision",
    credit: "point-guard reads from Lagos pickup runs",
    extra: (
      <span
        className="animate-bounce-ball inline-block size-2.5 rounded-full border border-[#7a2a05] bg-ember align-baseline"
        aria-hidden="true"
      />
    ),
  },
  { role: "Security consultant", credit: "Shadow Garden (allegedly)" },
  { role: "Filmed on location", credit: "the Hidden Leaf of Lagos, Nigeria" },
];

/** The post-credits scene. */
export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-bg-deep">
      {/* ink accidents — the calligrapher got excited */}
      <InkSplash
        variant={1}
        className="pointer-events-none absolute -right-10 top-24 w-44 rotate-12 text-ink opacity-[0.06] sm:w-56"
      />
      <InkSplash
        variant={2}
        className="pointer-events-none absolute -left-16 bottom-40 w-56 -rotate-6 text-ink opacity-[0.05] sm:w-72"
      />
      <InkSplash
        variant={1}
        className="pointer-events-none absolute left-1/2 top-10 w-20 -rotate-45 text-crimson opacity-[0.07]"
      />

      {/* next-episode strip */}
      <nav aria-label="Footer" className="bg-court border-b border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-2 gap-y-1 px-6 py-4">
          <span className="mr-4 eyebrow">
            episode guide
          </span>
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex items-center gap-2 rounded-full px-3 py-1.5 transition-colors duration-300 hover:bg-surface"
            >
              <span className="font-mono text-[11px] font-black tracking-widest text-faint transition-colors group-hover:text-crimson">
                {item.episode ? `EP${String(item.episode).padStart(2, "0")}` : "SIDE"}
              </span>
              <span className="kanji text-xs text-faint transition-colors group-hover:text-ink" aria-hidden="true">
                {item.kanji}
              </span>
              <span className="text-xs font-bold text-faint transition-colors group-hover:text-ink">
                {item.label}
              </span>
            </Link>
          ))}
        </div>
      </nav>

      <div className="mx-auto grid max-w-6xl gap-12 px-6 pb-10 pt-12 md:grid-cols-[1.15fr_1.2fr_0.9fr]">
        {/* brand */}
        <div>
          <Link href="/" className="group inline-flex items-center gap-2.5">
            <SharinganMark className="size-6 transition-transform duration-700 group-hover:rotate-240" />
            <span className="font-mono text-lg font-bold tracking-tight">&lt;Obito/&gt;</span>
          </Link>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-faint">
            {site.role} with precision, speed, and a little drama.
          </p>
          <p className="mt-5 font-mono text-xs text-faint">
            <span className="mr-2 select-none text-crimson">❯</span>
            ./arigato --for-scrolling
            <span className="animate-caret ml-1 inline-block h-3 w-1.5 translate-y-0.5 bg-cyan" aria-hidden="true" />
          </p>
        </div>

        {/* credits roll */}
        <div>
          <p className="eyebrow">cast &amp; crew</p>
          <dl className="mt-4 space-y-2.5">
            {credits.map((c) => (
              <div key={c.role} className="group flex items-baseline gap-3 text-xs">
                <dt className="w-32 shrink-0 font-mono uppercase tracking-wider text-faint transition-colors group-hover:text-crimson sm:w-40">
                  {c.role}
                </dt>
                <dd className="flex items-baseline gap-2 font-bold leading-relaxed">
                  {c.credit}
                  {c.extra}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* channels */}
        <div>
          <p className="eyebrow">open channels</p>
          <div className="mt-4 flex flex-col gap-2.5">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel={s.href.startsWith("http") ? "noreferrer noopener" : undefined}
                className="group inline-flex items-baseline gap-2 text-xs text-faint transition-colors hover:text-cyan"
              >
                <span className="font-mono font-bold text-ink transition-colors group-hover:text-cyan">
                  {s.label}
                </span>
                <span className="truncate font-mono underline decoration-line underline-offset-4 group-hover:decoration-cyan">
                  {s.handle}
                </span>
              </a>
            ))}
          </div>
          <Link
            href="/resume"
            className="group mt-2.5 inline-flex items-baseline gap-2 text-xs text-faint transition-colors hover:text-ember">
            <span className="font-mono font-bold text-ink transition-colors group-hover:text-ember">
              Resume
            </span>
            <span className="font-mono underline decoration-line underline-offset-4 group-hover:decoration-ember">
              read &amp; download
            </span>
          </Link>
          <p className="mt-5 flex items-center gap-2 font-mono text-xs text-cyan">
            <span className="size-1.5 animate-pulse rounded-full bg-cyan" aria-hidden="true" />
            {site.availability}
          </p>
          {/* keyboard-only nicety, so it's only advertised where there's likely a keyboard */}
          <p className="mt-3 hidden items-center gap-1.5 font-mono text-xs text-faint lg:flex">
            <kbd className="rounded border border-line-strong px-1.5 py-0.5 text-ink">⌘K</kbd>/
            <kbd className="rounded border border-line-strong px-1.5 py-0.5 text-ink">Ctrl K</kbd>
            opens the jutsu scroll
          </p>
        </div>
      </div>

      <div className="relative border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-2 px-6 py-5 font-mono text-xs text-faint sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {site.fullName} — “{site.name}”
          </p>
          <p>No shadow clones were harmed in the making of this site.</p>
        </div>
      </div>

      {/* watermark — the title card after the credits */}
      <div
        aria-hidden="true"
        className="text-outline pointer-events-none select-none whitespace-nowrap text-center font-black leading-none tracking-tighter opacity-40"
      >
        <span className="block translate-y-[30%] text-[clamp(6rem,22vw,20rem)]">OBITO</span>
      </div>
    </footer>
  );
}
