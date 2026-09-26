/**
 * Launch gate: fails when business placeholders remain. Stock images and the
 * storefront placeholder are reported for information only.
 *   npm run check:placeholders      (also runs as part of `npm run build:launch`)
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const TOKEN = /"\[(?:[A-Z0-9 &_./-]+)\]"/g;
const problems = [];
const notes = [];

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(ts|tsx)$/.test(name)) scan(p);
  }
}

function scan(file) {
  const lines = readFileSync(file, "utf8").split("\n");
  lines.forEach((line, i) => {
    // Skip comments (documentation mentions tokens like "[PRICE]" on purpose).
    if (/^(\*|\/\*|\/\/)/.test(line.trim())) return;
    for (const m of line.matchAll(TOKEN)) problems.push(`${file}:${i + 1}  placeholder ${m[0]}`);
    // Licensed stock and the storefront placeholder are allowed at launch
    // (Phase 5); they are listed for information, not as failures.
    if (/status:\s*"stock"/.test(line)) notes.push(`${file}:${i + 1}  stock image (illustrative)`);
    if (/status:\s*"placeholder"/.test(line)) notes.push(`${file}:${i + 1}  photo still to be supplied`);
  });
}

walk("app/config");
walk("app/content");

// The canonical domain must be configured for launch (see config/site.ts → url).
if (!process.env.VITE_SITE_URL && !process.env.URL) {
  problems.push("site URL not configured — set VITE_SITE_URL to the real domain (Netlify builds set it automatically)");
}

if (problems.length) {
  console.error(`\n✖ ${problems.length} item(s) must be replaced with verified business information before launch:\n`);
  for (const p of problems) console.error("  " + p);
  console.error("");
  process.exit(1);
}
if (notes.length) console.log(`ℹ ${notes.length} image(s) are stock or placeholders — replace with Sri Sai photos when available (see docs/IMAGE-SOURCES.md).`);
console.log("✔ No business placeholders remain.");
