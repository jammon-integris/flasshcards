export type Category = "animals" | "food" | "verbs";

export interface CategoryDetails {
  id: Category;
  label: string;
}

export interface CardQuiz {
  type: "multiple-choice";
  options: string[];
}

export interface Card {
  category: Category;
  spanish: string;
  english: string;
  quiz: CardQuiz;
}

export const categories: CategoryDetails[] = [
  { id: "animals", label: "Animals" },
  { id: "food", label: "Food" },
  { id: "verbs", label: "Verbs" },
];

export function findCategory(
  value: string | undefined,
): CategoryDetails | undefined {
  return categories.find((category) => category.id === value);
}

export function cardsInCategory(category: Category): Card[] {
  return flashcards.filter((card) => card.category === category);
}

function card(
  category: Category,
  spanish: string,
  english: string,
  options: string[],
): Card {
  return {
    category,
    spanish,
    english,
    quiz: {
      type: "multiple-choice",
      // These are the four static choices. The English answer is one of them.
      options,
    },
  };
}

export const flashcards: Card[] = [
  card("animals", "el gato", "the cat", [
    "the dog",
    "the house",
    "the cat",
    "the bird",
  ]),
  card("animals", "el perro", "the dog", [
    "the cat",
    "the dog",
    "the fish",
    "the horse",
  ]),
  card("animals", "el pájaro", "the bird", [
    "the bird",
    "the cow",
    "the mouse",
    "the cat",
  ]),
  card("animals", "el caballo", "the horse", [
    "the fish",
    "the horse",
    "the dog",
    "the bird",
  ]),
  card("food", "la manzana", "the apple", [
    "the bread",
    "the apple",
    "the milk",
    "the cheese",
  ]),
  card("food", "el pan", "the bread", [
    "the rice",
    "the cheese",
    "the bread",
    "the apple",
  ]),
  card("food", "la leche", "the milk", [
    "the milk",
    "the water",
    "the bread",
    "the egg",
  ]),
  card("food", "el queso", "the cheese", [
    "the apple",
    "the soup",
    "the cheese",
    "the bread",
  ]),
  card("verbs", "hablar", "to speak", [
    "to eat",
    "to speak",
    "to live",
    "to drink",
  ]),
  card("verbs", "comer", "to eat", ["to eat", "to run", "to speak", "to sleep"]),
  card("verbs", "vivir", "to live", [
    "to drink",
    "to write",
    "to live",
    "to eat",
  ]),
  card("verbs", "beber", "to drink", [
    "to speak",
    "to drink",
    "to live",
    "to walk",
  ]),
];
