/**
 * Image source register — generated from the image registry (app/content/media.ts).
 *
 *   npm run docs:images           writes docs/IMAGE-SOURCES.md
 *   node scripts/image-sources.mjs --check
 *                                 exits 1 if the doc is out of date, or if any
 *                                 stock image is missing source/licence details
 */
import { readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REGISTRY = "app/content/media.ts";
const DOC = "docs/IMAGE-SOURCES.md";
const src = readFileSync(REGISTRY, "utf8");

// import varName from "~/assets/images/<path>?responsive…"
const files = Object.fromEntries([...src.matchAll(/^import (\w+) from "~\/assets\/images\/([^"?]+)\?[^"]*";$/gm)].map((m) => [m[1], m[2]]));

// Entries inside `export const media = { … }`
const body = src.slice(src.indexOf("export const media = {"));
const entries = [...body.matchAll(/^ {2}(\w+): \{\n([\s\S]*?)\n {2}\},?$/gm)].map(([, id, block]) => {
  const field = (name) => block.match(new RegExp(`^\\s+${name}: "((?:[^"\\\\]|\\\\.)*)"`, "m"))?.[1];
  const picture = block.match(/^\s+picture: (\w+),/m)?.[1];
  const u = block.match(/source: unsplash\("([^"]+)", "([^"]+)"\)/);
  const real = block.match(/source: \{ provider: "([^"]+)", url: "([^"]+)" \}/);
  return {
    id,
    status: field("status"),
    alt: field("alt"),
    file: picture ? files[picture] : undefined,
    source: u
      ? { provider: "Unsplash", url: `https://unsplash.com/photos/${u[1]}`, photographer: `@${u[2]}`, photographerUrl: `https://unsplash.com/@${u[2]}`, license: "Unsplash License" }
      : real
        ? { provider: real[1], url: real[2] }
        : undefined,
  };
});

// Where each id is used (content, routes, components).
const code = [];
(function walk(dir) {
  for (const n of readdirSync(dir)) {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(ts|tsx)$/.test(n) && !p.endsWith("media.ts")) code.push([p.replaceAll("\\", "/"), readFileSync(p, "utf8")]);
  }
})("app");
const usedIn = (id) => code.filter(([, t]) => new RegExp(`["'\`]${id}["'\`]`).test(t)).map(([p]) => p.replace(/^app\//, ""));

const problems = [];
for (const e of entries) {
  if (!e.alt) problems.push(`${e.id}: missing alt text`);
  if (e.status === "stock") {
    const s = e.source;
    if (!s || !s.url || !s.photographer || !s.license) problems.push(`${e.id}: stock image without full source/licence`);
    if (!e.file?.startsWith("stock/")) problems.push(`${e.id}: stock image stored outside images/stock/`);
  }
  if (e.status === "real" && e.file?.startsWith("stock/")) problems.push(`${e.id}: marked real but the file is in images/stock/`);
  // Stock must never stand in for the storefront, or be described as Sri Sai's own / its people.
  if (e.id === "storeFront" && e.status === "stock") problems.push("storeFront: the storefront can never be a stock image");
  if (e.status === "stock" && /(sri sai|our|owner|founder|staff|team|employee|groomer)/i.test(e.alt ?? "")) problems.push(`${e.id}: stock alt text implies Sri Sai's own content or people`);
}

const stock = entries.filter((e) => e.status === "stock");
const real = entries.filter((e) => e.status === "real");
const placeholder = entries.filter((e) => e.status === "placeholder");
const groups = ["pets", "aquatics", "spa", "editorial"];
const row = (e) =>
  [
    `### ${e.id}`,
    "",
    `- **Local file:** \`app/assets/images/${e.file}\``,
    `- **Source:** ${e.source.provider} — ${e.source.url}`,
    `- **Photographer:** [${e.source.photographer}](${e.source.photographerUrl})`,
    `- **License:** ${e.source.license} (free commercial use, attribution not required)`,
    `- **Alt text:** ${e.alt}`,
    `- **Used on:** ${usedIn(e.id).join(", ") || "not currently used"}`,
    `- **Notes:** Illustrative only — never presented as Sri Sai's store, pets, customers, staff or work.`,
    "",
  ].join("\n");

const doc = [
  "# Image sources",
  "",
  "Generated from `app/content/media.ts` by `npm run docs:images` — do not edit by hand.",
  "",
  `**${real.length} real** Sri Sai photos · **${stock.length} stock** (illustrative) · **${placeholder.length} placeholder**`,
  "",
  "Stock photos are stored locally in `app/assets/images/stock/`; AVIF, WebP and JPEG sizes are generated at build time.",
  "To replace one with a real Sri Sai photo, follow the steps at the top of `app/content/media.ts`.",
  "",
  "## Real Sri Sai content",
  "",
  ...real.map((e) => `- **${e.id}** — \`app/assets/images/${e.file}\` — ${e.source?.provider} (${e.source?.url}) — used on: ${usedIn(e.id).join(", ")}`),
  "",
  "## Placeholders (photo still needed)",
  "",
  ...placeholder.map((e) => `- **${e.id}** — used on: ${usedIn(e.id).join(", ")}`),
  "",
  ...groups.flatMap((g) => {
    const list = stock.filter((e) => e.file?.startsWith(`stock/${g}/`));
    return list.length ? [`## Stock — ${g[0].toUpperCase()}${g.slice(1)} (${list.length})`, "", ...list.map(row)] : [];
  }),
].join("\n");

if (process.argv.includes("--check")) {
  let current = "";
  try {
    current = readFileSync(DOC, "utf8");
  } catch {}
  if (current.replace(/\r\n/g, "\n") !== doc) problems.push(`${DOC} is out of date — run npm run docs:images`);
  if (problems.length) {
    console.error(problems.join("\n"));
    process.exit(1);
  }
  console.log(`✔ ${stock.length} stock, ${real.length} real, ${placeholder.length} placeholder — all documented.`);
} else {
  if (problems.length) {
    console.error(problems.join("\n"));
    process.exit(1);
  }
  writeFileSync(DOC, doc);
  console.log(`wrote ${DOC} (${stock.length} stock, ${real.length} real, ${placeholder.length} placeholder)`);
}
