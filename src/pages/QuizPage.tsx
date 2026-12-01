import { useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { CategoryScreen } from "../components/CategoryScreen";
import {
  cardsInCategory,
  type Card,
  type CategoryDetails,
} from "../data/flashcards";
import { useStudySession } from "../state/StudySession";

type QuizType = "multiple-choice" | "fill-in-the-blank";

function quizTypeFrom(value: string | null): QuizType {
  return value === "fill-in-the-blank" ? "fill-in-the-blank" : "multiple-choice";
}

export function QuizPage() {
  const { category: categoryParam } = useParams();
  const [searchParams] = useSearchParams();
  const quizType = quizTypeFrom(searchParams.get("type"));

  return (
    <CategoryScreen mode="quiz" categoryParam={categoryParam}>
      {(category) => (
        <QuizSession
          key={`${category.id}-${quizType}`}
          category={category}
          quizType={quizType}
        />
      )}
    </CategoryScreen>
  );
}

function QuizSession({
  category,
  quizType,
}: {
  category: CategoryDetails;
  quizType: QuizType;
}) {
  const cards = cardsInCategory(category.id);
  const { recordAnswer } = useStudySession();
  const [index, setIndex] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [draft, setDraft] = useState("");
  const card = cards[index];

  if (!card) {
    return <p className="lede">You finished this quiz.</p>;
  }

  function answer(result: "right" | "wrong") {
    if (feedback) {
      return;
    }
    setFeedback(
      result === "right"
        ? "Correct!"
        : `Wrong — the answer was: ${card.english}`,
    );
    recordAnswer(card, result, "quiz");
  }

  function next() {
    setFeedback("");
    setDraft("");
    setIndex((current) => current + 1);
  }

  return (
    <>
      <p className="lede">
        Question {index + 1} of {cards.length}.
      </p>
      <p className="quiz-prompt">{card.spanish}</p>
      {quizType === "multiple-choice" ? (
        <MultipleChoice card={card} answered={feedback !== ""} onAnswer={answer} />
      ) : (
        <FillInTheBlank
          draft={draft}
          answered={feedback !== ""}
          onDraft={setDraft}
          onSubmit={() => {
            const matches =
              draft.trim().toLowerCase() === card.english.toLowerCase();
            answer(matches ? "right" : "wrong");
          }}
        />
      )}
      {feedback ? (
        <>
          <p className="quiz-feedback" role="status">
            {feedback}
          </p>
          <div className="answer-actions">
            <button type="button" className="answer-button" onClick={next}>
              Next
            </button>
          </div>
        </>
      ) : null}
    </>
  );
}

function MultipleChoice({
  card,
  answered,
  onAnswer,
}: {
  card: Card;
  answered: boolean;
  onAnswer: (result: "right" | "wrong") => void;
}) {
  return (
    <div className="quiz-options" role="group" aria-label="English options">
      {card.quiz.options.map((option) => (
        <button
          key={option}
          type="button"
          className="answer-button"
          disabled={answered}
          onClick={() => onAnswer(option === card.english ? "right" : "wrong")}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

function FillInTheBlank({
  draft,
  answered,
  onDraft,
  onSubmit,
}: {
  draft: string;
  answered: boolean;
  onDraft: (value: string) => void;
  onSubmit: () => void;
}) {
  return (
    <form
      className="quiz-form"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <label className="quiz-label" htmlFor="english-answer">
        English translation
      </label>
      <input
        id="english-answer"
        value={draft}
        disabled={answered}
        onChange={(event) => onDraft(event.target.value)}
      />
      <button type="submit" className="answer-button" disabled={answered}>
        Check
      </button>
    </form>
  );
}
