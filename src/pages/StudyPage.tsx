import { useState } from "react";
import { useParams } from "react-router-dom";
import { CategoryScreen } from "../components/CategoryScreen";
import { Flashcard } from "../components/Flashcard";
import {
  cardsInCategory,
  type CategoryDetails,
} from "../data/flashcards";
import { useStudySession } from "../state/StudySession";

export function StudyPage() {
  const { category: categoryParam } = useParams();

  return (
    <CategoryScreen mode="study" categoryParam={categoryParam}>
      {(category) => <StudySession key={category.id} category={category} />}
    </CategoryScreen>
  );
}

function StudySession({ category }: { category: CategoryDetails }) {
  const cards = cardsInCategory(category.id);
  const { wrongCards, recordWrong } = useStudySession();
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const card = cards[index];
  const missed = wrongCards.filter((item) => item.category === category.id);

  if (!card) {
    return (
      <>
        <p className="lede">You reviewed every card in this category.</p>
        <h2>Wrong cards</h2>
        {missed.length === 0 ? (
          <p>None</p>
        ) : (
          <ul className="wrong-list" aria-label="Wrong cards">
            {missed.map((item) => (
              <li key={item.spanish}>{item.spanish}</li>
            ))}
          </ul>
        )}
      </>
    );
  }

  function mark(result: "right" | "wrong") {
    if (result === "wrong") {
      recordWrong(card);
    }
    setFlipped(false);
    setIndex((current) => current + 1);
  }

  return (
    <>
      <p className="lede">
        Card {index + 1} of {cards.length}. Click the card to flip it.
      </p>
      <Flashcard
        card={card}
        flipped={flipped}
        onFlip={() => setFlipped((current) => !current)}
      />
      {flipped ? (
        <div className="answer-actions">
          <button
            type="button"
            className="answer-button"
            onClick={() => mark("right")}
          >
            ✅ Right
          </button>
          <button
            type="button"
            className="answer-button answer-button-wrong"
            onClick={() => mark("wrong")}
          >
            ❌ Wrong
          </button>
        </div>
      ) : null}
    </>
  );
}
