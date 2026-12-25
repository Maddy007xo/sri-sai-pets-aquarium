import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";
import { createChatHandler } from "../server/chat/handler.ts";

/**
 * Noah in the browser. The real server rules run (createChatHandler) with a
 * scripted stand-in for the AI, so no key or network is needed.
 */
const ANSWERS: [RegExp, string, string][] = [
  [/grooming/i, "answer", "Grooming keeps coats neat and comfy. It suits pets with long or fluffy hair!"],
  [/bathe/i, "answer", "Every few weeks suits most dogs. Brush first so the coat doesn't tangle!"],
  [/cricket/i, "offtopic", "I only chase tennis balls, not scores! Shall we talk about pets instead?"],
];

async function mock(page: Page, ai: "ok" | "down" = "ok") {
  const forms: URLSearchParams[] = [];
  const handle = createChatHandler(async ({ turns }) => {
    if (ai === "down") throw new Error("test: AI down");
    const hit = ANSWERS.find(([re]) => re.test(turns.at(-1)!.text));
    return JSON.stringify({ topic: hit?.[1] ?? "answer", reply: hit?.[2] ?? "Woof! Tell me more about your home and your day." });
  });
  await page.route("**/api/chat", async (route) => {
    const res = await handle(new Request("http://shop.test/api/chat", { method: "POST", body: route.request().postData() }), "test");
    await route.fulfill({ status: res.status, contentType: "application/json", body: await res.text() });
  });
  await page.route("**/enquiry-form.html", async (route) => {
    forms.push(new URLSearchParams(route.request().postData() ?? ""));
    await route.fulfill({ status: 200, body: "ok" });
  });
  return forms;
}

const mascot = (page: Page) => page.getByRole("button", { name: "Chat with Noah, our AI pet helper" });
const panel = (page: Page) => page.getByRole("dialog", { name: /Noah/ });
async function open(page: Page, path = "/") {
  await page.goto(path);
  await expect(async () => {
    if (!(await panel(page).isVisible())) await mascot(page).click({ timeout: 5000 });
    await expect(panel(page)).toBeVisible({ timeout: 2000 });
  }).toPass();
}
async function ask(page: Page, text: string) {
  await page.getByLabel("Message Noah").fill(text);
  await page.keyboard.press("Enter");
  await expect(page.getByRole("img", { name: "Noah is typing" })).toHaveCount(0);
}
const log = (page: Page) => page.getByRole("log");

test("answers a service question, a care question and an off-topic one", async ({ page }) => {
  await mock(page);
  await open(page);
  await ask(page, "What is grooming and who does it suit?");
  await expect(log(page)).toContainText("Grooming keeps coats neat");
  await ask(page, "How often should I bathe my dog?");
  await expect(log(page)).toContainText("Every few weeks");
  await ask(page, "Who won the cricket match?");
  await expect(log(page)).toContainText("talk about pets instead");
  await expect(page.getByRole("form", { name: "Get a callback" })).toHaveCount(0);
});

test("price, insisting, availability and where-to-get all become enquiries", async ({ page }) => {
  await mock(page);
  await open(page);
  await ask(page, "How much is a parrot?");
  const form = page.getByRole("form", { name: "Get a callback" });
  await expect(form.getByLabel("What are you looking for?")).toHaveValue("How much is a parrot?");
  await expect(log(page).getByRole("link", { name: /Call/ })).toHaveAttribute("href", "tel:+919360365551");
  await expect(log(page).getByRole("link", { name: "WhatsApp" })).toHaveAttribute("href", /^https:\/\/wa\.me\/919360365551\?text=.*parrot/);

  await form.getByRole("button", { name: "Not now" }).click();
  await expect(form).toHaveCount(0);
  for (const q of ["just a rough figure", "please tell me approximately", "Do you have it in stock?", "Where can I get this bird?"]) {
    await ask(page, q);
    await expect(form, "the form does not keep popping up").toHaveCount(0);
  }
  await expect(log(page).getByRole("link", { name: /Call/ })).toHaveCount(5);
  expect(await log(page).innerText()).not.toMatch(/₹|\bRs\b/);
  // …but it is one tap away.
  await log(page).getByRole("button", { name: "Request a callback" }).click();
  await expect(form).toBeVisible();
});

test("callback form: checks the number, needs consent, sends a summary, confirms", async ({ page }) => {
  const forms = await mock(page);
  await open(page, "/pets/birds");
  await ask(page, "Do you have lovebirds?");
  const form = page.getByRole("form", { name: "Get a callback" });
  const send = form.getByRole("button", { name: "Send to the team" });
  await form.getByLabel("Your name").fill("Priya");
  await form.getByLabel("Mobile number").fill("12345");
  await send.click();
  await expect(form).toContainText("valid 10-digit Indian mobile number");
  await expect(form).toContainText("Please tick this");
  for (const bad of ["5876543210", "98765432101", "98765abc10"]) {
    await form.getByLabel("Mobile number").fill(bad);
    await send.click();
    await expect(form.getByLabel("Mobile number"), bad).toHaveAttribute("aria-invalid", "true");
  }
  expect(forms).toHaveLength(0);

  await form.getByLabel("Mobile number").fill("+91 98765 43210");
  await form.getByLabel("Best time to call").selectOption({ index: 3 });
  await form.getByLabel(/I agree to be contacted/).check();
  await send.click();
  await expect(log(page)).toContainText("thank you Priya");
  await expect(form).toHaveCount(0);
  expect(forms).toHaveLength(1);
  const sent = Object.fromEntries(forms[0]);
  expect(sent).toMatchObject({ "form-name": "noah-callback", "bot-field": "", name: "Priya", mobile: "+91 9876543210", "looking-for": "Do you have lovebirds?", page: "/pets/birds" });
  expect(sent["call-time"]).toContain("Evening");
  expect(sent["chat-summary"]).toContain("Do you have lovebirds?");
});

test("the form Netlify reads has every field the chat sends", async ({ page, request }) => {
  const forms = await mock(page);
  const html = await (await request.get("/enquiry-form.html")).text();
  await open(page);
  await page.getByRole("button", { name: "Request a callback" }).click();
  await page.getByLabel("Your name").fill("Kumar");
  await page.getByLabel("Mobile number").fill("9876543210");
  await page.getByLabel("What are you looking for?").fill("Tank setup");
  await page.getByLabel(/I agree/).check();
  await page.getByRole("button", { name: "Send to the team" }).click();
  await expect(log(page)).toContainText("thank you Kumar");
  expect(html).toContain('name="noah-callback"');
  for (const key of forms[0].keys()) if (key !== "form-name") expect(html, key).toContain(`name="${key}"`);
});

test("if the AI is down, phone, WhatsApp and callback still work", async ({ page }) => {
  await mock(page, "down");
  await open(page);
  await ask(page, "What do rabbits eat?");
  await expect(log(page).getByRole("link", { name: /Call/ })).toBeVisible();
  await expect(log(page).getByRole("link", { name: "WhatsApp" })).toBeVisible();
  await log(page).getByRole("button", { name: "Request a callback" }).click();
  await expect(page.getByRole("form", { name: "Get a callback" })).toBeVisible();
});

test("closes with X and Esc, keeps the chat when reopened, never opens itself", async ({ page }) => {
  await mock(page);
  await page.goto("/");
  await expect(mascot(page)).toBeVisible();
  await expect(page.locator(".noah-bubble")).toBeVisible({ timeout: 12_000 });
  await expect(panel(page)).toHaveCount(0);

  await open(page);
  await page.getByRole("button", { name: "Our products" }).click();
  await expect(log(page)).toContainText("Here's what our shop is all about");
  await page.keyboard.press("Escape");
  await expect(panel(page)).toHaveCount(0);
  await expect(mascot(page)).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(log(page)).toContainText("Here's what our shop is all about");
  await page.getByRole("button", { name: "Close chat" }).click();
  await expect(panel(page)).toHaveCount(0);
});

test("the open chat fits the screen and passes accessibility checks", async ({ page }) => {
  await mock(page);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await open(page);
  await ask(page, "How much is a parrot?");
  const box = (await panel(page).boundingBox())!;
  const view = page.viewportSize()!;
  expect(box.x).toBeGreaterThanOrEqual(0);
  expect(box.y).toBeGreaterThanOrEqual(0);
  expect(box.x + box.width).toBeLessThanOrEqual(view.width);
  expect(box.y + box.height).toBeLessThanOrEqual(view.height);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  expect(await page.locator(".noah-panel").evaluate((e) => getComputedStyle(e).animationName)).toBe("none");
  const { violations } = await new AxeBuilder({ page }).include(".noah-panel").withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
  expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(", ")}`)).toEqual([]);
});

test("Noah covers no other button, link or bar on the first screen", async ({ page }) => {
  for (const path of ["/", "/contact", "/pets"]) {
    await page.goto(path, { waitUntil: "networkidle" });
    await expect(mascot(page)).toBeVisible();
    await page.waitForTimeout(2000); // entrance, then finding a clear spot
    const hit = await page.evaluate(() => {
      const n = document.querySelector(".noah-dock")!.getBoundingClientRect();
      // Compare with the visible text and icons, not the padding around them.
      const parts = (el: Element) => {
        const boxes = [...el.querySelectorAll("svg")].map((s) => s.getBoundingClientRect());
        const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        const r = document.createRange();
        while (walk.nextNode()) {
          r.selectNodeContents(walk.currentNode);
          boxes.push(...r.getClientRects());
        }
        return boxes.filter((b) => b.width > 1);
      };
      return [...document.querySelectorAll("main a, main button, nav a, a[aria-label='WhatsApp Us']")]
        .filter((el) => el.checkVisibility({ visibilityProperty: true, opacityProperty: true }))
        .filter((el) => parts(el).some((b) => Math.min(b.right, n.right) - Math.max(b.left, n.left) > 1 && Math.min(b.bottom, n.bottom) - Math.max(b.top, n.top) > 1))
        .map((el) => el.textContent || el.getAttribute("aria-label"));
    });
    expect(hit, path).toEqual([]);
  }
});

test("Noah has no background, hops, and comes back after the chat closes", async ({ page }) => {
  await mock(page);
  await page.goto("/");
  await expect(mascot(page)).toBeVisible();
  for (const c of [".noah-dock", ".noah-button", ".noah-lean", ".noah"]) {
    const css = await page.locator(c).first().evaluate((e) => { const s = getComputedStyle(e); return [s.backgroundColor, s.backgroundImage, s.borderTopWidth, s.boxShadow]; });
    expect(css, c).toEqual(["rgba(0, 0, 0, 0)", "none", "0px", "none"]);
  }
  // The hop is short, so look for it in the same breath as the click.
  const hopped = await mascot(page).evaluate(async (b: HTMLButtonElement) => {
    b.click();
    await new Promise((r) => setTimeout(r, 60));
    return document.querySelectorAll(".noah-hop").length;
  });
  expect(hopped).toBe(1);
  await expect(panel(page)).toBeVisible();
  await expect(panel(page).locator("header .noah")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(mascot(page)).toBeVisible();
  await expect(page.locator(".noah-hop")).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test("Noah stays at exactly the same spot while scrolling, and pops in only once", async ({ page }) => {
  await mock(page);
  await page.addInitScript(() => {
    const w = window as unknown as { entrances: number };
    w.entrances = 0;
    addEventListener("animationstart", (e) => e.animationName === "noah-enter" && w.entrances++, true);
  });
  const entrances = () => page.evaluate(() => (window as unknown as { entrances: number }).entrances);
  const spot = () =>
    page.evaluate(() => {
      const box = (s: string) => {
        const r = document.querySelector(s)!.getBoundingClientRect();
        return [r.x, r.y, r.width, r.height].map((n) => Math.round(n * 10) / 10).join();
      };
      return [".noah-dock", ".noah-button", ".noah-head"].map(box).join(" | ");
    });
  await page.goto("/", { waitUntil: "networkidle" });
  await expect(page.locator(".noah-enter")).toHaveCount(0, { timeout: 10_000 }); // entrance finished
  const home = await spot();
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (const y of [120, 900, height / 2, height, height / 3, 0]) {
    await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), y);
    for (const wait of [30, 250]) {
      await page.waitForTimeout(wait);
      expect(await spot(), `scrolled to ${y}`).toBe(home);
      await expect(mascot(page)).toBeVisible();
    }
  }
  // Neither another page nor closing the chat plays the entrance again.
  await page.locator('footer a[href="/gallery"]').click();
  await expect(page).toHaveURL(/\/gallery$/);
  expect(await spot()).toBe(home);
  await mascot(page).click();
  await expect(panel(page)).toBeVisible();
  await page.getByRole("button", { name: "Close chat" }).click();
  await expect(mascot(page)).toBeVisible();
  expect(await entrances()).toBe(1);
});

test("at the end of the page Noah and WhatsApp cover nothing in the footer", async ({ page }) => {
  for (const path of ["/", "/contact"]) {
    await page.goto(path, { waitUntil: "networkidle" });
    await expect(mascot(page)).toBeVisible();
    await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }));
    await page.waitForTimeout(1500);
    const hit = await page.evaluate(() => {
      const floating = [...document.querySelectorAll(".noah-dock, a[aria-label='WhatsApp Us']")].map((e) => e.getBoundingClientRect()).filter((r) => r.width);
      const walk = document.createTreeWalker(document.querySelector("footer")!, NodeFilter.SHOW_TEXT);
      const range = document.createRange();
      const covered: string[] = [];
      while (walk.nextNode()) {
        range.selectNodeContents(walk.currentNode);
        for (const b of range.getClientRects()) if (b.width > 1 && floating.some((n) => Math.min(b.right, n.right) - Math.max(b.left, n.left) > 1 && Math.min(b.bottom, n.bottom) - Math.max(b.top, n.top) > 1)) covered.push(walk.currentNode.textContent!);
      }
      return covered;
    });
    expect(hit, path).toEqual([]);
  }
});
