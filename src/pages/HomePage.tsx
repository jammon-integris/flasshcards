import { ModeLink } from "../components/ModeLink";
import { Page } from "../components/Page";
import { paths } from "../routes";
import { useStudySession } from "../state/StudySession";

export function HomePage() {
  const { wrongCards, clearWrongCards } = useStudySession();

  return (
    <Page>
      <p className="eyebrow">Spanish vocabulary</p>
      <h1>Spanish Flashcards</h1>
      <p className="lede">
        Practice animals, food, and verbs. Study the cards, quiz yourself, and
        check how you are doing.
      </p>
      <nav className="mode-list" aria-label="Main">
        <ModeLink
          to={paths.study}
          title="Study Mode"
          description="Choose a category and flip through the cards."
        />
        <ModeLink
          to={paths.quiz}
          title="Quiz Mode"
          description="Choose a category and quiz type."
        />
        <ModeLink
          to={paths.stats}
          title="Stats Page"
          description="See how many cards you have studied."
        />
      </nav>
      {wrongCards.length > 0 ? (
        <button
          type="button"
          className="answer-button home-clear"
          onClick={clearWrongCards}
        >
          Clear wrong cards
        </button>
      ) : null}
    </Page>
  );
}
