import { expect, test } from "@playwright/test";
import { categories } from "../src/data/flashcards";

test.describe("quiz category selection", () => {
  test("lists the same categories and opens a quiz for the one chosen", async ({
    page,
  }) => {
    await page.goto("/");
    await page.getByRole("link", { name: /Quiz Mode/ }).click();

    await expect(page).toHaveURL("/quiz");
    await expect(page.getByRole("heading", { name: "Quiz Mode" })).toBeVisible();

    const categoryNav = page.getByRole("navigation", { name: "Categories" });
    await expect(categoryNav.getByRole("link")).toHaveCount(categories.length);

    await categoryNav.getByRole("link", { name: "Food", exact: true }).click();

    await expect(page).toHaveURL("/quiz/food");
    await expect(page.getByText("Quiz", { exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Food" })).toBeVisible();
    await expect(page.locator(".flashcard")).toHaveCount(0);
  });

  for (const category of categories) {
    test(`${category.label} stays in quiz mode`, async ({ page }) => {
      await page.goto("/quiz");
      await page
        .getByRole("link", { name: category.label, exact: true })
        .click();

      await expect(page).toHaveURL(`/quiz/${category.id}`);
      await expect(
        page.getByRole("heading", { name: category.label }),
      ).toBeVisible();
      await expect(page).not.toHaveURL(new RegExp(`/study/${category.id}`));
      await expect(page.locator(".flashcard")).toHaveCount(0);
    });
  }

  test("an unknown category explains that it is not available", async ({
    page,
  }) => {
    await page.goto("/quiz/plants");
    await expect(
      page.getByRole("heading", { name: "Unknown category" }),
    ).toBeVisible();
  });

  test("returns from a quiz to the category list", async ({ page }) => {
    await page.goto("/quiz/verbs");
    await page.getByRole("link", { name: "Back to categories" }).click();
    await expect(page).toHaveURL("/quiz");
    await expect(page.getByRole("heading", { name: "Quiz Mode" })).toBeVisible();
  });
});
