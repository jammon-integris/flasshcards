export type Category = "animals" | "food" | "verbs";

export interface FlashcardQuiz {
  type: "multiple-choice";
  options: string[];
}

export interface Flashcard {
  category: Category;
  spanish: string;
  english: string;
  quiz: FlashcardQuiz;
}

export const categories: { id: Category; label: string }[] = [
  { id: "animals", label: "Animals" },
  { id: "food", label: "Food" },
  { id: "verbs", label: "Verbs" },
];

export function isCategory(value: string | undefined): value is Category {
  return categories.some((category) => category.id === value);
}

export function cardsInCategory(category: Category): Flashcard[] {
  return flashcards.filter((card) => card.category === category);
}

export const flashcards: Flashcard[] = [
  {
    category: "animals",
    spanish: "el gato",
    english: "the cat",
    quiz: {
      type: "multiple-choice",
      options: ["the dog", "the house", "the cat", "the bird"],
    },
  },
  {
    category: "animals",
    spanish: "el perro",
    english: "the dog",
    quiz: {
      type: "multiple-choice",
      options: ["the cat", "the dog", "the fish", "the horse"],
    },
  },
  {
    category: "animals",
    spanish: "el pájaro",
    english: "the bird",
    quiz: {
      type: "multiple-choice",
      options: ["the bird", "the cow", "the mouse", "the cat"],
    },
  },
  {
    category: "animals",
    spanish: "el caballo",
    english: "the horse",
    quiz: {
      type: "multiple-choice",
      options: ["the fish", "the horse", "the dog", "the bird"],
    },
  },
  {
    category: "food",
    spanish: "la manzana",
    english: "the apple",
    quiz: {
      type: "multiple-choice",
      options: ["the bread", "the apple", "the milk", "the cheese"],
    },
  },
  {
    category: "food",
    spanish: "el pan",
    english: "the bread",
    quiz: {
      type: "multiple-choice",
      options: ["the rice", "the cheese", "the bread", "the apple"],
    },
  },
  {
    category: "food",
    spanish: "la leche",
    english: "the milk",
    quiz: {
      type: "multiple-choice",
      options: ["the milk", "the water", "the bread", "the egg"],
    },
  },
  {
    category: "food",
    spanish: "el queso",
    english: "the cheese",
    quiz: {
      type: "multiple-choice",
      options: ["the apple", "the soup", "the cheese", "the bread"],
    },
  },
  {
    category: "verbs",
    spanish: "hablar",
    english: "to speak",
    quiz: {
      type: "multiple-choice",
      options: ["to eat", "to speak", "to live", "to drink"],
    },
  },
  {
    category: "verbs",
    spanish: "comer",
    english: "to eat",
    quiz: {
      type: "multiple-choice",
      options: ["to eat", "to run", "to speak", "to sleep"],
    },
  },
  {
    category: "verbs",
    spanish: "vivir",
    english: "to live",
    quiz: {
      type: "multiple-choice",
      options: ["to drink", "to write", "to live", "to eat"],
    },
  },
  {
    category: "verbs",
    spanish: "beber",
    english: "to drink",
    quiz: {
      type: "multiple-choice",
      options: ["to speak", "to drink", "to live", "to walk"],
    },
  },
];
