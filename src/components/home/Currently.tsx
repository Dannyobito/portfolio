import { Terminal } from "@/components/effects/Terminal";
import { CountUp } from "@/components/effects/CountUp";
import { KanjiBackdrop } from "@/components/effects/KanjiBackdrop";
import { Reveal } from "@/components/effects/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const boxScore = [
  { value: 3, suffix: "+", label: "years in the field", stat: "MIN" },
  { value: 7, suffix: "", label: "projects shipped to production", stat: "PTS" },
  { value: 9, suffix: "", label: "developers led across two squads", stat: "AST" },
  { value: 12, suffix: "+", label: "data visualizations built", stat: "REB" },
];

/**
 * Live status report — what Obito is deployed on right now. The numbers read
 * like a box score because point guards track their stats.
 */
export function Currently() {
  return (
    <section className="bg-scanlines relative overflow-hidden py-24 sm:py-32">
      <KanjiBackdrop kanji="現在" className="-left-10 bottom-0" drift={-14} />
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-2 lg:items-center">
        <div>
          <SectionHeading
            chapter="現況"
            eyebrow="status report"
            title="Currently deployed."
            lead="Live from the Hidden Leaf of Lagos — running government-scale portals by day, freelance data sagas by night."
          />

          {/* the box score */}
          <Reveal className="mt-10">
            <div className="panel overflow-hidden [--panel-accent:var(--ember)]">
              <div className="flex items-center justify-between border-b border-line bg-bg-deep px-4 py-2">
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-faint">
                  career box score
                </p>
                {/* shot clock — always crunch time */}
                <p className="flex items-center gap-1.5 font-mono text-[10px] tracking-widest text-faint">
                  <span className="grid h-5 w-7 place-items-center border border-ember/60 font-black text-ember">
                    24
                  </span>
                  SHOT CLOCK
                </p>
              </div>
              <div className="grid grid-cols-2 divide-x divide-y divide-line sm:grid-cols-4 sm:divide-y-0">
                {boxScore.map((s) => (
                  <div key={s.label} className="group/stat px-4 py-5 transition-colors duration-300 hover:bg-bg-deep">
                    <p className="font-mono text-[10px] tracking-[0.25em] text-ember">{s.stat}</p>
                    <p className="mt-1 text-4xl font-black tabular-nums tracking-tight">
                      <CountUp value={s.value} suffix={s.suffix} />
                    </p>
                    <p className="mt-1 text-xs leading-snug text-faint">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-4 font-mono text-xs text-faint">
              Point-guard rules: read the floor, make the pass, ship the shot.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <Terminal
            lines={[
              { cmd: "whoami", out: ["oluwatobi-abayomi · alias: obito"] },
              {
                cmd: "cat /etc/current-mission",
                out: ["Datalytix — gov portals & fleet SaaS", "role: frontend/fullstack · since 2025-03"],
              },
              {
                cmd: "ps aux | grep side-quest",
                out: ["geniex    7 dashboards   12+ visualizations   RUNNING"],
              },
              { cmd: "mpc current", out: ["▶ deep-focus.flac  ▁▃▅▇▅▃  128 BPM · on loop"] },
              { cmd: "sudo hire obito", out: ["[sudo] permission granted. → /contact"] },
            ]}
          />
        </Reveal>
      </div>
    </section>
  );
}
