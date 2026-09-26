import type { Page } from "@playwright/test";

/** Collects console errors and uncaught page errors for a test. */
export function trackErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("pageerror", (e) => errors.push(e.message));
  return errors;
}

export const width = (page: Page) => page.viewportSize()!.width;

/** Scrolls through the page so lazy images and in-view reveals trigger. */
export async function scrollThrough(page: Page, step = 600) {
  await page.evaluate(async (s) => {
    for (let y = 0; y < document.body.scrollHeight; y += s) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 40));
    }
  }, step);
}

export const PAGES = ["/", "/design-system"];

/**
 * Waits until no finite animation is running (e.g. reveal fades), so
 * measurements such as colour contrast see the settled page, not a frame
 * mid-transition. Infinite ambient loops are ignored.
 */
export async function settleAnimations(page: Page) {
  await page.waitForFunction(
    () =>
      document.getAnimations().every((a) => {
        const t = a.effect?.getComputedTiming();
        return a.playState !== "running" || t?.iterations === Infinity;
      }),
    undefined,
    { timeout: 10_000 },
  );
}
