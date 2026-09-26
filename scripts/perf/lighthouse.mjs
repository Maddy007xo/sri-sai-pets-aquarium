/**
 * Lab performance measurement (Lighthouse 13, simulated throttling) against
 * the production build served by scripts/preview.mjs (Brotli, like Netlify).
 *
 *   node scripts/perf/lighthouse.mjs <label> [--quick] [--mobile] [--runs=3] [--routes=/a,/b] [--profiles=mobile-375]
 *
 * Writes raw reports to .perf/<label>/ (git-ignored) and prints a summary
 * table. Key pages are run 3× and the median (by performance score) is kept,
 * to smooth out local machine variance. These are LAB numbers from one
 * Windows laptop — not field / real-user data.
 */
import { execFileSync, spawn } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const label = process.argv[2] ?? "run";
const quick = process.argv.includes("--quick");
const mobileOnly = process.argv.includes("--mobile");
const arg = (name) => process.argv.find((a) => a.startsWith(`--${name}=`))?.split("=")[1];
const forcedRuns = Number(arg("runs")) || 0;
const onlyRoutes = arg("routes")?.split(",");
const onlyProfiles = arg("profiles")?.split(",");
const OUT = join(".perf", label);
mkdirSync(OUT, { recursive: true });
const PORT = 4190;
const BASE = `http://localhost:${PORT}`;

const ROUTES = ["/", "/pets", "/pets/dogs", "/pets/cats", "/aquatics", "/aquatics/fish", "/aquatics/aquariums", "/pet-spa", "/pet-spa/grooming", "/pet-spa/bathing", "/about", "/gallery", "/contact"];
const KEY = ["/", "/pets", "/aquatics", "/pet-spa"];
const PROFILES = {
  "mobile-375": ["--form-factor=mobile", "--screenEmulation.mobile=true", "--screenEmulation.width=375", "--screenEmulation.height=812", "--screenEmulation.deviceScaleFactor=2"],
  "tablet-768": ["--form-factor=mobile", "--screenEmulation.mobile=true", "--screenEmulation.width=768", "--screenEmulation.height=1024", "--screenEmulation.deviceScaleFactor=2"],
  "desktop-1440": ["--preset=desktop", "--screenEmulation.width=1440", "--screenEmulation.height=900"],
};
const PLAN = [
  ...ROUTES.map((r) => ["mobile-375", r]),
  ...ROUTES.map((r) => ["desktop-1440", r]),
  ...KEY.map((r) => ["tablet-768", r]),
].filter(([p, r]) => (!quick || KEY.includes(r)) && (!mobileOnly || p === "mobile-375"))
  .filter(([p, r]) => (!onlyRoutes || onlyRoutes.includes(r)) && (!onlyProfiles || onlyProfiles.includes(p)));

const server = spawn(process.execPath, ["scripts/preview.mjs", "-l", String(PORT)], { stdio: "ignore" });
await new Promise((r) => setTimeout(r, 1500));

const npx = process.platform === "win32" ? "npx.cmd" : "npx";
const rows = [];
try {
  for (const [profile, route] of PLAN) {
    const runs = forcedRuns || (KEY.includes(route) ? 3 : 1);
    const results = [];
    for (let i = 0; i < runs; i++) {
      const file = join(OUT, `${profile}${route === "/" ? "-home" : route.replaceAll("/", "-")}-${i}.json`);
      // Lighthouse occasionally fails to start Chrome on Windows; retry once.
      for (let attempt = 0; ; attempt++) {
        try {
          execFileSync(
        npx,
        ["-y", "lighthouse@13.5.0", `${BASE}${route}`, "--quiet", "--output=json", `--output-path=${file}`, "--chrome-flags=--headless=new --no-first-run", ...PROFILES[profile]],
        { stdio: "ignore", shell: true },
          );
          break;
        } catch (e) {
          if (attempt >= 1) throw e;
        }
      }
      results.push(summarise(JSON.parse(readFileSync(file, "utf8"))));
    }
    results.sort((a, b) => a.perf - b.perf);
    const m = results[Math.floor(results.length / 2)];
    rows.push({ profile, route, runs, ...m });
    console.log(`${profile.padEnd(12)} ${route.padEnd(22)} perf ${m.perf} a11y ${m.a11y} bp ${m.bp} seo ${m.seo} | LCP ${m.lcp}s FCP ${m.fcp}s SI ${m.si}s TBT ${m.tbt}ms CLS ${m.cls} | ${m.kb} KB, ${m.requests} req | LCP el: ${m.lcpEl}`);
  }
} finally {
  server.kill();
}
writeFileSync(join(OUT, "summary.json"), JSON.stringify(rows, null, 2));

function summarise(lhr) {
  const a = lhr.audits;
  const s = (id) => Math.round((lhr.categories[id]?.score ?? 0) * 100);
  const items = a["network-requests"]?.details?.items ?? [];
  const node = a["lcp-breakdown-insight"]?.details?.items?.find((i) => i.type === "node");
  const src = node?.snippet?.match(/src="[^"]*\/([^/"]+?)(?:-[\w-]{8})?\.(?:avif|webp|jpg)"/)?.[1];
  const lcpEl = { nodeLabel: src ? `img ${src}` : node?.selector };
  return {
    perf: s("performance"),
    a11y: s("accessibility"),
    bp: s("best-practices"),
    seo: s("seo"),
    lcp: +(a["largest-contentful-paint"].numericValue / 1000).toFixed(2),
    fcp: +(a["first-contentful-paint"].numericValue / 1000).toFixed(2),
    si: +(a["speed-index"].numericValue / 1000).toFixed(2),
    tbt: Math.round(a["total-blocking-time"].numericValue),
    cls: +a["cumulative-layout-shift"].numericValue.toFixed(3),
    kb: Math.round(a["total-byte-weight"].numericValue / 1024),
    requests: items.length,
    lcpEl: (lcpEl?.nodeLabel ?? lcpEl?.snippet ?? "?").replace(/\s+/g, " ").slice(0, 60),
  };
}
