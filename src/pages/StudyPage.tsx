import { Link, useParams } from "react-router-dom";
import { Flashcard } from "../components/Flashcard";
import { cardsInCategory, categories, isCategory } from "../data/flashcards";

export function StudyPage() {
  const { category: categoryParam } = useParams();

  if (!isCategory(categoryParam)) {
    return (
      <main className="app-shell">
        <Link className="back-link" to="/study">
          Back to categories
        </Link>
        <h1>Unknown category</h1>
      </main>
    );
  }

  const category = categories.find((item) => item.id === categoryParam);
  const card = cardsInCategory(categoryParam)[0];

  return (
    <main className="app-shell">
      <Link className="back-link" to="/study">
        Back to categories
      </Link>
      <p className="eyebrow">Study</p>
      <h1>{category?.label}</h1>
      <p className="lede">Click the card to flip it.</p>
      {card ? <Flashcard key={card.spanish} card={card} /> : null}
    </main>
  );
}
