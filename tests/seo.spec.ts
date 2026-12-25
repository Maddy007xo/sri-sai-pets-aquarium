import { readFileSync } from "node:fs";
import { expect, test, type APIRequestContext } from "@playwright/test";
import { navRoutes } from "../app/config/navigation";
import { site } from "../app/config/site";
import { detailPages } from "../app/content/en/pages";
import { width } from "./helpers";

/**
 * Phase 6 — technical SEO. Everything here is checked against the
 * PRE-RENDERED HTML (what a crawler receives), not only the hydrated page.
 */

const INDEXABLE = ["/", ...navRoutes.map((r) => r.path)];
const NOINDEX = ["/design-system", "/404"];

/** Fetches the raw pre-rendered HTML for a route. */
async function html(request: APIRequestContext, path: string) {
  const res = await request.get(path);
  expect(res.status(), path).toBe(200);
  return res.text();
}
const attr = (h: string, re: RegExp) => h.match(re)?.[1];
const jsonLd = (h: string) => [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));

test.describe("technical SEO (pre-rendered HTML)", () => {
  test.beforeEach(({ page }) => test.skip(width(page) !== 1440, "HTML checks run once"));

  test("every indexable page ships complete metadata in its initial HTML", async ({ request }) => {
    const titles = new Set<string>();
    const canonicals = new Set<string>();
    for (const path of INDEXABLE) {
      const h = await html(request, path);
      const title = attr(h, /<title>([^<]+)<\/title>/)!;
      const canonical = attr(h, /<link rel="canonical" href="([^"]+)"/)!;
      expect(title, path).toContain("Sri Sai Pets &amp; Aquarium");
      expect(title.length, `${path} title length`).toBeLessThanOrEqual(90);
      expect(titles.has(title), `duplicate title ${title}`).toBe(false);
      titles.add(title);
      const description = attr(h, /<meta name="description" content="([^"]+)"/)!;
      expect(description.length, `${path} description length`).toBeGreaterThanOrEqual(70);
      expect(description.length, `${path} description length`).toBeLessThanOrEqual(175); // HTML entities count as a few extra
      expect(canonical, path).toBe(`${site.url}${path}`);
      expect(canonicals.has(canonical), `duplicate canonical ${canonical}`).toBe(false);
      canonicals.add(canonical);
      expect(h, path).not.toMatch(/<meta name="robots" content="[^"]*noindex/);
      for (const p of ["og:title", "og:description", "og:url", "og:image", "og:type"]) expect(h, `${path} ${p}`).toContain(`property="${p}"`);
      for (const n of ["description", "twitter:card", "twitter:title", "twitter:description", "twitter:image"]) expect(h, `${path} ${n}`).toContain(`name="${n}"`);
      expect(attr(h, /property="og:url" content="([^"]+)"/), path).toBe(canonical);
      expect(attr(h, /property="og:image" content="([^"]+)"/), path).toMatch(new RegExp(`^${site.url}/assets/.+\\.jpg$`));
      // One H1, present without JavaScript.
      expect(h.match(/<h1[\s>]/g)?.length, `${path} h1`).toBe(1);
      // No leftover placeholder or stuffing in metadata.
      expect(title + attr(h, /name="description" content="([^"]+)"/), path).not.toMatch(/\[[A-Z ]+\]|best|#1|number one|top-rated/i);
    }
  });

  test("internal and utility pages are noindex and carry no canonical", async ({ request }) => {
    for (const path of NOINDEX) {
      const h = await html(request, path);
      expect(h, path).toMatch(/<meta name="robots" content="noindex/);
      expect(h, path).not.toContain('rel="canonical"');
    }
  });

  test("detail-page H1s open with the page's name", async ({ request }) => {
    for (const d of detailPages) {
      const h1 = attr(await html(request, d.path), /<h1[^>]*>([\s\S]*?)<\/h1>/)!.replace(/<[^>]+>/g, "").toLowerCase();
      expect(h1, d.path).toContain((d.heading ?? d.title).split(" ")[0].toLowerCase());
    }
  });

  test("business structured data is valid, verified and free of self-served ratings", async ({ request }) => {
    for (const path of INDEXABLE) {
      const blocks = jsonLd(await html(request, path)); // throws on malformed JSON
      const text = JSON.stringify(blocks);
      expect(text, path).not.toMatch(/aggregateRating|"review"|ratingValue|reviewCount|priceRange/);
      const business = blocks.flatMap((b) => b["@graph"] ?? [b]).find((n) => n["@type"] === "PetStore");
      expect(business, path).toBeDefined();
      expect(business.name).toBe(site.name);
      expect(business.telephone).toBe(`+${site.contact.phone}`);
      expect(business.url).toBe(`${site.url}/`);
      expect(business.address).toMatchObject({
        streetAddress: site.address.lines[0],
        addressLocality: site.address.city,
        postalCode: site.address.postalCode,
        addressCountry: site.address.country,
      });
      expect(business.openingHoursSpecification.map((h: { opens: string; closes: string }) => `${h.opens}-${h.closes}`)).toEqual(site.hours.map((h) => `${h.opens}-${h.closes}`));
      expect(business.sameAs).toContain(site.social.instagram.url);
      // Logo only once the real file exists; never a stock image.
      if (!site.logo.src) expect(business.logo, path).toBeUndefined();
      expect(business.image, path).toMatch(/store-accessories-aisle/);
    }
  });

  test("breadcrumb structured data mirrors the visible trail", async ({ page }) => {
    test.setTimeout(120_000); // visits every inner page in one test
    for (const path of navRoutes.map((r) => r.path)) {
      await page.goto(path);
      const visible = await page.getByRole("navigation", { name: "Breadcrumb" }).locator("li").allInnerTexts();
      const ld = await page.getByRole("navigation", { name: "Breadcrumb" }).locator('script[type="application/ld+json"]').textContent();
      const items = JSON.parse(ld!).itemListElement as { name: string; item: string; position: number }[];
      expect(items.map((i) => i.name), path).toEqual(visible.map((v) => v.trim()));
      expect(items.at(-1)!.item, path).toBe(`${site.url}${path}`);
      expect(items[0].item).toBe(`${site.url}/`);
    }
  });

  test("Service schema appears only for confirmed services", async ({ request }) => {
    const allowed = new Set(["Pet grooming", "Pet bathing", "Aquarium setup", "Fish tank maintenance"]);
    const found: string[] = [];
    for (const path of INDEXABLE) {
      for (const b of jsonLd(await html(request, path))) {
        for (const n of b["@graph"] ?? [b]) {
          if (n["@type"] !== "Service") continue;
          expect(allowed.has(n.name), `${path}: ${n.name}`).toBe(true);
          expect(n.provider["@id"]).toBe(`${site.url}/#business`);
          expect(n.areaServed ?? n.offers ?? n.price, path).toBeUndefined();
          found.push(`${path}:${n.name}`);
        }
      }
    }
    expect(found.sort()).toEqual(
      ["/aquatics/setup-maintenance:Aquarium setup", "/aquatics/setup-maintenance:Fish tank maintenance", "/pet-spa/bathing:Pet bathing", "/pet-spa/grooming:Pet grooming"].sort(),
    );
  });

  test("sitemap lists exactly the canonical, indexable pages", async ({ request }) => {
    const xml = await html(request, "/sitemap.xml");
    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    expect(locs.sort()).toEqual(INDEXABLE.map((p) => `${site.url}${p}`).sort());
    for (const loc of locs) {
      const path = new URL(loc).pathname;
      expect(NOINDEX).not.toContain(path);
      expect(loc).not.toMatch(/[?#]|\/aquarium\/|care-accessories/);
      // Every listed URL is live and declares itself canonical.
      expect(attr(await html(request, path), /<link rel="canonical" href="([^"]+)"/)).toBe(loc);
    }
  });

  test("robots.txt allows crawling and points to the sitemap", async ({ request }) => {
    const robots = await html(request, "/robots.txt");
    expect(robots).toContain("User-agent: *");
    expect(robots).toContain(`Sitemap: ${site.url}/sitemap.xml`);
    expect(robots).not.toMatch(/Disallow:\s*\/(\s|$|assets|.*\.(css|js))/m);
  });

  test("legacy URLs redirect (301) straight to live routes — no chains", () => {
    const toml = readFileSync("netlify.toml", "utf8");
    const rules = [...toml.matchAll(/\[\[redirects\]\]\s+from = "([^"]+)"\s+to = "([^"]+)"\s+status = (\d+)/g)].map(([, from, to, status]) => ({ from, to, status }));
    const expected = [
      { from: "/aquarium", to: "/aquatics", status: "301" },
      { from: "/aquarium/*", to: "/aquatics/:splat", status: "301" },
      { from: "/services", to: "/", status: "301" },
      { from: "/pets/care-accessories", to: "/pets/accessories", status: "301" },
    ];
    for (const e of expected) expect(rules).toContainEqual(e);
    const live = new Set(INDEXABLE);
    for (const r of rules) {
      if (!r.to.includes(":splat")) expect(live.has(r.to), `${r.from} → ${r.to}`).toBe(true);
      expect(rules.some((o) => o.from === r.to), `chain via ${r.to}`).toBe(false);
    }
    // Every old /aquarium/* child maps onto an existing /aquatics/* page.
    for (const d of detailPages.filter((d) => d.path.startsWith("/aquatics/"))) expect(live.has(d.path)).toBe(true);
  });
});

test("business details are identical on every page (footer)", async ({ page }) => {
  test.skip(width(page) !== 1440, "checked once");
  test.setTimeout(120_000); // visits every page in one test
  for (const path of INDEXABLE) {
    await page.goto(path);
    const footer = page.locator("footer");
    await expect(footer, path).toContainText(site.name);
    await expect(footer.locator(`a[href="tel:+${site.contact.phone}"]`), path).toContainText(site.contact.phoneDisplay);
    for (const line of site.address.lines) await expect(footer.locator("address"), path).toContainText(line);
    for (const h of site.hours) await expect(footer, path).toContainText(h.hours);
    await expect(footer.getByRole("link", { name: /Instagram/ }).first(), path).toHaveAttribute("href", site.social.instagram.url);
  }
});
