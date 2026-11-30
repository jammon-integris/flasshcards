import { Link, useParams } from "react-router-dom";
import { categories, isCategory } from "../data/flashcards";

export function QuizPage() {
  const { category: categoryParam } = useParams();

  if (!isCategory(categoryParam)) {
    return (
      <main className="app-shell">
        <Link className="back-link" to="/quiz">
          Back to categories
        </Link>
        <h1>Unknown category</h1>
      </main>
    );
  }

  const category = categories.find((item) => item.id === categoryParam);

  return (
    <main className="app-shell">
      <Link className="back-link" to="/quiz">
        Back to categories
      </Link>
      <p className="eyebrow">Quiz</p>
      <h1>{category?.label}</h1>
    </main>
  );
}
