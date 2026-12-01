import { useParams } from "react-router-dom";
import { CategoryScreen } from "../components/CategoryScreen";
import { Flashcard } from "../components/Flashcard";
import { cardsInCategory } from "../data/flashcards";

export function StudyPage() {
  const { category: categoryParam } = useParams();

  return (
    <CategoryScreen mode="study" categoryParam={categoryParam}>
      {(category) => {
        // A study session opens on the first card in the chosen category.
        const card = cardsInCategory(category.id)[0];

        return (
          <>
            <p className="lede">Click the card to flip it.</p>
            {/* Remount when the word changes so the next card starts face-up. */}
            {card ? <Flashcard key={card.spanish} card={card} /> : null}
          </>
        );
      }}
    </CategoryScreen>
  );
}
