import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { navRoutes } from "../app/config/navigation";
import { site } from "../app/config/site";
import { detailPages, pillarPages } from "../app/content/en/pages";
import { reviews } from "../app/content/en/reviews";
import { scrollThrough, settleAnimations, trackErrors, width } from "./helpers";

/**
 * Phase 2 — every page in the site shell: loads, is unique, accessible,
 * responsive, internally linked, and makes no unsupported claims.
 */

const ALL = navRoutes.map((r) => r.path);

test.describe("every route", () => {
  for (const path of ALL) {
    test(`${path}: loads cleanly with one h1, breadcrumbs, no overflow, no broken images`, async ({ page }) => {
      const errors = trackErrors(page);
      const res = await page.goto(path, { waitUntil: "networkidle" });
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.getByRole("navigation", { name: "Breadcrumb" })).toBeVisible();
      await expect(page.locator("main#main")).toBeVisible();
      await scrollThrough(page);
      await page.waitForLoadState("networkidle");
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow, "horizontal overflow").toBeLessThanOrEqual(0);
      const broken = await page.$$eval("img", (imgs) => imgs.filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.currentSrc || i.src));
      expect(broken).toEqual([]);
      expect(errors).toEqual([]);
    });
  }
});

test("every route has a unique title and meta description", async ({ page }) => {
  test.skip(width(page) !== 1440, "checked once");
  test.setTimeout(120_000); // visits every page in one test
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  for (const path of ALL) {
    await page.goto(path);
    const title = await page.title();
    const description = (await page.locator('meta[name="description"]').getAttribute("content")) ?? "";
    expect(title, path).toContain(site.name);
    expect(description.length, path).toBeGreaterThan(60);
    expect(titles.has(title), `duplicate title on ${path}`).toBe(false);
    expect(descriptions.has(description), `duplicate description on ${path}`).toBe(false);
    titles.add(title);
    descriptions.add(description);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `${site.url}${path}`);
  }
});

test("all internal links across the site resolve", async ({ page, request }) => {
  test.skip(width(page) !== 1440, "checked once");
  test.setTimeout(120_000); // visits every page in one test
  const seen = new Set<string>();
  for (const path of ["/", ...ALL]) {
    await page.goto(path);
    const hrefs = await page.$$eval("a[href^='/']", (as) => as.map((a) => a.getAttribute("href")!.split("#")[0].split("?")[0] || "/"));
    for (const h of hrefs) seen.add(h);
  }
  for (const href of seen) {
    const r = await request.get(href);
    expect(r.status(), `link ${href}`).toBe(200);
  }
});

test.describe("accessibility of new pages", () => {
  // One representative page per page type, at every width.
  for (const path of ["/pets", "/pets/birds", "/aquatics", "/aquatics/setup-maintenance", "/pet-spa", "/pet-spa/grooming", "/services", "/gallery", "/reviews", "/about", "/contact"]) {
    test(`${path} passes axe (WCAG 2.2 A/AA)`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(path, { waitUntil: "networkidle" });
      await scrollThrough(page);
      await settleAnimations(page);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .options({ rules: { "label-content-name-mismatch": { enabled: true } } })
        .analyze();
      const summary = results.violations.map((v) => `${v.id}: ${v.nodes.length} × ${v.help}\n   ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join("\n   ")}`);
      expect(summary, summary.join("\n")).toEqual([]);
    });
  }
});

test("reduced motion: page heroes are fully visible with no ambient animation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const path of ["/pets", "/aquatics", "/pet-spa", "/contact"]) {
    await page.goto(path, { waitUntil: "networkidle" });
    await expect(page.locator("#page-title")).toBeVisible();
    const animations = await page.$$eval(".animate-drift", (els) => els.map((e) => getComputedStyle(e).animationName));
    expect(animations.every((a) => a === "none"), path).toBe(true);
  }
});

test.describe("three pillars", () => {
  test("pillar pages link to all of their detail pages", async ({ page }) => {
    for (const p of pillarPages) {
      await page.goto(p.path);
      for (const slug of p.explore) {
        const d = detailPages.find((x) => x.slug === slug)!;
        await expect(page.locator(`main a[href="${d.path}"]`).first(), `${p.path} → ${d.path}`).toBeVisible();
      }
    }
  });

  test("dropdowns list every page of each pillar (desktop)", async ({ page }) => {
    test.skip(width(page) < 1200, "inline nav only from 1200px");
    await page.goto("/", { waitUntil: "networkidle" });
    for (const [label, count] of [["Pets", 5], ["Aquatics", 5], ["Pet Spa", 2]] as const) {
      const button = page.getByRole("banner").getByRole("button", { name: label });
      await button.click();
      await expect(button).toHaveAttribute("aria-expanded", "true");
      const panel = page.locator(`#${await button.getAttribute("aria-controls")}`.replace(/:/g, "\\:"));
      await expect(panel.getByRole("link")).toHaveCount(count + 1); // + "All …" link
      await page.keyboard.press("Escape");
    }
  });

  test("mobile menu reaches every pillar page", async ({ page }) => {
    test.skip(width(page) >= 1200, "menu button only below 1200px");
    await page.goto("/", { waitUntil: "networkidle" });
    await page.locator('button[aria-controls="mobile-menu"]').click();
    const dialog = page.getByRole("dialog");
    await dialog.getByText("Aquatics", { exact: true }).click();
    await dialog.getByRole("link", { name: "Setup & Maintenance" }).click();
    await expect(page).toHaveURL(/\/aquatics\/setup-maintenance$/);
    await expect(page.locator("h1")).toContainText("Set up well.");
  });
});

test.describe("content safety", () => {
  test("no unsupported marketing claims in Sri Sai's own copy", async ({ page }) => {
    test.skip(width(page) !== 1440, "checked once");
    test.setTimeout(120_000); // visits every page in one test
  test.setTimeout(120_000); // visits every page in one test
    for (const path of ["/", ...ALL]) {
      await page.goto(path);
      // Customers' own words (blockquotes) are excluded — only our copy is checked.
      const own = await page.locator("main").evaluate((m) => {
        const clone = m.cloneNode(true) as HTMLElement;
        clone.querySelectorAll("blockquote").forEach((b) => b.remove());
        return clone.innerText.toLowerCase();
      });
      for (const claim of ["best pet shop", "#1", "number one", "largest", "cheapest", "most trusted", "guarantee", "certified", "award", "buy now", "add to cart", "checkout"]) {
        expect(own, `${path}: "${claim}"`).not.toContain(claim);
      }
      // The only confirmed tenure is "18 years of experience" (owner, Phase 4) — any other number of years fails.
      for (const m of own.matchAll(/(\d+)\s*\+?\s*years?(\s+\w+)?/g)) {
        expect(`${m[1]} years${m[2] ?? ""}`, `${path}: "${m[0]}"`).toBe("18 years of");
      }
    }
  });

  test("Pet Spa pages offer only grooming and bathing, with no animal types", async ({ page }) => {
    for (const path of ["/pet-spa", "/pet-spa/grooming", "/pet-spa/bathing"]) {
      await page.goto(path);
      const text = await page.locator("main").innerText();
      expect(text, path).not.toMatch(/\b(dogs?|cats?|rabbits?|birds?|puppy|puppies|kittens?|breeds?)\b/i);
      for (const word of ["nail trim", "haircut", "dental", "teeth", "tick", "package", "pickup", "pick-up", "home grooming", "veterinary", "boarding", "training"]) {
        expect(text.toLowerCase(), `${path}: ${word}`).not.toMatch(new RegExp(`\\b${word}\\b`));
      }
    }
  });

  test("every quoted review on the site is verbatim from a stored Google review", async ({ page }) => {
    test.setTimeout(120_000); // visits every page in one test
    for (const path of ["/", ...ALL]) {
      await page.goto(path);
      const quotes = await page.locator("main figure").evaluateAll((figs) =>
        figs
          .map((f) => ({ q: f.querySelector("blockquote")?.textContent?.trim() ?? "", by: f.querySelector("figcaption")?.textContent ?? "" }))
          .filter((x) => x.q && /Google/.test(x.by)),
      );
      for (const { q, by } of quotes) {
        const text = q.replace(/^“|”$/g, "");
        const match = reviews.find((r) => by.includes(r.name) && r.text.includes(text));
        expect(match, `${path}: “${text.slice(0, 50)}…” by ${by}`).toBeDefined();
      }
    }
  });

  test("contact details are verified and WhatsApp stays a placeholder", async ({ page }) => {
    await page.goto("/contact");
    const main = page.locator("main");
    await expect(main.getByRole("link", { name: site.contact.phoneDisplay })).toHaveAttribute("href", `tel:+${site.contact.phone}`);
    for (const line of site.address.lines) await expect(main.locator("address")).toContainText(line);
    for (const h of site.hours) await expect(main).toContainText(h.hours);
    await expect(main.getByRole("link", { name: /Get directions/ }).first()).toHaveAttribute("href", site.google.directions);
    await expect(main.getByRole("link", { name: /Follow us on Instagram/ })).toHaveAttribute("href", site.social.instagram.url);
    await expect(main.locator('[data-placeholder="[WHATSAPP]"]')).toBeVisible();
    // No standalone WhatsApp button on the contact page until the number is confirmed.
    await expect(main.locator('a[href^="https://wa.me"]')).toHaveCount(0);
    // No WhatsApp link anywhere carries a number that hasn't been confirmed.
    const wa = await page.$$eval('a[href^="https://wa.me"]', (as) => as.map((a) => a.getAttribute("href")));
    for (const h of wa) expect(h).toMatch(/^https:\/\/wa\.me\/\?text=/);
  });

  test("enquiry links pre-select the right service on the contact form", async ({ page }) => {
    await page.goto("/pet-spa/bathing", { waitUntil: "networkidle" });
    await page.locator("main").getByRole("link", { name: "Enquire about Pet Bathing" }).click();
    await expect(page).toHaveURL(/\/contact\?service=Pet%20Bathing#enquiry$/);
    await page.waitForLoadState("networkidle");
    await expect(page.getByRole("combobox", { name: /Interested in/ })).toHaveValue("Pet Bathing");
    // Spa selection reveals the neutral pet-type field.
    await expect(page.getByText("Tell us what kind of pet you have.")).toBeVisible();
  });

  test("enquiry form is grouped into details and enquiry, with spa fields inside the enquiry group", async ({ page }) => {
    await page.goto(`/contact?service=${encodeURIComponent("Pet Spa / Grooming")}#enquiry`, { waitUntil: "networkidle" });
    const groups = page.getByRole("group");
    await expect(groups.filter({ hasText: "Your details" })).toContainText("Name");
    const enquiry = groups.filter({ hasText: "Your enquiry" });
    await expect(enquiry.getByRole("combobox", { name: /Interested in/ })).toHaveValue("Pet Spa / Grooming");
    await expect(enquiry.getByText("Tell us what kind of pet you have.")).toBeVisible();
  });
});
