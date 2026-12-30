import { expect, test } from "@playwright/test";

test("home has one h1 and links to services", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.getByRole("heading", { name: "Training for every kind of learner" })).toBeVisible();
  await page.getByRole("link", { name: "See our services" }).click();
  await expect(page).toHaveURL(/\/services$/);
  await expect(page.getByRole("heading", { name: "Training for people with a physical or intellectual disability" })).toBeVisible();
});

test("reading options apply and persist", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /Reading options/ }).click();
  await page.getByLabel("Largest").check();
  await page.getByLabel("High contrast").check();
  const html = page.locator("html");
  await expect(html).toHaveAttribute("data-size", "2");
  await expect(html).toHaveAttribute("data-contrast", "high");
  await page.reload();
  await expect(html).toHaveAttribute("data-size", "2");
  await expect(html).toHaveAttribute("data-contrast", "high");
});

test("article topic filter narrows the list", async ({ page }) => {
  await page.goto("/articles");
  const all = await page.locator("article.acard").count();
  await page.getByRole("link", { name: "Aids and equipment" }).click();
  await expect(page).toHaveURL(/topic=toys/);
  const filtered = await page.locator("article.acard").count();
  expect(filtered).toBeGreaterThan(0);
  expect(filtered).toBeLessThan(all);
});

test("service page pre-fills the contact form", async ({ page }) => {
  await page.goto("/services/staff-essentials");
  await page.getByRole("link", { name: "Request a proposal" }).last().click();
  await expect(page.getByLabel("What are you interested in?")).toHaveValue("staff-essentials");
});

test("contact form shows a focused error summary, then sends", async ({ page }) => {
  await page.goto("/contact");
  await page.waitForLoadState("networkidle"); // form needs hydration
  await page.getByRole("button", { name: "Send enquiry" }).click();
  const alert = page.getByRole("alert").filter({ hasText: "Please check" });
  await expect(alert).toBeFocused();
  await expect(alert.getByRole("link", { name: "Please tell us your name." })).toBeVisible();
  await page.getByLabel(/Your name/).fill("Sam Test");
  await page.getByLabel(/Email or phone/).fill("sam@example.org");
  await page.getByRole("button", { name: "Send enquiry" }).click();
  await expect(page.getByText("Thank you, we've got your message.")).toBeVisible();
});
