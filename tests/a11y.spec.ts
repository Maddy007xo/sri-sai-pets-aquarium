import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { PAGES, scrollThrough, settleAnimations } from "./helpers";

for (const path of PAGES) {
  test(`${path} passes axe (WCAG 2.2 A/AA)`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(path, { waitUntil: "networkidle" });
    await scrollThrough(page);
    await settleAnimations(page);
    // label-content-name-mismatch (WCAG 2.5.3) is experimental in axe, so enable it explicitly.
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .options({ rules: { "label-content-name-mismatch": { enabled: true } } })
      .analyze();
    const summary = results.violations.map(
      (v) =>
        `${v.id} (${v.impact}): ${v.nodes.length} × ${v.help}\n   ${v.nodes
          .slice(0, 4)
          .map((n) => n.target.join(" "))
          .join("\n   ")}`,
    );
    expect(summary, summary.join("\n")).toEqual([]);
  });
}

test("skip link moves focus to main content", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main$/);
});

test("headings are in order on the homepage", async ({ page }) => {
  await page.goto("/");
  const levels = await page.$$eval("h1, h2, h3, h4", (hs) => hs.map((h) => Number(h.tagName[1])));
  expect(levels[0]).toBe(1);
  for (let i = 1; i < levels.length; i++) expect(levels[i] - levels[i - 1]).toBeLessThanOrEqual(1);
});
