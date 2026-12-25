import { expect, test } from "@playwright/test";
import { site } from "../app/config/site";
import { categories } from "../app/content/en/categories";
import { reviews } from "../app/content/en/reviews";
import { spaServices } from "../app/content/en/spa";
import { differentiators } from "../app/content/en/why";
import { width } from "./helpers";

/**
 * Business-truth checks: what the site shows must match the verified data in
 * app/config and app/content, and both worlds (Pets + Aquatics) must be equal.
 */

test("all six categories appear, in order, straight after the brand intro", async ({ page }) => {
  await page.goto("/");
  const list = page.getByRole("list", { name: "Categories" });
  const titles = await list.locator("h3").allTextContents();
  expect(titles).toEqual(categories.map((c) => c.title));
  // Pets and Aquatics are both represented, with pets not pushed to the end.
  expect(categories.filter((c) => c.world === "pets").length).toBeGreaterThanOrEqual(4);
  const intro = page.locator('section[aria-labelledby="intro-title"]');
  const explore = page.locator('section[aria-labelledby="explore-title"]');
  const introBox = (await intro.boundingBox())!;
  const exploreBox = (await explore.boundingBox())!;
  expect(Math.abs(exploreBox.y - (introBox.y + introBox.height))).toBeLessThan(2);
});

test("mobile: all categories are reachable within about three and a half screens", async ({ page }) => {
  test.skip(width(page) >= 768, "mobile only");
  await page.goto("/");
  const cards = page.getByRole("list", { name: "Categories" }).getByRole("link");
  await expect(cards).toHaveCount(6);
  const last = (await cards.last().boundingBox())!;
  expect(last.y).toBeLessThan(page.viewportSize()!.height * 3.5);
});

test("reviews are verbatim with their real Google ratings", async ({ page }) => {
  await page.goto("/");
  const section = page.locator('section[aria-labelledby="voices-title"]');
  const cards = section.locator("figure");
  const count = await cards.count();
  expect(count).toBeGreaterThan(0);
  for (let i = 0; i < count; i++) {
    const r = reviews[i];
    await expect(cards.nth(i).getByRole("img", { name: `Rated ${r.rating} out of 5 on Google` })).toBeVisible();
    await expect(cards.nth(i).locator("blockquote")).toHaveText(`“${r.text}”`);
    await expect(cards.nth(i).locator("figcaption")).toContainText(r.name);
  }
  await expect(section).toContainText(`${site.google.reviewCount} Google reviews`);
  await expect(section.getByRole("link", { name: "View all reviews on Google" })).toHaveAttribute("href", site.google.maps);
});

test("contact routes use verified details", async ({ page }) => {
  await page.goto("/");
  const visit = page.locator('section[aria-labelledby="visit-title"]');
  await expect(visit.getByRole("link", { name: site.contact.phoneDisplay })).toHaveAttribute("href", `tel:+${site.contact.phone}`);
  await expect(visit.getByRole("link", { name: /Get directions/ })).toHaveAttribute("href", site.google.directions);
  await expect(visit.getByRole("link", { name: /Visit us on Google/ })).toHaveAttribute("href", site.google.profile);
  await expect(visit.getByRole("link", { name: /Follow us on Instagram/ })).toHaveAttribute("href", site.social.instagram.url);
  for (const line of site.address.lines) await expect(visit.locator("address")).toContainText(line);
  // Number confirmed by the owner (25 Dec 2026).
  await expect(visit.locator('a[href^="https://wa.me"]').first()).toHaveAttribute("href", new RegExp(`^https://wa\\.me/${site.contact.whatsapp}\\?text=`));
  await expect(page.locator("footer").getByRole("link", { name: /Instagram/ }).first()).toHaveAttribute("href", site.social.instagram.url);
});

test("real content tiles link to the original posts", async ({ page }) => {
  await page.goto("/");
  const tiles = page.getByRole("list", { name: "Posts from Sri Sai" }).getByRole("link");
  const hrefs = await tiles.evaluateAll((as) => as.map((a) => a.getAttribute("href")));
  for (const h of hrefs) expect(h).toMatch(/^https:\/\/(www\.instagram\.com\/_sai_pets_\/|share\.google\/)/);
  // Every image in the strip is genuine Sri Sai content.
  const statuses = await page.locator('section[aria-labelledby="real-title"] [data-asset-status]').evaluateAll((els) => els.map((e) => e.getAttribute("data-asset-status")));
  expect(statuses.every((s) => s === "real")).toBe(true);
});

test("structured data is a PetStore with verified facts and no self-served ratings", async ({ page }) => {
  await page.goto("/");
  // Sitewide JSON-LD is an @graph of the business (PetStore) and the website.
  const graph = JSON.parse((await page.locator('script[type="application/ld+json"]').first().textContent())!)["@graph"] as Record<string, any>[];
  const json = graph.find((n) => n["@type"] === "PetStore")!;
  expect(json["@type"]).toBe("PetStore");
  expect(json.name).toBe(site.name);
  expect(json.telephone).toBe(`+${site.contact.phone}`);
  expect(json.address.postalCode).toBe(site.address.postalCode);
  expect(json.aggregateRating).toBeUndefined();
  expect(json.review).toBeUndefined();
  // …and no rating or review markup anywhere in any JSON-LD on the page.
  const all = (await page.locator('script[type="application/ld+json"]').allTextContents()).join(" ");
  expect(all).not.toMatch(/aggregateRating|"review"|ratingValue|reviewCount/);
});

test("Pet Spa shows only confirmed services, with WhatsApp booking", async ({ page }) => {
  await page.goto("/");
  const spa = page.locator('section[aria-labelledby="spa-title"]');
  await expect(spa).toBeVisible();
  const titles = await spa.getByRole("list", { name: "Our spa services" }).locator("li").allTextContents();
  expect(titles.length).toBe(spaServices.length);
  expect(spaServices.map((s) => s.title)).toEqual(["Pet Grooming", "Pet Bathing"]);
  const book = spa.getByRole("link", { name: /Book a Grooming Session/ });
  const href = decodeURIComponent((await book.getAttribute("href"))!);
  expect(href).toMatch(/^https:\/\/wa\.me\//);
  expect(href).toContain("Service: Pet Spa / Grooming / Bathing");
  expect(href).toContain("Pet type:");
  expect(href).toContain("Preferred date/time:");
  // Spa wording stays generic until the owner confirms which animals are groomed/bathed.
  const spaText = await spa.innerText();
  expect(spaText).not.toMatch(/\b(dogs?|cats?|rabbits?|birds?|puppy|puppies|kittens?|breeds?)\b/i);
  // Stock photos next to a service claim are labelled, never shown as Sri Sai sessions.
  await expect(spa.getByText("Illustrative image").first()).toBeVisible();
  // No unconfirmed services are claimed anywhere on the page.
  const body = (await page.locator("main").innerText()).toLowerCase();
  for (const word of ["nail trim", "haircut", "ear clean", "teeth", "tick treatment", "pickup", "pick-up", "home grooming", "spa package"]) {
    expect(body, word).not.toMatch(new RegExp(`\\b${word}\\b`));
  }
});

test("Why Sri Sai quotes are verbatim excerpts of real reviews", async ({ page }) => {
  await page.goto("/");
  for (const d of differentiators) {
    const source = reviews.find((r) => r.name === d.reviewer);
    expect(source, d.reviewer).toBeDefined();
    expect(source!.text).toContain(d.quote);
  }
  await expect(page.locator('section[aria-labelledby="why-title"] blockquote')).toHaveCount(differentiators.length);
});

test("the three pillars are introduced by the second screen", async ({ page }) => {
  await page.goto("/");
  const pillars = page.getByRole("list", { name: "What we do" }).getByRole("link");
  await expect(pillars).toHaveCount(3);
  await expect(pillars.nth(2)).toHaveAttribute("href", "/pet-spa");
  const box = (await page.locator("#intro-title").boundingBox())!;
  expect(box.y).toBeLessThan(page.viewportSize()!.height * 1.5);
});
