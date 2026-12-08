// Renders the site's share and icon images in headless Edge over CDP
// (see scripts/perf/cdp.mjs):
//
//   node scripts/og/render.mjs
//
//   scripts/og/og-card.html → src/app/opengraph-image.jpg  (1200×630 JPEG; chat
//                             apps such as WhatsApp drop previews over ~300 KB)
//   src/app/icon.svg        → src/app/favicon.ico          (16/32/48, PNG-in-ICO)
//                           → src/app/apple-icon.png       (180×180, opaque)
//
// Serves the repo root on a throwaway local port so the template's
// /public/... font and image paths resolve.

import { createServer } from "node:http";
import { readFile, writeFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { launch, goto, sleep } from "../perf/cdp.mjs";

const ROOT = process.cwd();
const PORT = 4789;
const APP = join(ROOT, "src", "app");
const SHARE_BUDGET_BYTES = 300 * 1024;
const NIGHT = "#0a0b10"; // --bg in the dark theme
const ICON_SRC = `data:image/svg+xml;base64,${(await readFile(join(APP, "icon.svg"))).toString("base64")}`;

const types = {
  ".html": "text/html; charset=utf-8",
  ".svg": "image/svg+xml",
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

/** Screenshot a size×size square of the icon on the given background. */
async function renderIcon(page, size, background) {
  const html = `<body style="margin:0;background:${background}">
    <img src="${ICON_SRC}" width="${size}" height="${size}" style="display:block">
  </body>`;

  await page.send("Page.navigate", { url: `data:text/html,${encodeURIComponent(html)}` });
  await page.evaluate("new Promise((r) => (document.images[0]?.complete ? r() : document.images[0].onload = r))");

  const { data } = await page.send("Page.captureScreenshot", {
    format: "png",
    clip: { x: 0, y: 0, width: size, height: size, scale: 1 },
  });

  return Buffer.from(data, "base64");
}

/** Pack PNG images into an .ico container (supported by every current browser). */
function toIco(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);

  let offset = 6 + 16 * images.length;

  const entries = images.map(({ size, png }) => {
    const entry = Buffer.alloc(16);

    entry.writeUInt8(size >= 256 ? 0 : size, 0);
    entry.writeUInt8(size >= 256 ? 0 : size, 1);
    entry.writeUInt16LE(1, 4); // colour planes
    entry.writeUInt16LE(32, 6); // bits per pixel
    entry.writeUInt32LE(png.length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += png.length;

    return entry;
  });

  return Buffer.concat([header, ...entries, ...images.map(({ png }) => png)]);
}

await new Promise((resolve) => server.listen(PORT, "127.0.0.1", resolve));

const { page, close } = await launch({ width: 1200, height: 630, port: 9444 });

try {
  await goto(page, `http://127.0.0.1:${PORT}/scripts/og/og-card.html`);
  await page.evaluate("document.fonts.ready.then(() => true)");
  await sleep(500);

  const { data } = await page.send("Page.captureScreenshot", {
    format: "jpeg",
    quality: 86,
    clip: { x: 0, y: 0, width: 1200, height: 630, scale: 1 },
  });
  const card = Buffer.from(data, "base64");

  if (card.length > SHARE_BUDGET_BYTES) {
    throw new Error(`share card is ${Math.round(card.length / 1024)} KB — over the ~300 KB chat-app limit`);
  }

  await writeFile(join(APP, "opengraph-image.jpg"), card);
  console.log(`wrote opengraph-image.jpg (${Math.round(card.length / 1024)} KB)`);

  await page.send("Emulation.setDefaultBackgroundColorOverride", { color: { r: 0, g: 0, b: 0, a: 0 } });

  const favicons = [];

  for (const size of [16, 32, 48]) {
    favicons.push({ size, png: await renderIcon(page, size, "transparent") });
  }

  await writeFile(join(APP, "favicon.ico"), toIco(favicons));
  console.log("wrote favicon.ico (16/32/48)");

  // iOS fills transparency with black and rounds the corners itself, so the
  // touch icon gets the night background and some breathing room.
  const appleHtml = `<body style="margin:0;background:${NIGHT};display:grid;place-items:center;width:180px;height:180px">
    <img src="${ICON_SRC}" width="140" height="140">
  </body>`;

  await page.send("Page.navigate", { url: `data:text/html,${encodeURIComponent(appleHtml)}` });
  await page.evaluate("new Promise((r) => (document.images[0]?.complete ? r() : document.images[0].onload = r))");

  const apple = await page.send("Page.captureScreenshot", {
    format: "png",
    clip: { x: 0, y: 0, width: 180, height: 180, scale: 1 },
  });

  await writeFile(join(APP, "apple-icon.png"), Buffer.from(apple.data, "base64"));
  console.log("wrote apple-icon.png (180×180)");
} finally {
  await close();
  server.close();
}
