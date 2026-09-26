import { expect, test } from "@playwright/test";
import { PAGES, scrollThrough, trackErrors } from "./helpers";

for (const path of PAGES) {
  test(`${path} renders without console errors`, async ({ page }) => {
    const errors = trackErrors(page);
    const res = await page.goto(path, { waitUntil: "networkidle" });
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("main#main")).toBeVisible();
    await scrollThrough(page);
    expect(errors).toEqual([]);
  });

  test(`${path} has no horizontal overflow`, async ({ page }) => {
    await page.goto(path, { waitUntil: "networkidle" });
    await scrollThrough(page);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });

  test(`${path} has no broken internal links or images`, async ({ page, request }) => {
    await page.goto(path, { waitUntil: "networkidle" });
    const hrefs = await page.$$eval("a[href^='/']", (as) => [...new Set(as.map((a) => a.getAttribute("href")!.split("#")[0] || "/"))]);
    for (const href of hrefs) {
      const r = await request.get(href);
      expect(r.status(), `link ${href}`).toBe(200);
    }
    await scrollThrough(page);
    await page.waitForLoadState("networkidle");
    const broken = await page.$$eval("img", (imgs) => imgs.filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.currentSrc || i.src));
    expect(broken).toEqual([]);
  });
}

test("unknown URL returns 404 with the branded page", async ({ page }) => {
  const res = await page.goto("/this-does-not-exist", { waitUntil: "networkidle" });
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("still empty");
});

test("SEO basics are present on the homepage", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Sri Sai Pets & Aquarium/);
  // Positioning covers both worlds, not aquarium only.
  const description = page.locator('meta[name="description"]');
  await expect(description).toHaveAttribute("content", /pets/i);
  await expect(description).toHaveAttribute("content", /aquarium/i);
  await expect(description).toHaveAttribute("content", /grooming/i);
  await expect(page.locator('meta[property="og:title"]')).toHaveCount(1);
  await expect(page.locator("html")).toHaveAttribute("lang", "en-IN");
});

test("design-system page is excluded from search", async ({ page }) => {
  await page.goto("/design-system");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
});
