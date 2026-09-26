import { expect, test } from "@playwright/test";
import { scrollThrough } from "./helpers";

/**
 * Visual baselines for review and regression. Update deliberately with
 * `npm run test:update` after an approved design change.
 */
test.use({ reducedMotion: "reduce" });

test("homepage — first screen", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  await expect(page).toHaveScreenshot("home-hero.png");
});

test("design system — full page", async ({ page }) => {
  await page.goto("/design-system", { waitUntil: "networkidle" });
  await scrollThrough(page, 700);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForLoadState("networkidle");
  await expect(page).toHaveScreenshot("design-system.png", { fullPage: true, timeout: 30_000 });
});
