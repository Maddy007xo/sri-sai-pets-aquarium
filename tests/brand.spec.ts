import { expect, test } from "@playwright/test";
import { navRoutes } from "../app/config/navigation";
import { site } from "../app/config/site";
import { scrollThrough, width } from "./helpers";

/**
 * Phase 4 — brand story and asset readiness. The only new fact is 18 years of
 * experience in the pet and aquarium field; nothing may be stretched beyond it.
 */

const ALL = ["/", ...navRoutes.map((r) => r.path)];

test("About tells the story with the confirmed 18 years of experience", async ({ page }) => {
  await page.goto("/about", { waitUntil: "networkidle" });
  const main = page.locator("main");
  await expect(main).toContainText("18 years of experience in the pet and aquarium field");
  await expect(main).toContainText("Good care begins with understanding.");
  await expect(main.getByText("Years of experience").first()).toBeVisible();
  // The story placeholder has been replaced.
  await expect(main.locator('[data-placeholder="[OUR STORY]"]')).toHaveCount(0);
  await expect(page).toHaveTitle(/18 years of experience/);
});

test("the homepage introduces the experience alongside all three pillars", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  const intro = page.locator('section[aria-labelledby="intro-title"]');
  await expect(intro).toContainText("18 years of experience.");
  await expect(intro.getByRole("link", { name: "Our story" })).toHaveAttribute("href", "/about");
  for (const t of ["Pets", "Aquatics", "Pet Spa & Care"]) await expect(intro.getByRole("list", { name: "What we do" })).toContainText(t);
});

test("the experience is never stretched into other claims", async ({ page }) => {
  test.skip(width(page) !== 1440, "checked once");
  test.setTimeout(120_000); // visits every page in one test
  for (const path of ALL) {
    await page.goto(path);
    const own = await page.locator("main").evaluate((m) => {
      const clone = m.cloneNode(true) as HTMLElement;
      clone.querySelectorAll("blockquote").forEach((b) => b.remove());
      return clone.innerText.toLowerCase();
    });
    expect(own, path).not.toMatch(/\b(since|established|founded|est\.)\s*(in\s*)?(19|20)\d\d/);
    expect(own, path).not.toMatch(/18\s*\+|18 years in business|18 years of (grooming|veterinary)|over 18 years|more than 18 years/);
    expect(own, path).not.toMatch(/\b\d[\d,]*\+?\s*(happy\s+)?(customers|clients|pets sold|aquariums installed|projects)\b/);
  }
});

test("no email address or email placeholder is shown publicly", async ({ page }) => {
  test.skip(width(page) !== 1440, "checked once");
  test.setTimeout(120_000); // visits every page in one test
  expect(site.contact.email).toBeNull();
  for (const path of ALL) {
    await page.goto(path);
    await expect(page.locator('a[href^="mailto:"]'), path).toHaveCount(0);
    await expect(page.locator('[data-placeholder="[EMAIL]"]'), path).toHaveCount(0);
    const text = await page.locator("body").innerText();
    expect(text, path).not.toMatch(/[a-z0-9._-]+@[a-z0-9-]+\.[a-z]{2,}/i);
  }
});

test("the missing storefront photo is a designed 'coming soon' frame, not a broken image", async ({ page }) => {
  await page.goto("/contact", { waitUntil: "networkidle" });
  const frame = page.locator('[data-media-id="storeFront"]');
  await expect(frame).toHaveAttribute("data-asset-status", "placeholder");
  await expect(frame).toContainText("Real Sri Sai storefront photo coming soon");
  await expect(frame).not.toContainText(/image required/i);
  const box = (await frame.boundingBox())!;
  expect(box.height).toBeGreaterThan(150);
});

test("the logo comes from one place and the placeholder is used consistently", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  const expected = site.logo.src ? "official" : "placeholder-wordmark";
  const marks = page.locator("[data-logo]");
  expect(await marks.count()).toBeGreaterThanOrEqual(2); // header + footer
  for (const v of await marks.evaluateAll((els) => els.map((e) => e.getAttribute("data-logo")))) expect(v).toBe(expected);
});

test("Pet Spa images never name an animal type, even in alt text", async ({ page }) => {
  test.setTimeout(60_000);
  for (const path of ["/pet-spa", "/pet-spa/grooming", "/pet-spa/bathing"]) {
    await page.goto(path, { waitUntil: "networkidle" });
    await scrollThrough(page);
    const alts = await page.locator("main img").evaluateAll((imgs) => imgs.map((i) => i.getAttribute("alt") ?? ""));
    for (const a of alts) expect(a, path).not.toMatch(/\b(dogs?|cats?|puppy|puppies|kittens?|dachshund|retriever|rabbits?|birds?)\b/i);
  }
});

test("real photos are shown without the illustrative label; stock always carries it", async ({ page }) => {
  await page.goto("/gallery", { waitUntil: "networkidle" });
  await scrollThrough(page);
  const real = page.locator('section[aria-labelledby="real-title"] [data-asset-status]');
  for (const s of await real.evaluateAll((els) => els.map((e) => e.getAttribute("data-asset-status")))) expect(s).toBe("real");
  await expect(page.locator('section[aria-labelledby="real-title"]').getByText("Illustrative image", { exact: true })).toHaveCount(0);
  const stock = page.locator('section[aria-labelledby="gallery-illustrative"] [data-asset-status="stock"]');
  const n = await stock.count();
  expect(n).toBeGreaterThan(0);
  await expect(page.locator('section[aria-labelledby="gallery-illustrative"]').getByText("Illustrative image", { exact: true })).toHaveCount(n);
});
