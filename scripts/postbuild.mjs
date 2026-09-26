/**
 * Runs after `react-router build` (see scripts/build.mjs → package.json):
 *  1. copies the pre-rendered 404 page to /404.html (Netlify serves it, with a
 *     404 status, for unknown paths);
 *  2. checks every pre-rendered page: JSON-LD must parse, and an indexable page
 *     must have a canonical URL pointing to itself;
 *  3. writes sitemap.xml (indexable, self-canonical pages only) and robots.txt.
 *
 * Everything is read from the generated HTML, so the sitemap can never list a
 * page that is noindex, redirected or not actually built.
 */
import { copyFileSync, existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, relative, sep } from "node:path";

const OUT = "build/client";
const PLACEHOLDER_ORIGIN = "https://example.netlify.app";

// 1. 404
const notFound = join(OUT, "404", "index.html");
if (existsSync(notFound)) {
  copyFileSync(notFound, join(OUT, "404.html"));
  console.log("postbuild: wrote build/client/404.html");
} else {
  console.warn("postbuild: pre-rendered 404 page not found");
}

// 2. Inspect every pre-rendered page
const pages = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) {
      if (name !== "assets") walk(p);
    } else if (name === "index.html") {
      pages.push(p);
    }
  }
})(OUT);

const problems = [];
const indexable = [];
let origin;

for (const file of pages) {
  const html = readFileSync(file, "utf8");
  const route = "/" + relative(OUT, file).split(sep).slice(0, -1).join("/");
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(json);
    } catch (e) {
      problems.push(`${route}: invalid JSON-LD (${e.message})`);
    }
  }
  const noindex = /<meta name="robots" content="[^"]*noindex/.test(html);
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (noindex) continue;
  if (!canonical) {
    problems.push(`${route}: indexable page without a canonical URL`);
    continue;
  }
  const url = new URL(canonical);
  origin ??= url.origin;
  const expected = route === "/" ? "/" : route;
  if (url.pathname !== expected) problems.push(`${route}: canonical points elsewhere (${canonical})`);
  if (url.search || url.hash) problems.push(`${route}: canonical has a query or hash (${canonical})`);
  if (url.origin !== origin) problems.push(`${route}: canonical host ${url.origin} differs from ${origin}`);
  indexable.push(canonical);
}

if (problems.length) {
  console.error("postbuild: SEO checks failed:\n  " + problems.join("\n  "));
  process.exit(1);
}

// 3. sitemap.xml + robots.txt
indexable.sort((a, b) => (a.length - b.length) || a.localeCompare(b));
const sitemap =
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  indexable.map((u) => `  <url><loc>${u}</loc></url>`).join("\n") +
  `\n</urlset>\n`;
writeFileSync(join(OUT, "sitemap.xml"), sitemap);

// Crawling is allowed everywhere (CSS, JS and images are needed to render the
// pages). Non-public pages are kept out of search with `noindex`, not robots.txt,
// so crawlers can still read that instruction.
const robots = `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`;
writeFileSync(join(OUT, "robots.txt"), robots);

console.log(`postbuild: sitemap.xml (${indexable.length} URLs) and robots.txt written for ${origin}`);
if (origin === PLACEHOLDER_ORIGIN) {
  console.warn("postbuild: ⚠ the site URL is still the placeholder — set VITE_SITE_URL (or build on Netlify) before launch.");
}
