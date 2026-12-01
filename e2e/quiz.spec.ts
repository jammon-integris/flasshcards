import { expect, test } from "@playwright/test";
import { cardsInCategory, categories } from "../src/data/flashcards";

test.describe("quiz category selection", () => {
  test("lists quiz types and categories, then opens the chosen quiz", async ({
    page,
  }) => {
    await page.goto("/");
    await page.getByRole("link", { name: /Quiz Mode/ }).click();

    await expect(page).toHaveURL("/quiz");
    await expect(page.getByRole("heading", { name: "Quiz Mode" })).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Multiple Choice" }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Fill in the Blank" }),
    ).toBeVisible();

    const multipleChoice = page.getByRole("navigation", {
      name: "Multiple Choice",
    });
    await expect(multipleChoice.getByRole("link")).toHaveCount(categories.length);

    await multipleChoice.getByRole("link", { name: "Food", exact: true }).click();

    await expect(page).toHaveURL("/quiz/food?type=multiple-choice");
    await expect(page.getByText("Quiz", { exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Food" })).toBeVisible();
    await expect(page.locator(".flashcard")).toHaveCount(0);
  });

  for (const category of categories) {
    test(`${category.label} stays in quiz mode`, async ({ page }) => {
      await page.goto("/quiz");
      await page
        .getByRole("navigation", { name: "Multiple Choice" })
        .getByRole("link", { name: category.label, exact: true })
        .click();

      await expect(page).toHaveURL(`/quiz/${category.id}?type=multiple-choice`);
      await expect(
        page.getByRole("heading", { name: category.label }),
      ).toBeVisible();
      await expect(page).not.toHaveURL(new RegExp(`/study/${category.id}`));
      await expect(page.locator(".flashcard")).toHaveCount(0);
    });
  }

  test("multiple choice shows four options and says whether the choice is right", async ({
    page,
  }) => {
    const card = cardsInCategory("animals")[0];
    await page.goto("/quiz/animals?type=multiple-choice");

    await expect(page.getByText(card.spanish, { exact: true })).toBeVisible();
    const options = page.getByRole("group", { name: "English options" });
    await expect(options.getByRole("button")).toHaveCount(4);
    await expect(
      options.getByRole("button", { name: card.english, exact: true }),
    ).toBeVisible();

    await options
      .getByRole("button", { name: card.quiz.options[0], exact: true })
      .click();
    await expect(page.getByRole("status")).toHaveText(
      `Wrong — the answer was: ${card.english}`,
    );

    await page.getByRole("button", { name: "Next" }).click();
    const nextCard = cardsInCategory("animals")[1];
    await expect(page.getByText(nextCard.spanish, { exact: true })).toBeVisible();
    await page
      .getByRole("group", { name: "English options" })
      .getByRole("button", { name: nextCard.english, exact: true })
      .click();
    await expect(page.getByRole("status")).toHaveText("Correct!");
  });

  test("fill in the blank ignores letter case", async ({ page }) => {
    const card = cardsInCategory("animals")[0];
    await page.goto("/quiz");
    await page
      .getByRole("navigation", { name: "Fill in the Blank" })
      .getByRole("link", { name: "Animals", exact: true })
      .click();

    await expect(page).toHaveURL("/quiz/animals?type=fill-in-the-blank");
    await expect(page.getByText(card.spanish, { exact: true })).toBeVisible();
    await page.getByLabel("English translation").fill(card.english.toUpperCase());
    await page.getByRole("button", { name: "Check" }).click();
    await expect(page.getByRole("status")).toHaveText("Correct!");
  });

  test("fill in the blank tells you the answer when it is wrong", async ({
    page,
  }) => {
    const card = cardsInCategory("verbs")[0];
    await page.goto("/quiz/verbs?type=fill-in-the-blank");
    await page.getByLabel("English translation").fill("to sleep");
    await page.getByRole("button", { name: "Check" }).click();
    await expect(page.getByRole("status")).toHaveText(
      `Wrong — the answer was: ${card.english}`,
    );
  });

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
