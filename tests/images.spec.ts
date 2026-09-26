import { execFileSync } from "node:child_process";
import { expect, test } from "@playwright/test";
import { navRoutes } from "../app/config/navigation";
import { scrollThrough, width } from "./helpers";

/**
 * Phase 5 — the stock image system. Stock photography may make the site
 * visually complete, but it must never be passed off as Sri Sai's own.
 */

const ALL = ["/", ...navRoutes.map((r) => r.path)];

test("the image registry is fully sourced and docs/IMAGE-SOURCES.md is current", () => {
  // Fails if any stock image lacks source/photographer/licence or alt text, a
  // stock file is marked real, the storefront is stock, stock alt text implies
  // Sri Sai's own content or people, or the source register is out of date.
  const out = execFileSync(process.execPath, ["scripts/image-sources.mjs", "--check"], { encoding: "utf8" });
  expect(out).toContain("all documented");
});

test("every image on every page has alt text, and none uses a label as alt", async ({ page }) => {
  test.skip(width(page) !== 1440, "checked once");
  test.setTimeout(120_000); // visits every page in one test
  for (const path of ALL) {
    await page.goto(path);
    const alts = await page.locator("main img").evaluateAll((imgs) => imgs.map((i) => i.getAttribute("alt")));
    for (const a of alts) {
      expect(a, path).not.toBeNull(); // decorative images use alt=""
      expect(a ?? "", path).not.toMatch(/illustrative image|representative image|unsplash|pexels|^(dog|cat|fish|pet) image$/i);
    }
  }
});

test("only genuine Sri Sai photos appear in 'From our store'", async ({ page }) => {
  for (const path of ["/", "/gallery"]) {
    await page.goto(path, { waitUntil: "networkidle" });
    const statuses = await page.locator('section[aria-labelledby="real-title"] [data-asset-status]').evaluateAll((els) => els.map((e) => e.getAttribute("data-asset-status")));
    expect(statuses.length, path).toBeGreaterThan(0);
    for (const s of statuses) expect(s, path).toBe("real");
  }
});

test("the storefront is never a stock photo", async ({ page }) => {
  for (const path of ["/", "/contact"]) {
    await page.goto(path, { waitUntil: "networkidle" });
    for (const s of await page.locator('[data-media-id="storeFront"]').evaluateAll((els) => els.map((e) => e.getAttribute("data-asset-status")))) {
      expect(["placeholder", "real"], path).toContain(s);
    }
  }
});

test("stock spa photos are always labelled illustrative on the Pet Spa pages", async ({ page }) => {
  test.setTimeout(60_000);
  for (const path of ["/pet-spa", "/pet-spa/grooming", "/pet-spa/bathing"]) {
    await page.goto(path, { waitUntil: "networkidle" });
    await scrollThrough(page);
    const frames = page.locator('main [data-asset-status="stock"]');
    const n = await frames.count();
    expect(n, path).toBeGreaterThan(0);
    for (let i = 0; i < n; i++) await expect(frames.nth(i).getByText("Illustrative image", { exact: true }), path).toHaveCount(1);
  }
});

test("images keep their reserved aspect ratio (no layout shift, no distortion)", async ({ page }) => {
  // Measure the settled layout: with reduced motion the reveal's temporary zoom is off.
  test.setTimeout(90_000);
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const path of ["/", "/pets", "/aquatics", "/pet-spa", "/gallery", "/about"]) {
    await page.goto(path, { waitUntil: "networkidle" });
    await scrollThrough(page);
    await page.waitForTimeout(300);
    // Poll briefly: a reveal still settling under load resolves; real distortion does not.
    await expect
      .poll(
        () =>
          page.locator("main img").evaluateAll((els) =>
            (els as HTMLImageElement[])
              .filter((i) => i.complete && i.naturalWidth > 0 && i.getBoundingClientRect().width > 0)
              .filter((i) => {
                // Every photo is object-fit: cover inside a sized frame; the img must fill it.
                const frame = i.closest("[data-media-id]")!.getBoundingClientRect();
                const box = i.getBoundingClientRect();
                return getComputedStyle(i).objectFit !== "cover" || Math.abs(box.width - frame.width) > 2 || Math.abs(box.height - frame.height) > 2;
              })
              .map((i) => i.currentSrc.split("/").pop()),
          ),
        { message: path, timeout: 5_000 },
      )
      .toEqual([]);
  }
});
