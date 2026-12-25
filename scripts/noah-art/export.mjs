/**
 * Paints Noah (fur.js) and writes the transparent layers used by the chat:
 *   node scripts/noah-art/export.mjs   → app/assets/noah/*.webp
 * Only needed when the artwork changes; the images are in Git.
 */
import { mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";
import sharp from "sharp";

const out = fileURLToPath(new URL("../../app/assets/noah/", import.meta.url));
mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage();
await page.addScriptTag({ path: fileURLToPath(new URL("fur.js", import.meta.url)) });
const layers = await page.evaluate(() => Object.fromEntries(Object.entries(window.paintNoah({ coat: 1 })).map(([k, c]) => [k, c.toDataURL("image/png")])));
await browser.close();

let total = 0;
for (const [name, url] of Object.entries(layers)) {
  let img = sharp(Buffer.from(url.split(",")[1], "base64")); // 1000 × 1250
  // "all" becomes the small face picture beside each chat message.
  img = name === "all" ? img.extract({ left: 90, top: 60, width: 780, height: 780 }).resize(96) : img.resize(280);
  const { size } = await img.webp({ quality: 74, alphaQuality: 80, effort: 6 }).toFile(`${out}${name === "all" ? "avatar" : name}.webp`);
  total += size;
}
console.log(`Noah: ${Math.round(total / 1024)} KB in total`);
