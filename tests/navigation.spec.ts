import { expect, test } from "@playwright/test";
import { width } from "./helpers";

test("inline nav from 1200px, menu button below", async ({ page }) => {
  await page.goto("/");
  const inline = page.getByRole("banner").getByRole("navigation", { name: "Primary" });
  const toggle = page.locator('button[aria-controls="mobile-menu"]');
  if (width(page) >= 1200) {
    await expect(inline).toBeVisible();
    await expect(inline.getByRole("link")).toHaveCount(4);
    await expect(inline.getByRole("button", { name: "Pets" })).toBeVisible();
    await expect(inline.getByRole("button", { name: "Aquatics" })).toBeVisible();
    await expect(inline.getByRole("button", { name: "Pet Spa" })).toBeVisible();
    await expect(toggle).toBeHidden();
  } else {
    await expect(inline).toBeHidden();
    await expect(toggle).toBeVisible();
  }
});

test("navbar becomes compact and light after scrolling", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  const header = page.getByRole("banner");
  await expect(header).toHaveAttribute("data-theme", "dark");
  await page.evaluate(() => window.scrollTo(0, 600));
  await expect(header).toHaveAttribute("data-scrolled", "true");
  await expect(header).toHaveAttribute("data-theme", "light");
});

test("mobile menu opens, traps focus, closes with Escape and restores focus", async ({ page }) => {
  test.skip(width(page) >= 1200, "menu button only below 1200px");
  await page.goto("/", { waitUntil: "networkidle" });
  const toggle = page.locator('button[aria-controls="mobile-menu"]');
  await toggle.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await expect(dialog.getByRole("button", { name: /close menu/i })).toBeFocused();
  await expect(dialog.getByRole("link", { name: /Reviews/ })).toBeVisible();
  // Groups expand to show their pages.
  await dialog.getByText("Pets", { exact: true }).click();
  await expect(dialog.getByRole("link", { name: "Birds" })).toBeVisible();
  for (let i = 0; i < 20; i++) await page.keyboard.press("Tab");
  expect(await dialog.evaluate((d) => d.contains(document.activeElement))).toBe(true);
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(toggle).toBeFocused();
});

test("mobile action bar below 1024px, floating WhatsApp from 1024px", async ({ page }) => {
  await page.goto("/");
  const bar = page.getByRole("navigation", { name: "Quick contact" });
  const fab = page.locator('a[aria-label="WhatsApp Us"]');
  if (width(page) < 1024) {
    await expect(bar).toBeVisible();
    await expect(bar.getByRole("link", { name: /WhatsApp/ })).toHaveAttribute("href", /^https:\/\/wa\.me\//);
    await expect(bar.getByRole("link", { name: /Enquire/ })).toHaveAttribute("href", "/contact");
    await expect(fab).toBeHidden();
  } else {
    await expect(bar).toBeHidden();
    await expect(fab).toBeVisible();
  }
});

test("hero gives equal entry points to Pets, Aquatics and Pet Spa", async ({ page }) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Explore" });
  await expect(nav.getByRole("link", { name: /Explore Pets/ })).toHaveAttribute("href", "/pets");
  await expect(nav.getByRole("link", { name: /Explore Aquatics/ })).toHaveAttribute("href", "/aquatics");
  await expect(nav.getByRole("link", { name: /Pet Spa & Grooming/ })).toHaveAttribute("href", "/pet-spa");
});

test("desktop dropdown opens, lists pages and closes with Escape", async ({ page }) => {
  test.skip(width(page) < 1200, "inline nav only from 1200px");
  // Wait for hydration: the dropdown is interactive only once JavaScript has loaded.
  await page.goto("/", { waitUntil: "networkidle" });
  const pets = page.getByRole("banner").getByRole("button", { name: "Pets" });
  await pets.click();
  await expect(pets).toHaveAttribute("aria-expanded", "true");
  for (const name of ["Dogs", "Cats", "Birds", "Small Pets", "Pet Care & Accessories"]) {
    await expect(page.getByRole("banner").getByRole("link", { name })).toBeVisible();
  }
  await page.keyboard.press("Escape");
  await expect(pets).toHaveAttribute("aria-expanded", "false");
  await expect(pets).toBeFocused();
});
