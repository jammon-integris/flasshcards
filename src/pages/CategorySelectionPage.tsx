import { Link } from "react-router-dom";
import { BackLink } from "../components/BackLink";
import { Page } from "../components/Page";
import { categories } from "../data/flashcards";
import { categoryPath, paths, type Mode } from "../routes";

interface CategorySelectionPageProps {
  mode: Mode;
}

const copy: Record<Mode, { title: string; lede: string }> = {
  study: {
    title: "Study Mode",
    lede: "Choose a category to study.",
  },
  quiz: {
    title: "Quiz Mode",
    lede: "Choose a category to quiz.",
  },
};

export function CategorySelectionPage({ mode }: CategorySelectionPageProps) {
  const { title, lede } = copy[mode];

  return (
    <Page>
      <BackLink to={paths.home}>Back to home</BackLink>
      <h1>{title}</h1>
      <p className="lede">{lede}</p>
      <nav className="mode-list" aria-label="Categories">
        {categories.map((category) => (
          <Link
            key={category.id}
            className="mode-link"
            to={categoryPath(mode, category.id)}
          >
            <span className="mode-link-title">{category.label}</span>
          </Link>
        ))}
      </nav>
    </Page>
  );
}
