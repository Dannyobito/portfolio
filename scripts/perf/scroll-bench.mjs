// Steady-state performance benchmark for the home page, driven over CDP.
//
//   npm run build && npm run start -- -p 3005
//   npm run perf -- --label baseline
//
// Measures, per desktop viewport (median of N runs):
//   - idle main-thread time over 5 s with the pointer parked (perpetual loops)
//   - scroll smoothness top → bottom with a real scroll gesture (frame-time percentiles)
//   - Chapters pin geometry from phone to ultrawide (does the last card land flush?),
//     and with reduced motion (no pin, no card cut off)
// Results go to perf-results/<label>.json. Headless Edge on one machine:
// compare before/after runs, not absolute numbers across devices.

import { mkdirSync, writeFileSync } from "node:fs";
import { launch, goto, sleep } from "./cdp.mjs";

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
// `--viewports none` skips the idle/scroll runs and only checks Chapters geometry.
const VIEWPORTS = (args.viewports ?? "1920x1080,1440x900").split(",").filter((v) => v.includes("x"));
const EDGE_WIDTHS = (args["edge-widths"] ?? "390,1280,1440,1920,2560").split(",").map(Number);
const SETTLE_MS = 9000; // the logo intro runs ~7 s before settling into its idle state
const IDLE_MS = 5000;

/* Runs in the page before any app code: skip the first-visit gate, count
   rAF requests, and collect long animation frames. */
const INSTRUMENT = `
  try { sessionStorage.setItem("obito-preloaded", "1"); } catch {}
  window.__raf = 0;
  const nativeRaf = window.requestAnimationFrame.bind(window);
  window.__nativeRaf = nativeRaf; // the frame recorder must not count itself
  window.requestAnimationFrame = (cb) => { window.__raf++; return nativeRaf(cb); };
  window.__loaf = [];
  try {
    new PerformanceObserver((list) => {
      for (const e of list.getEntries()) window.__loaf.push({ start: e.startTime, duration: e.duration, blocking: e.blockingDuration });
    }).observe({ type: "long-animation-frame", buffered: true });
  } catch {}
`;

const median = (values) => {
  const sorted = [...values].sort((a, b) => a - b);

  return sorted[Math.floor(sorted.length / 2)];
};

const percentile = (values, p) => {
  const sorted = [...values].sort((a, b) => a - b);

  return sorted[Math.min(sorted.length - 1, Math.floor((p / 100) * sorted.length))];
};

async function metrics(page) {
  const { metrics: list } = await page.send("Performance.getMetrics");

  return Object.fromEntries(list.map((m) => [m.name, m.value]));
}

async function measureIdle(page, width, height) {
  // park the pointer mid-screen (a synthetic move, as the effects only read pointermove)
  await page.evaluate(
    `window.dispatchEvent(new PointerEvent("pointermove", { clientX: ${width / 2}, clientY: ${height / 2}, pointerType: "mouse" }))`
  );
  await sleep(1500);

  const before = await metrics(page);
  const rafBefore = await page.evaluate("window.__raf");
  await sleep(IDLE_MS);
  const after = await metrics(page);
  const rafAfter = await page.evaluate("window.__raf");

  return {
    taskMs: (after.TaskDuration - before.TaskDuration) * 1000,
    scriptMs: (after.ScriptDuration - before.ScriptDuration) * 1000,
    styleLayoutMs:
      (after.RecalcStyleDuration - before.RecalcStyleDuration + after.LayoutDuration - before.LayoutDuration) * 1000,
    rafPerSecond: (rafAfter - rafBefore) / (IDLE_MS / 1000),
  };
}

/* Scroll top → bottom with a real browser scroll gesture (the same
   compositor-driven path a mouse wheel takes) at 1,800 px/s, recording every
   frame's timestamp in the page while it runs. */
const START_RECORDING = `(() => {
  window.scrollTo({ top: 0, behavior: "instant" });
  window.__frames = [];
  window.__recording = true;
  window.__loafStart = performance.now();
  const tick = (t) => {
    if (!window.__recording) return;
    window.__frames.push(t);
    window.__nativeRaf(tick);
  };
  window.__nativeRaf(tick);
})()`;

const STOP_RECORDING = `(() => {
  window.__recording = false;
  return {
    frames: window.__frames,
    loaf: window.__loaf.filter((e) => e.start >= window.__loafStart),
    reachedBottom: window.scrollY + innerHeight >= document.scrollingElement.scrollHeight - 2,
  };
})()`;

async function measureScroll(page, width, height) {
  await page.evaluate(START_RECORDING);
  await sleep(500);

  const distance = await page.evaluate("document.scrollingElement.scrollHeight - innerHeight");
  const before = await metrics(page);

  await page.send("Input.synthesizeScrollGesture", {
    x: Math.round(width / 2),
    y: Math.round(height / 2),
    yDistance: -distance,
    speed: 1800,
    gestureSourceType: "mouse",
    preventFling: true,
  });
  await sleep(300);

  const after = await metrics(page);
  const { frames, loaf, reachedBottom } = await page.evaluate(STOP_RECORDING);
  const intervals = frames.slice(1).map((t, i) => t - frames[i]);

  return {
    frames: intervals.length,
    p50FrameMs: percentile(intervals, 50),
    p95FrameMs: percentile(intervals, 95),
    p99FrameMs: percentile(intervals, 99),
    // a frame over 25 ms missed its vsync; over 50 ms is a visible hitch
    missedPct: (intervals.filter((d) => d > 25).length / intervals.length) * 100,
    hitchPct: (intervals.filter((d) => d > 50).length / intervals.length) * 100,
    loafBlockingMs: loaf.reduce((sum, e) => sum + (e.blocking ?? 0), 0),
    taskMs: (after.TaskDuration - before.TaskDuration) * 1000,
    reachedBottom,
  };
}

/* Chapters: scroll to the end of the pin and check where the last card lands. */
const CHAPTERS_PROBE = (phase) => `(() => {
  const heading = [...document.querySelectorAll("h2")].find((h) => h.textContent.includes("One story, five chapters"));
  const section = heading?.closest("section");
  if (!section) return { error: "chapters section not found" };
  const spacer = section.parentElement?.classList.contains("pin-spacer") ? section.parentElement : null;
  const first = section.querySelector('a[href="/about"]');
  const last = section.querySelector('a[href="/contact"]');
  const track = first?.parentElement?.parentElement;
  const column = track?.parentElement;
  const style = column ? getComputedStyle(column) : null;
  const colRect = column?.getBoundingClientRect();
  if (${JSON.stringify(phase)} === "locate") {
    return {
      pinned: Boolean(spacer),
      top: spacer ? spacer.getBoundingClientRect().top + scrollY : null,
      height: spacer ? spacer.offsetHeight : null,
    };
  }
  const contentLeft = colRect.left + parseFloat(style.paddingLeft);
  const contentRight = colRect.right - parseFloat(style.paddingRight);
  const cards = [...track.querySelectorAll("a")].map((a) => a.getBoundingClientRect());

  return {
    travelPx: Math.round(-new DOMMatrix(getComputedStyle(track).transform).m41),
    firstLeft: Math.round(first.getBoundingClientRect().left),
    lastRight: Math.round(last.getBoundingClientRect().right),
    contentLeft: Math.round(contentLeft),
    contentRight: Math.round(contentRight),
    cardsOutsideColumn: cards.filter((r) => r.left < contentLeft - 2 || r.right > contentRight + 2).length,
    viewport: innerWidth,
  };
})()`;

/* Phones get a touch viewport; everything else the desktop default. */
const chaptersViewport = (width) => (width < 768 ? { height: 844, mobile: true } : { height: 1000, mobile: false });

/* Motion on: is there a pin, and does the last card land flush at the end of it?
   Reduced motion: no pin, and every card must sit inside the content column. */
async function measureChapters(width, { reducedMotion = false } = {}) {
  const { height, mobile } = chaptersViewport(width);
  const { page, close } = await launch({ width, height });

  try {
    if (mobile) {
      await page.send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: true });
      await page.send("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });
    }

    if (reducedMotion) {
      await page.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
    }

    await page.send("Page.addScriptToEvaluateOnNewDocument", { source: INSTRUMENT });
    await goto(page, `${BASE}/`);
    await sleep(2500);

    const where = await page.evaluate(CHAPTERS_PROBE("locate"));

    if (where.error) return { width, reducedMotion, ...where };

    if (!where.pinned) {
      const { cardsOutsideColumn } = await page.evaluate(CHAPTERS_PROBE("measure"));

      return { width, reducedMotion, pinned: false, cardsOutsideColumn };
    }

    // Before the pin starts the track sits at rest. The pin may start below the
    // section's top (phones centre the cards), so measure from a viewport above it.
    await page.evaluate(`window.scrollTo({ top: ${where.top - height}, behavior: "instant" })`);
    await sleep(1800);
    const start = await page.evaluate(CHAPTERS_PROBE("measure"));

    // Past the end of the pin the track keeps its final offset.
    await page.evaluate(`window.scrollTo({ top: ${where.top + where.height}, behavior: "instant" })`);
    await sleep(2200);
    const end = await page.evaluate(CHAPTERS_PROBE("measure"));

    return {
      width,
      reducedMotion,
      pinned: true,
      travelPx: end.travelPx,
      firstCardStartsAtContentEdge: Math.abs(start.firstLeft - start.contentLeft) <= 2,
      lastCardEndOffsetPx: end.lastRight - end.contentRight,
      lastCardClippedByViewport: end.lastRight > end.viewport,
    };
  } finally {
    await close();
  }
}

async function runViewport(viewport) {
  const [width, height] = viewport.split("x").map(Number);
  const runs = [];
  let discarded = 0;

  for (let run = 0; run < RUNS; run++) {
    const { page, close } = await launch({ width, height });

    try {
      await page.send("Performance.enable");
      await page.send("Page.addScriptToEvaluateOnNewDocument", { source: INSTRUMENT });
      await goto(page, `${BASE}/`);
      await sleep(SETTLE_MS);

      process.stderr.write(` [run ${run + 1}: idle`);
      const idle = await measureIdle(page, width, height);
      process.stderr.write(" scroll");
      const scroll = await measureScroll(page, width, height);
      process.stderr.write("]");

      // Headless Edge occasionally throttles rAF to ~1 Hz mid-gesture: frames a
      // second apart while the main thread sits idle. That is the harness, not
      // the page — discard the run and retry (up to 3 times per viewport).
      const throttled = scroll.p50FrameMs > 100 && scroll.taskMs < 300;

      if (throttled && discarded < 3) {
        discarded++;
        run--;
        process.stderr.write(" (throttled run discarded)");
        continue;
      }

      runs.push({ idle, scroll });
      process.stdout.write(".");
    } finally {
      await close();
    }
  }

  const pick = (group, key) => median(runs.map((r) => r[group][key]));

  return {
    viewport,
    discardedThrottledRuns: discarded,
    idle: Object.fromEntries(Object.keys(runs[0].idle).map((k) => [k, pick("idle", k)])),
    scroll: {
      ...Object.fromEntries(
        Object.keys(runs[0].scroll)
          .filter((k) => k !== "reachedBottom")
          .map((k) => [k, pick("scroll", k)])
      ),
      incompleteRuns: runs.filter((r) => !r.scroll.reachedBottom).length,
    },
    runs,
  };
}

const round = (n) => Math.round(n * 10) / 10;

const results = { label: LABEL, base: BASE, date: new Date().toISOString(), runs: RUNS, viewports: [], chapters: [] };

for (const viewport of VIEWPORTS) {
  process.stdout.write(`${viewport} `);
  results.viewports.push(await runViewport(viewport));
  process.stdout.write("\n");
}

for (const width of EDGE_WIDTHS) {
  results.chapters.push(await measureChapters(width));
  results.chapters.push(await measureChapters(width, { reducedMotion: true }));
}

mkdirSync("perf-results", { recursive: true });
writeFileSync(`perf-results/${LABEL}.json`, JSON.stringify(results, null, 2));

console.log(`\n${LABEL} — median of ${RUNS} (headless Edge)\n`);

if (results.viewports.length) console.table(
  results.viewports.map((v) => ({
    viewport: v.viewport,
    "idle task ms/5s": round(v.idle.taskMs),
    "idle rAF/s": round(v.idle.rafPerSecond),
    "scroll p50 ms": round(v.scroll.p50FrameMs),
    "scroll p95 ms": round(v.scroll.p95FrameMs),
    "missed frames %": round(v.scroll.missedPct),
    "hitches >50ms %": round(v.scroll.hitchPct),
    "task ms during scroll": round(v.scroll.taskMs),
    "LoAF blocking ms": round(v.scroll.loafBlockingMs),
  }))
);
console.table(results.chapters);
