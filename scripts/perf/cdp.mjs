// Minimal Chrome DevTools Protocol driver for the installed Edge (or Chrome).
// No dependencies: Node 22's built-in fetch + WebSocket talk to the browser.

import { spawn, spawnSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const DEFAULT_BROWSER =
  process.platform === "win32"
    ? "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
    : "/usr/bin/google-chrome";

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Reject if `promise` takes longer than `ms` — nothing here may hang a benchmark. */
function withTimeout(promise, ms, what) {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error(`timed out after ${ms} ms: ${what}`)), ms);
  });

  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

/* Each launch gets its own debugging port so a new browser can never be
   confused with one that is still shutting down. */
let nextPort = 9300 + Math.floor(Math.random() * 400);

/** One CDP connection (browser or page target). */
class Session {
  #ws;
  #nextId = 1;
  #pending = new Map();
  #listeners = new Map();

  constructor(ws) {
    this.#ws = ws;

    ws.addEventListener("message", (event) => {
      const message = JSON.parse(event.data);

      if (message.id && this.#pending.has(message.id)) {
        const { resolve, reject } = this.#pending.get(message.id);
        this.#pending.delete(message.id);

        if (message.error) reject(new Error(`${message.error.message} (${message.error.code})`));
        else resolve(message.result);

        return;
      }

      for (const handler of this.#listeners.get(message.method) ?? []) {
        handler(message.params);
      }
    });
  }

  static async connect(url) {
    const ws = new WebSocket(url);

    await new Promise((resolve, reject) => {
      ws.addEventListener("open", resolve, { once: true });
      ws.addEventListener("error", reject, { once: true });
    });

    return new Session(ws);
  }

  send(method, params = {}) {
    const id = this.#nextId++;
    this.#ws.send(JSON.stringify({ id, method, params }));

    const reply = new Promise((resolve, reject) => this.#pending.set(id, { resolve, reject }));

    return withTimeout(reply, 60_000, method);
  }

  on(method, handler) {
    const handlers = this.#listeners.get(method) ?? [];
    handlers.push(handler);
    this.#listeners.set(method, handlers);
  }

  once(method) {
    return new Promise((resolve) => {
      const handler = (params) => {
        const handlers = this.#listeners.get(method) ?? [];
        this.#listeners.set(
          method,
          handlers.filter((h) => h !== handler)
        );
        resolve(params);
      };

      this.on(method, handler);
    });
  }

  /** Evaluate an expression in the page and return its value. */
  async evaluate(expression) {
    const result = await this.send("Runtime.evaluate", {
      expression,
      awaitPromise: true,
      returnByValue: true,
    });

    if (result.exceptionDetails) {
      throw new Error(result.exceptionDetails.exception?.description ?? "evaluation failed");
    }

    return result.result.value;
  }

  close() {
    this.#ws.close();
  }
}

/**
 * Launch a headless browser with remote debugging and open one page.
 * Returns the page session plus a `close()` that kills the browser and
 * removes its throwaway profile.
 */
export async function launch({ width = 1440, height = 900, port = nextPort++, browser = process.env.BROWSER_PATH } = {}) {
  const profile = mkdtempSync(join(tmpdir(), "obito-cdp-"));

  const child = spawn(
    browser ?? DEFAULT_BROWSER,
    [
      "--headless=new",
      `--remote-debugging-port=${port}`,
      `--user-data-dir=${profile}`,
      `--window-size=${width},${height}`,
      "--no-first-run",
      "--no-default-browser-check",
      "--hide-scrollbars",
      // Windows occlusion detection treats the invisible headless window as
      // covered and marks pages hidden after ~12 s, which stops
      // requestAnimationFrame — fatal for frame-time measurement.
      "--disable-features=CalculateNativeWinOcclusion",
      "--disable-backgrounding-occluded-windows",
      "--disable-renderer-backgrounding",
      "--disable-background-timer-throttling",
      "about:blank",
    ],
    { stdio: "ignore" }
  );

  let version;

  for (let attempt = 0; attempt < 50 && !version; attempt++) {
    try {
      version = await (await fetch(`http://127.0.0.1:${port}/json/version`)).json();
    } catch {
      await sleep(100);
    }
  }

  if (!version) {
    child.kill();
    throw new Error("browser did not expose a debugging endpoint");
  }

  const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
  const pageTarget = targets.find((t) => t.type === "page");
  const page = await Session.connect(pageTarget.webSocketDebuggerUrl);

  await page.send("Page.enable");
  await page.send("Runtime.enable");
  await page.send("Emulation.setFocusEmulationEnabled", { enabled: true });
  await page.send("Emulation.setDeviceMetricsOverride", {
    width,
    height,
    deviceScaleFactor: 1,
    mobile: false,
  });

  const close = async () => {
    page.close();

    // Edge spawns helper processes; take down the whole tree and wait for it.
    const exited = new Promise((resolve) => child.once("exit", resolve));

    if (process.platform === "win32") {
      spawnSync("taskkill", ["/PID", String(child.pid), "/T", "/F"], { stdio: "ignore" });
    } else {
      child.kill("SIGKILL");
    }

    await withTimeout(exited, 10_000, "browser exit").catch(() => {});
    await sleep(300);

    try {
      rmSync(profile, { recursive: true, force: true });
    } catch {
      // Edge can hold the profile briefly after exit; the OS temp cleaner will get it.
    }
  };

  return { page, close };
}

/** Navigate and wait for the load event. */
export async function goto(page, url) {
  const loaded = page.once("Page.loadEventFired");
  await page.send("Page.navigate", { url });
  await withTimeout(loaded, 30_000, `load ${url}`);
}

export { sleep };
