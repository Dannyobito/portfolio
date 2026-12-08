// Renders scripts/og/og-card.html to src/app/opengraph-image.png (1200×630).
//
//   node scripts/og/render.mjs
//
// Serves the repo root on a throwaway local port so the template's
// /public/... font and image paths resolve, then screenshots it in headless
// Edge over CDP (see scripts/perf/cdp.mjs).

import { createServer } from "node:http";
import { readFile, writeFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { launch, goto, sleep } from "../perf/cdp.mjs";

const ROOT = process.cwd();
const PORT = 4789;
const OUT = join(ROOT, "src", "app", "opengraph-image.png");

const types = {
  ".html": "text/html; charset=utf-8",
  ".woff2": "font/woff2",
  ".jpg": "image/jpeg",
  ".png": "image/png",
};

const server = createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname));
  const file = join(ROOT, path);

  if (!file.startsWith(ROOT)) {
    res.writeHead(403).end();
    return;
  }

  try {
    const body = await readFile(file);
    res.writeHead(200, { "content-type": types[extname(file)] ?? "application/octet-stream" });
    res.end(body);
  } catch {
    res.writeHead(404).end();
  }
});

await new Promise((resolve) => server.listen(PORT, "127.0.0.1", resolve));

const { page, close } = await launch({ width: 1200, height: 630, port: 9444 });

try {
  await goto(page, `http://127.0.0.1:${PORT}/scripts/og/og-card.html`);
  await page.evaluate("document.fonts.ready.then(() => true)");
  await sleep(500);

  const { data } = await page.send("Page.captureScreenshot", {
    format: "png",
    clip: { x: 0, y: 0, width: 1200, height: 630, scale: 1 },
  });

  await writeFile(OUT, Buffer.from(data, "base64"));
  console.log(`wrote ${OUT}`);
} finally {
  await close();
  server.close();
}
