import { Link } from "react-router-dom";
import { categories } from "../data/flashcards";

interface CategorySelectionPageProps {
  mode: "study" | "quiz";
}

export function CategorySelectionPage({ mode }: CategorySelectionPageProps) {
  const isStudy = mode === "study";

  return (
    <main className="app-shell">
      <Link className="back-link" to="/">
        Back to home
      </Link>
      <h1>{isStudy ? "Study Mode" : "Quiz Mode"}</h1>
      <p className="lede">
        {isStudy ? "Choose a category to study." : "Choose a category to quiz."}
      </p>
      <nav className="mode-list" aria-label="Categories">
        {categories.map((category) => (
          <Link
            key={category.id}
            className="mode-link"
            to={`/${mode}/${category.id}`}
          >
            <span className="mode-link-title">{category.label}</span>
          </Link>
        ))}
      </nav>
    </main>
  );
}
