import { expect, test } from "@playwright/test";

const enter = async (page: import("@playwright/test").Page, path = "/") => {
  await page.goto(path);
  await page.getByRole("button", { name: "I am 18 or older" }).click();
};

test("age gate blocks until confirmed and is remembered", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.getByRole("button", { name: "I am 18 or older" }).click();
  await expect(page.getByRole("dialog")).toBeHidden();
  await page.reload();
  await expect(page.getByRole("dialog")).toBeHidden();
});

test("discreet mode hides product names and retitles the tab", async ({ page }) => {
  await enter(page, "/shop");
  await expect(page.getByRole("heading", { name: "Luna" })).toBeVisible();
  await page.getByRole("switch", { name: /discreet/i }).click();
  await expect(page.getByRole("heading", { name: "Pebble 01" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Luna" })).toHaveCount(0);
  await expect(page).toHaveTitle("Notes");
});

test("mood filter narrows the collection", async ({ page }) => {
  await enter(page, "/shop");
  const all = await page.locator("article.card").count();
  await page.getByRole("link", { name: "Together", exact: true }).last().click();
  await expect(page).toHaveURL(/mood=together/);
  const filtered = await page.locator("article.card").count();
  expect(filtered).toBeGreaterThan(0);
  expect(filtered).toBeLessThan(all);
});

test("add to bag, change quantity, persists on reload", async ({ page }) => {
  await enter(page, "/product/luna-pebble");
  await page.getByRole("button", { name: "Add to bag" }).click();
  const bag = page.getByRole("complementary", { name: "Your bag" });
  await expect(bag.getByText("$89.00").first()).toBeVisible();
  await bag.getByRole("button", { name: "Increase quantity" }).click();
  await expect(bag.getByText("$178.00")).toBeVisible();
  await page.reload();
  await expect(page.getByRole("button", { name: /Open bag, 2 items/ })).toBeVisible();
});
