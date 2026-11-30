import { expect, test } from "@playwright/test";

test.describe("home page", () => {
  test("links to study, quiz, and stats", async ({ page }) => {
    await page.goto("/");

    await expect(
      page.getByRole("heading", { name: "Spanish Flashcards" }),
    ).toBeVisible();

    await page.getByRole("link", { name: /Study Mode/ }).click();
    await expect(page).toHaveURL("/study");
    await expect(
      page.getByRole("heading", { name: "Study Mode" }),
    ).toBeVisible();
    await expect(
      page.getByRole("navigation", { name: "Categories" }),
    ).toBeVisible();

    await page.goto("/");
    await page.getByRole("link", { name: /Quiz Mode/ }).click();
    await expect(page).toHaveURL("/quiz");
    await expect(page.getByRole("heading", { name: "Quiz Mode" })).toBeVisible();

    await page.goto("/");
    await page.getByRole("link", { name: /Stats Page/ }).click();
    await expect(page).toHaveURL("/stats");
    await expect(
      page.getByRole("heading", { name: "Statistics" }),
    ).toBeVisible();
  });

  test("returns home from stats", async ({ page }) => {
    await page.goto("/stats");
    await page.getByRole("link", { name: "Back to home" }).click();
    await expect(page).toHaveURL("/");
    await expect(
      page.getByRole("heading", { name: "Spanish Flashcards" }),
    ).toBeVisible();
  });
});
