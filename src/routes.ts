import type { Category } from "./data/flashcards";

export type Mode = "study" | "quiz";

export const paths = {
  home: "/",
  study: "/study",
  studyCategory: "/study/:category",
  quiz: "/quiz",
  quizCategory: "/quiz/:category",
  stats: "/stats",
} as const;

export function categoryListPath(mode: Mode) {
  return mode === "study" ? paths.study : paths.quiz;
}

export function categoryPath(mode: Mode, categoryId: Category) {
  return `/${mode}/${categoryId}`;
}
