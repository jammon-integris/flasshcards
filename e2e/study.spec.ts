import { expect, test, type Page } from "@playwright/test";
import { cardsInCategory, categories } from "../src/data/flashcards";

async function cardRotationY(page: Page) {
  const transform = await page
    .locator(".flashcard-inner")
    .evaluate((element) => getComputedStyle(element).transform);

  if (transform === "none") {
    return 0;
  }

  const values = transform
    .slice(transform.indexOf("(") + 1, -1)
    .split(",")
    .map((value) => Number(value.trim()));

  if (values.length < 16) {
    return 0;
  }

  const degrees = (Math.atan2(values[8], values[0]) * 180) / Math.PI;
  return degrees < 0 ? degrees + 360 : degrees;
}

test.describe("study mode", () => {
  test("lists animals, food, and verbs", async ({ page }) => {
    await page.goto("/study");

    const categoryNav = page.getByRole("navigation", { name: "Categories" });
    await expect(categoryNav.getByRole("link")).toHaveCount(categories.length);
    for (const category of categories) {
      await expect(
        categoryNav.getByRole("link", { name: category.label, exact: true }),
      ).toBeVisible();
    }
  });

  for (const category of categories) {
    const card = cardsInCategory(category.id)[0];

    test(`${category.label} opens on Spanish and flips to English`, async ({
      page,
    }) => {
      await page.goto("/study");
      await page
        .getByRole("link", { name: category.label, exact: true })
        .click();

      await expect(page).toHaveURL(`/study/${category.id}`);
      await expect(
        page.getByRole("heading", { name: category.label }),
      ).toBeVisible();
      await expect(page.getByRole("button")).toHaveCount(1);
      await expect(page.getByRole("button", { name: "✅ Right" })).toHaveCount(0);
      await expect(page.getByRole("button", { name: "❌ Wrong" })).toHaveCount(0);

      const front = page.getByRole("button", {
        name: `Spanish ${card.spanish}`,
      });
      await expect(front).toBeVisible();
      await expect(front).toHaveAttribute("aria-pressed", "false");
      await expect(page.locator(".flashcard")).not.toHaveClass(/is-flipped/);

      await expect.poll(() => cardRotationY(page)).toBeCloseTo(0, 0);

      await front.click();

      const back = page.getByRole("button", {
        name: `English ${card.english}`,
      });
      await expect(back).toBeVisible();
      await expect(back).toHaveAttribute("aria-pressed", "true");
      await expect(page.locator(".flashcard")).toHaveClass(/is-flipped/);
      await expect(page.getByText(card.english)).toBeVisible();
      await expect(page.getByRole("button", { name: "✅ Right" })).toBeVisible();
      await expect(page.getByRole("button", { name: "❌ Wrong" })).toBeVisible();
      await expect.poll(() => cardRotationY(page)).toBeCloseTo(180, 0);

      await back.click();

      await expect(
        page.getByRole("button", { name: `Spanish ${card.spanish}` }),
      ).toBeVisible();
      await expect(page.getByRole("button", { name: "✅ Right" })).toHaveCount(0);
      await expect(page.locator(".flashcard")).not.toHaveClass(/is-flipped/);
      await expect.poll(() => cardRotationY(page)).toBeCloseTo(0, 0);
    });
  }

  test("a direct study link loads the card", async ({ page }) => {
    const card = cardsInCategory("animals")[0];
    await page.goto("/study/animals");
    await expect(
      page.getByRole("button", { name: `Spanish ${card.spanish}` }),
    ).toBeVisible();
  });

  test("an unknown category explains that it is not available", async ({
    page,
  }) => {
    await page.goto("/study/plants");
    await expect(
      page.getByRole("heading", { name: "Unknown category" }),
    ).toBeVisible();
    await expect(page.getByRole("button")).toHaveCount(0);
  });

  test("reviews every card and keeps the wrong ones", async ({ page }) => {
    const cards = cardsInCategory("animals");
    const wrongSpanish = new Set([cards[1].spanish, cards[3].spanish]);

    await page.goto("/study/animals");

    for (const [index, card] of cards.entries()) {
      await expect(page.getByText(`Card ${index + 1} of ${cards.length}`)).toBeVisible();
      await expect(
        page.getByRole("button", { name: `Spanish ${card.spanish}` }),
      ).toBeVisible();
      await expect(page.getByRole("button", { name: "✅ Right" })).toHaveCount(0);

      await page.getByRole("button", { name: `Spanish ${card.spanish}` }).click();
      const result = wrongSpanish.has(card.spanish) ? "❌ Wrong" : "✅ Right";
      await page.getByRole("button", { name: result }).click();
    }

    await expect(page.getByText("You reviewed every card in this category.")).toBeVisible();
    const missed = page.getByRole("list", { name: "Wrong cards" });
    await expect(missed.getByRole("listitem")).toHaveText([
      cards[1].spanish,
      cards[3].spanish,
    ]);

    await page.getByRole("link", { name: "Back to categories" }).click();
    await page.getByRole("link", { name: "Back to home" }).click();
    await page.getByRole("link", { name: /Study Mode/ }).click();
    await page.getByRole("link", { name: "Animals", exact: true }).click();
    await page.getByRole("button", { name: `Spanish ${cards[0].spanish}` }).click();
    await page.getByRole("button", { name: "✅ Right" }).click();
    await page.getByRole("button", { name: `Spanish ${cards[1].spanish}` }).click();
    await page.getByRole("button", { name: "✅ Right" }).click();
    await page.getByRole("button", { name: `Spanish ${cards[2].spanish}` }).click();
    await page.getByRole("button", { name: "✅ Right" }).click();
    await page.getByRole("button", { name: `Spanish ${cards[3].spanish}` }).click();
    await page.getByRole("button", { name: "✅ Right" }).click();

    await expect(
      page.getByRole("list", { name: "Wrong cards" }).getByRole("listitem"),
    ).toHaveText([cards[1].spanish, cards[3].spanish]);
  });

  test("redoes only missed cards and can clear them", async ({ page }) => {
    const cards = cardsInCategory("food");

    await page.goto("/study/food");
    for (const card of cards) {
      await page.getByRole("button", { name: `Spanish ${card.spanish}` }).click();
      const result = card === cards[0] ? "❌ Wrong" : "✅ Right";
      await page.getByRole("button", { name: result }).click();
    }

    await page.getByRole("button", { name: "Redo Wrong Cards" }).click();
    await expect(page.getByText("Redo. Card 1 of 1.")).toBeVisible();
    await expect(
      page.getByRole("button", { name: `Spanish ${cards[0].spanish}` }),
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: `Spanish ${cards[1].spanish}` }),
    ).toHaveCount(0);

    await page.getByRole("link", { name: "Back to categories" }).click();
    await page.getByRole("link", { name: "Back to home" }).click();
    await expect(page.getByRole("button", { name: "Clear wrong cards" })).toBeVisible();
    await page.getByRole("button", { name: "Clear wrong cards" }).click();
    await expect(page.getByRole("button", { name: "Clear wrong cards" })).toHaveCount(0);
  });

  test("returns from a card to the category list and then home", async ({
    page,
  }) => {
    await page.goto("/study/food");
    await page.getByRole("link", { name: "Back to categories" }).click();
    await expect(page).toHaveURL("/study");
    await page.getByRole("link", { name: "Back to home" }).click();
    await expect(page).toHaveURL("/");
  });
});
