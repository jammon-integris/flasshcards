import { ModeLink } from "../components/ModeLink";

export function HomePage() {
  return (
    <main className="app-shell">
      <p className="eyebrow">Spanish vocabulary</p>
      <h1>Spanish Flashcards</h1>
      <p className="lede">
        Practice animals, food, and verbs. Study the cards, quiz yourself, and
        check how you are doing.
      </p>
      <nav className="mode-list" aria-label="Main">
        <ModeLink
          to="/study"
          title="Study Mode"
          description="Choose a category and flip through the cards."
        />
        <ModeLink
          to="/quiz"
          title="Quiz Mode"
          description="Choose a category and quiz type."
        />
        <ModeLink
          to="/stats"
          title="Stats Page"
          description="See how many cards you have studied."
        />
      </nav>
    </main>
  );
}
