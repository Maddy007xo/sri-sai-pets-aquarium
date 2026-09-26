import { expect, test } from "@playwright/test";
import { scrollThrough, width } from "./helpers";

/**
 * Phase 7 — performance guards. These check deterministic loading behaviour
 * (priorities, lazy loading, image sizing, byte budgets, layout stability),
 * not timings, so they stay stable across machines. Lab scores live in
 * docs/PERFORMANCE-AUDIT.md (scripts/perf/lighthouse.mjs).
 */

const KEY = ["/", "/pets", "/aquatics", "/pet-spa", "/pets/dogs", "/aquatics/fish", "/pet-spa/grooming", "/about", "/gallery", "/contact"];

test("the first-screen photo loads eagerly with high priority; later photos are lazy", async ({ page }) => {
  test.setTimeout(90_000);
  for (const path of KEY) {
    await page.goto(path);
    const hero = page.locator("main section").first().locator("img").first();
    if ((await hero.count()) === 0) continue; // e.g. Contact has no hero photo
    await expect(hero, path).toHaveAttribute("fetchpriority", "high");
    await expect(hero, path).not.toHaveAttribute("loading", "lazy");
    // Everything after the first section waits until it is near the viewport.
    const eagerLater = await page.locator("main section:not(:first-of-type) img").evaluateAll((imgs) =>
      imgs.filter((i) => i.getAttribute("loading") !== "lazy").map((i) => i.getAttribute("src")),
    );
    expect(eagerLater, path).toEqual([]);
  }
});

test("responsive images never download far more pixels than they display", async ({ browser, page }) => {
  test.setTimeout(180_000);
  const dpr = await page.evaluate(() => window.devicePixelRatio);
  const viewport = page.viewportSize()!;
  for (const path of KEY) {
    // A fresh context per page: an empty cache, so the browser picks from the
    // srcset instead of reusing a larger copy cached by an earlier page.
    const ctx = await browser.newContext({ viewport, deviceScaleFactor: dpr, baseURL: "http://localhost:4173" });
    const page = await ctx.newPage();
    await page.goto(path, { waitUntil: "networkidle" });
    await scrollThrough(page);
    await page.waitForLoadState("networkidle");
    const oversized = await page.locator("main img").evaluateAll(
      (imgs, ratio) =>
        (imgs as HTMLImageElement[])
          .filter((i) => i.complete && i.currentSrc && i.getBoundingClientRect().width > 0)
          .map((i) => {
            const pic = i.closest("picture");
            const sets = [...(pic?.querySelectorAll("source") ?? []), i].map((s) => s.getAttribute("srcset") ?? "").join(",");
            const file = i.currentSrc.split("/").pop()!;
            const w = Number(sets.match(new RegExp(`${file.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s+(\\d+)w`))?.[1] ?? 0);
            const needed = i.getBoundingClientRect().width * ratio;
            return { file, w, needed: Math.round(needed) };
          })
          // Allow one step of the width ladder plus cover-crop headroom.
          .filter((x) => x.w > Math.max(480, x.needed * 2.2)),
      dpr,
    );
    await ctx.close();
    expect(oversized, path).toEqual([]);
  }
});

test("first-load JavaScript and fonts stay within budget", async ({ page }) => {
  test.skip(width(page) !== 375, "budget checked once, on mobile");
  for (const path of ["/", "/pets", "/aquatics/fish", "/pet-spa/grooming", "/contact"]) {
    await page.goto(path, { waitUntil: "networkidle" });
    const { js, fonts, fontFiles, thirdParty } = await page.evaluate(() => {
      const entries = performance.getEntriesByType("resource") as PerformanceResourceTiming[];
      const sum = (f: (e: PerformanceResourceTiming) => boolean) => entries.filter(f).reduce((s, e) => s + e.transferSize, 0) / 1024;
      return {
        js: sum((e) => e.name.endsWith(".js")),
        fonts: sum((e) => e.name.endsWith(".woff2")),
        fontFiles: entries.filter((e) => e.name.endsWith(".woff2")).length,
        thirdParty: entries.filter((e) => new URL(e.name).origin !== location.origin).map((e) => e.name),
      };
    });
    // Measured ~165 KB (Brotli) in Phase 7; the budget leaves headroom.
    expect(js, `${path} JS KB`).toBeLessThan(230);
    expect(fonts, `${path} font KB`).toBeLessThan(140);
    expect(fontFiles, `${path} font files`).toBeLessThanOrEqual(4);
    expect(thirdParty, path).toEqual([]);
  }
});

test("pages load without layout shift", async ({ page }) => {
  test.setTimeout(90_000);
  for (const path of ["/", "/pets", "/aquatics", "/pet-spa", "/gallery", "/about"]) {
    await page.goto(path, { waitUntil: "networkidle" });
    await page.waitForTimeout(500);
    const cls = await page.evaluate(
      () =>
        new Promise<number>((resolve) => {
          let total = 0;
          new PerformanceObserver((list) => {
            for (const e of list.getEntries() as (PerformanceEntry & { value: number; hadRecentInput: boolean })[]) if (!e.hadRecentInput) total += e.value;
          }).observe({ type: "layout-shift", buffered: true });
          setTimeout(() => resolve(total), 300);
        }),
    );
    expect(cls, path).toBeLessThan(0.05);
  }
});

test("the map loads nothing from Google until the visitor asks for it", async ({ page }) => {
  const external: string[] = [];
  page.on("request", (r) => {
    if (!r.url().startsWith("http://localhost")) external.push(r.url());
  });
  await page.goto("/contact", { waitUntil: "networkidle" });
  await scrollThrough(page);
  expect(external).toEqual([]);
  await expect(page.locator("iframe")).toHaveCount(0);
});
