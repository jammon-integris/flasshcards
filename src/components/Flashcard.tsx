import { useState } from "react";
import type { Flashcard as FlashcardData } from "../data/flashcards";

interface FlashcardProps {
  card: FlashcardData;
}

export function Flashcard({ card }: FlashcardProps) {
  const [flipped, setFlipped] = useState(false);

  return (
    <button
      type="button"
      className={`flashcard${flipped ? " is-flipped" : ""}`}
      onClick={() => setFlipped((current) => !current)}
      aria-pressed={flipped}
    >
      <span className="flashcard-inner">
        <span className="flashcard-face flashcard-front" aria-hidden={flipped}>
          <span className="flashcard-label">Spanish</span>
          <span className="flashcard-word">{card.spanish}</span>
        </span>
        <span className="flashcard-face flashcard-back" aria-hidden={!flipped}>
          <span className="flashcard-label">English</span>
          <span className="flashcard-word">{card.english}</span>
        </span>
      </span>
    </button>
  );
}
