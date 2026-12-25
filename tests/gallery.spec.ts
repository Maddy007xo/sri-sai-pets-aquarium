import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { scrollThrough } from "./helpers";

const grid = (page: Page) => page.getByRole("list", { name: "Our photos" });
const viewer = (page: Page) => page.getByRole("dialog", { name: "Photo viewer" });

test("the owner's nine photos sit in even tiles, whole and undistorted, and load lazily", async ({ page }) => {
  await page.goto("/gallery", { waitUntil: "networkidle" });
  const photos = grid(page).locator("img");
  await expect(photos).toHaveCount(9);
  for (const lazy of await photos.evaluateAll((els) => els.map((e) => e.getAttribute("loading")))) expect(lazy).toBe("lazy");
  await scrollThrough(page);
  await expect.poll(() => photos.evaluateAll((els) => (els as HTMLImageElement[]).every((i) => i.naturalWidth > 0))).toBe(true);
  const tiles = await grid(page).getByRole("button").evaluateAll((els) => els.map((e) => [e.clientWidth, e.clientHeight]));
  for (const [w, h] of tiles) {
    expect(Math.abs(w - tiles[0][0])).toBeLessThanOrEqual(1);
    expect(Math.abs(h - tiles[0][1])).toBeLessThanOrEqual(1);
  }
  // The frame has the photo's own shape, so nothing is cropped or stretched.
  const off = await photos.evaluateAll((els) => (els as HTMLImageElement[]).map((i) => Math.abs(i.clientWidth / i.clientHeight / (i.naturalWidth / i.naturalHeight) - 1)));
  for (const o of off) expect(o).toBeLessThan(0.02);
  const alts = await photos.evaluateAll((els) => els.map((e) => e.getAttribute("alt") ?? ""));
  expect(new Set(alts).size).toBe(9);
  for (const a of alts) expect(a).not.toMatch(/₹|\bRs\b|price|sale|available|in stock/i);
});

test("the larger view opens, moves both ways, closes, and gives focus back", async ({ page }) => {
  await page.goto("/gallery", { waitUntil: "networkidle" });
  const first = grid(page).getByRole("button").first();
  await first.click();
  await expect(viewer(page)).toBeVisible();
  await expect(viewer(page)).toContainText("1 / 9");
  await page.getByRole("button", { name: "Next photo" }).click();
  await expect(viewer(page)).toContainText("2 / 9");
  await page.keyboard.press("ArrowLeft");
  await page.getByRole("button", { name: "Previous photo" }).click();
  await expect(viewer(page)).toContainText("9 / 9");
  await expect.poll(() => viewer(page).locator("img").evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth > 0 && getComputedStyle(i).objectFit)).toBe("contain");
  const { violations } = await new AxeBuilder({ page }).include("dialog").withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
  expect(violations.map((v) => v.id)).toEqual([]);
  await page.keyboard.press("Escape");
  await expect(viewer(page)).toHaveCount(0);
  await expect(first).toBeFocused();
  await first.click();
  await page.getByRole("button", { name: "Close", exact: true }).click();
  await expect(viewer(page)).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe("");
});
