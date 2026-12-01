import type { ReactNode } from "react";
import { findCategory, type CategoryDetails } from "../data/flashcards";
import { categoryListPath, type Mode } from "../routes";
import { BackLink } from "./BackLink";
import { Page } from "./Page";

interface CategoryScreenProps {
  mode: Mode;
  categoryParam: string | undefined;
  children?: (category: CategoryDetails) => ReactNode;
}

const modeLabel: Record<Mode, string> = {
  study: "Study",
  quiz: "Quiz",
};

export function CategoryScreen({
  mode,
  categoryParam,
  children,
}: CategoryScreenProps) {
  const category = findCategory(categoryParam);
  const backTo = categoryListPath(mode);

  if (!category) {
    return (
      <Page>
        <BackLink to={backTo}>Back to categories</BackLink>
        <h1>Unknown category</h1>
      </Page>
    );
  }

  return (
    <Page>
      <BackLink to={backTo}>Back to categories</BackLink>
      <p className="eyebrow">{modeLabel[mode]}</p>
      <h1>{category.label}</h1>
      {children?.(category)}
    </Page>
  );
}
