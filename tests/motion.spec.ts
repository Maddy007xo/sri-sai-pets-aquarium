import { expect, test } from "@playwright/test";

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("hero content is visible and ambient animation is off", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    const title = page.locator("#hero-title");
    await expect(title).toBeVisible();
    await expect(title).toContainText("Everything for");
    const animations = await page.$$eval(".animate-drift, .animate-beam, .animate-scroll-cue", (els) => els.map((e) => getComputedStyle(e).animationName));
    expect(animations.length).toBeGreaterThan(0);
    expect(animations.every((a) => a === "none")).toBe(true);
  });
});

test("hero image is prioritised and sized (no layout shift)", async ({ page }) => {
  await page.goto("/");
  const img = page.locator('section[aria-labelledby="hero-title"] [data-panel="pets"] img').first();
  await expect(img).toHaveAttribute("fetchpriority", "high");
  await expect(img).toHaveAttribute("width", /\d+/);
  await expect(img).toHaveAttribute("height", /\d+/);
});
