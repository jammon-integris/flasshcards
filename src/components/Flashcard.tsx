import type { Card } from "../data/flashcards";

interface FlashcardProps {
  card: Card;
  flipped: boolean;
  onFlip: () => void;
}

export function Flashcard({ card, flipped, onFlip }: FlashcardProps) {
  return (
    <button
      type="button"
      className={flipped ? "flashcard is-flipped" : "flashcard"}
      onClick={onFlip}
      aria-pressed={flipped}
    >
      <span className="flashcard-inner">
        {/* Hide the face that is turned away so the button name matches the visible side. */}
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
