import { expect, test } from "@playwright/test";
import { cardsInCategory } from "../src/data/flashcards";

test.describe("statistics", () => {
  test("counts study and quiz answers and keeps them after refresh", async ({
    page,
  }) => {
    const animal = cardsInCategory("animals")[0];
    const food = cardsInCategory("food")[0];

    await page.goto("/quiz/animals?type=multiple-choice");
    await page
      .getByRole("group", { name: "English options" })
      .getByRole("button", { name: animal.english, exact: true })
      .click();

    await page.goto("/study/food");
    await page.getByRole("button", { name: `Spanish ${food.spanish}` }).click();
    await page.getByRole("button", { name: "❌ Wrong" }).click();

    await page.goto("/stats");
    await expect(page.getByRole("definition")).toHaveText([
      "2",
      "1",
      "1",
      "50%",
    ]);
    await expect(page.getByRole("listitem")).toHaveText([
      "Animals: 100% correct",
      "Food: 0% correct",
      "Verbs: 0% correct",
    ]);

    await page.reload();
    await expect(page.getByRole("definition")).toHaveText([
      "2",
      "1",
      "1",
      "50%",
    ]);
    await expect(page.getByRole("listitem").nth(0)).toHaveText(
      "Animals: 100% correct",
    );

    await page.getByRole("button", { name: "Reset statistics" }).click();
    await expect(page.getByRole("definition")).toHaveText([
      "0",
      "0",
      "0",
      "0%",
    ]);
    await expect(page.getByRole("listitem")).toHaveText([
      "Animals: 0% correct",
      "Food: 0% correct",
      "Verbs: 0% correct",
    ]);

    await page.reload();
    await expect(page.getByRole("definition")).toHaveText([
      "0",
      "0",
      "0",
      "0%",
    ]);
  });
});
