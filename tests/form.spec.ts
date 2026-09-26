import { expect, test } from "@playwright/test";

type W = Window & { __opened: string[] };

test.beforeEach(async ({ page }) => {
  // Capture the WhatsApp URL instead of opening a new tab.
  await page.addInitScript(() => {
    (window as unknown as W).__opened = [];
    window.open = ((url: string) => {
      (window as unknown as W).__opened.push(url);
      return {} as Window;
    }) as typeof window.open;
  });
  await page.goto("/design-system", { waitUntil: "networkidle" });
});

const form = (page: import("@playwright/test").Page) => page.getByRole("form", { name: "Enquiry" });

test("empty submit shows inline errors and focuses the first invalid field", async ({ page }) => {
  const f = form(page);
  await f.getByRole("button", { name: "Send Enquiry" }).click();
  await expect(f.getByText("Please enter your name.")).toBeVisible();
  await expect(f.getByText("Please choose the type of enquiry.")).toBeVisible();
  const name = f.getByRole("textbox", { name: /^Name/ });
  await expect(name).toBeFocused();
  await expect(name).toHaveAttribute("aria-invalid", "true");
  await expect(f.getByText("valid email")).toHaveCount(0);
});

test("valid enquiry opens WhatsApp with all details pre-filled", async ({ page }) => {
  const f = form(page);
  await f.getByRole("textbox", { name: /^Name/ }).fill("Test Visitor");
  await f.getByRole("textbox", { name: /Phone/ }).fill("+91 98765 43210");
  await f.getByRole("combobox", { name: /Interested in/ }).selectOption("Aquarium / Fish");
  await f.getByRole("combobox", { name: /Type of enquiry/ }).selectOption("Aquarium setup (home or workspace)");
  await f.getByRole("textbox", { name: /Message/ }).fill("Lobby feature wall, approx 8 ft.");
  await f.getByRole("button", { name: "Send Enquiry" }).click();

  await expect(page.getByRole("status")).toContainText("ready in WhatsApp");
  const opened = await page.evaluate(() => (window as unknown as W).__opened);
  expect(opened).toHaveLength(1);
  expect(opened[0]).toMatch(/^https:\/\/wa\.me\//);
  const text = decodeURIComponent(opened[0].split("text=")[1]);
  for (const part of ["Test Visitor", "+91 98765 43210", "Aquarium / Fish", "Aquarium setup (home or workspace)", "Lobby feature wall"]) {
    expect(text).toContain(part);
  }
  expect(text).not.toContain("Email:");
});

test("invalid phone and email are rejected", async ({ page }) => {
  const f = form(page);
  await f.getByRole("textbox", { name: /Phone/ }).fill("12345");
  await f.getByRole("textbox", { name: /^Email/ }).fill("not-an-email");
  await f.getByRole("textbox", { name: /^Name/ }).click();
  await expect(f.getByText("valid phone number")).toBeVisible();
  await expect(f.getByText("valid email address")).toBeVisible();
});

test("pet spa enquiry adds pet type and preferred time to the WhatsApp message", async ({ page }) => {
  const f = form(page);
  await expect(f.getByRole("textbox", { name: /Pet type/ })).toHaveCount(0);
  await f.getByRole("textbox", { name: /^Name/ }).fill("Spa Visitor");
  await f.getByRole("textbox", { name: /Phone/ }).fill("9876543210");
  await f.getByRole("combobox", { name: /Interested in/ }).selectOption("Pet Spa / Grooming");
  await f.getByRole("combobox", { name: /Type of enquiry/ }).selectOption("Grooming or bathing booking");
  await f.getByRole("textbox", { name: /Pet type/ }).fill("Dog");
  await f.getByRole("textbox", { name: /Preferred date/ }).fill("Saturday morning");
  await f.getByRole("button", { name: "Send Enquiry" }).click();
  const opened = await page.evaluate(() => (window as unknown as W).__opened);
  const text = decodeURIComponent(opened[0].split("text=")[1]);
  for (const part of ["Service: Pet Spa / Grooming", "Pet type: Dog", "Preferred date/time: Saturday morning"]) expect(text).toContain(part);
});
