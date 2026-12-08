// Lighthouse medians for the key pages, mobile + desktop, against a running
// production server. Uses `npx lighthouse@12` (no project dependency) and the
// installed Edge.
//
//   npm run build && npm run start -- -p 3005
//   npm run perf:lighthouse -- --label baseline

import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const args = Object.fromEntries(
  process.argv
    .slice(2)
    .join(" ")
    .split("--")
    .filter(Boolean)
    .map((pair) => pair.trim().split(/\s+/))
);

const BASE = args.url ?? "http://localhost:3005";
const LABEL = args.label ?? "run";
const RUNS = Number(args.runs ?? 3);
const PAGES = (args.pages ?? "/,/projects,/projects/tessraos,/blog").split(",");
const BROWSER =
  process.env.BROWSER_PATH ??
  (process.platform === "win32" ? "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" : undefined);

const median = (values) => [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)];

const tmp = join("perf-results", ".lighthouse-tmp");
mkdirSync(tmp, { recursive: true });

const rows = [];

for (const preset of ["mobile", "desktop"]) {
  for (const path of PAGES) {
    const runs = [];

    for (let run = 0; run < RUNS; run++) {
      const out = join(tmp, `${preset}-${run}.json`);
      const flags = [
        "-y",
        "lighthouse@12",
        `${BASE}${path}`,
        "--quiet",
        "--output=json",
        `--output-path=${out}`,
        "--chrome-flags=--headless=new",
        ...(preset === "desktop" ? ["--preset=desktop"] : []),
      ];

      execFileSync("npx", flags, {
        stdio: "ignore",
        shell: process.platform === "win32",
        env: { ...process.env, ...(BROWSER ? { CHROME_PATH: BROWSER } : {}) },
      });

      const report = JSON.parse(readFileSync(out, "utf8"));
      const metrics = report.audits.metrics.details.items[0];

      runs.push({
        performance: report.categories.performance.score * 100,
        accessibility: report.categories.accessibility.score * 100,
        bestPractices: report.categories["best-practices"].score * 100,
        seo: report.categories.seo.score * 100,
        fcpMs: metrics.firstContentfulPaint,
        lcpMs: metrics.largestContentfulPaint,
        tbtMs: metrics.totalBlockingTime,
        cls: metrics.cumulativeLayoutShift,
      });
      process.stdout.write(".");
    }

    const pick = (key) => median(runs.map((r) => r[key]));

    rows.push({
      preset,
      page: path,
      perf: pick("performance"),
      a11y: pick("accessibility"),
      bp: pick("bestPractices"),
      seo: pick("seo"),
      "FCP ms": Math.round(pick("fcpMs")),
      "LCP ms": Math.round(pick("lcpMs")),
      "TBT ms": Math.round(pick("tbtMs")),
      CLS: Math.round(pick("cls") * 1000) / 1000,
    });
  }
}

rmSync(tmp, { recursive: true, force: true });
writeFileSync(
  join("perf-results", `lighthouse-${LABEL}.json`),
  JSON.stringify({ label: LABEL, date: new Date().toISOString(), runs: RUNS, rows }, null, 2)
);

console.log(`\nLighthouse ${LABEL} — median of ${RUNS}`);
console.table(rows);
