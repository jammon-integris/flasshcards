import { Link } from "react-router-dom";
import { BackLink } from "../components/BackLink";
import { Page } from "../components/Page";
import { categories } from "../data/flashcards";
import { paths } from "../routes";

const quizTypes = [
  { id: "multiple-choice", label: "Multiple Choice" },
  { id: "fill-in-the-blank", label: "Fill in the Blank" },
] as const;

export function QuizSelectionPage() {
  return (
    <Page>
      <BackLink to={paths.home}>Back to home</BackLink>
      <h1>Quiz Mode</h1>
      <p className="lede">Choose a quiz type and a category.</p>
      {quizTypes.map((quizType) => (
        <section key={quizType.id} className="quiz-type">
          <h2>{quizType.label}</h2>
          <nav className="mode-list" aria-label={quizType.label}>
            {categories.map((category) => (
              <Link
                key={category.id}
                className="mode-link"
                to={`/quiz/${category.id}?type=${quizType.id}`}
              >
                <span className="mode-link-title">{category.label}</span>
              </Link>
            ))}
          </nav>
        </section>
      ))}
    </Page>
  );
}
