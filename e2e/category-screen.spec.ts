import { expect, test } from "@playwright/test";
import { categories } from "../src/data/flashcards";

const modes = [
  { id: "study", label: "Study", listHeading: "Study Mode" },
  { id: "quiz", label: "Quiz", listHeading: "Quiz Mode" },
] as const;

test.describe("shared category screen", () => {
  for (const mode of modes) {
    for (const category of categories) {
      test(`${mode.label} ${category.label} shows the mode, the category, and returns to its own list`, async ({
        page,
      }) => {
        await page.goto(`/${mode.id}/${category.id}`);

        await expect(page.getByText(mode.label, { exact: true })).toBeVisible();
        await expect(
          page.getByRole("heading", { name: category.label, exact: true }),
        ).toBeVisible();

        // Study fills the frame with a card. Quiz renders the frame alone.
        if (mode.id === "study") {
          await expect(page.getByText("Click the card to flip it.")).toBeVisible();
          await expect(page.locator(".flashcard")).toHaveCount(1);
        } else {
          await expect(page.getByText("Click the card to flip it.")).toHaveCount(0);
          await expect(page.locator(".flashcard")).toHaveCount(0);
        }

        await page.getByRole("link", { name: "Back to categories" }).click();
        await expect(page).toHaveURL(`/${mode.id}`);
        await expect(
          page.getByRole("heading", { name: mode.listHeading }),
        ).toBeVisible();
      });
    }

    test(`${mode.label} unknown category hides the card and stays in ${mode.id}`, async ({
      page,
    }) => {
      await page.goto(`/${mode.id}/plants`);

      await expect(
        page.getByRole("heading", { name: "Unknown category" }),
      ).toBeVisible();
      await expect(page.getByText(mode.label, { exact: true })).toHaveCount(0);
      await expect(page.getByText("Click the card to flip it.")).toHaveCount(0);
      await expect(page.locator(".flashcard")).toHaveCount(0);

      await page.getByRole("link", { name: "Back to categories" }).click();
      await expect(page).toHaveURL(`/${mode.id}`);
      await expect(
        page.getByRole("heading", { name: mode.listHeading }),
      ).toBeVisible();
    });
  }
});
