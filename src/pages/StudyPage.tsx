import { useState } from "react";
import { useParams } from "react-router-dom";
import { CategoryScreen } from "../components/CategoryScreen";
import { Flashcard } from "../components/Flashcard";
import {
  cardsInCategory,
  type Card,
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
  const studyCards = cardsInCategory(category.id);
  const { wrongCards, recordAnswer, clearWrongCards } = useStudySession();
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [redoCards, setRedoCards] = useState<Card[] | null>(null);
  const cards = redoCards ?? studyCards;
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
        {missed.length > 0 ? (
          <div className="answer-actions">
            <button
              type="button"
              className="answer-button"
              onClick={() => {
                setRedoCards(missed);
                setIndex(0);
                setFlipped(false);
              }}
            >
              Redo Wrong Cards
            </button>
            <button
              type="button"
              className="answer-button answer-button-wrong"
              onClick={() => {
                clearWrongCards();
                setRedoCards(null);
              }}
            >
              Clear wrong cards
            </button>
          </div>
        ) : null}
      </>
    );
  }

  function mark(result: "right" | "wrong") {
    recordAnswer(card, result, "study");
    setFlipped(false);
    setIndex((current) => current + 1);
  }

  const round = redoCards ? "Redo. " : "";

  return (
    <>
      <p className="lede">
        {round}Card {index + 1} of {cards.length}. Click the card to flip it.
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
