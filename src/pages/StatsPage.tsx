import { BackLink } from "../components/BackLink";
import { Page } from "../components/Page";
import { categories } from "../data/flashcards";
import { paths } from "../routes";
import { accuracy, useStudySession } from "../state/StudySession";

export function StatsPage() {
  const { stats, resetStats } = useStudySession();
  const totals = categories.reduce(
    (sum, category) => {
      const categoryStats = stats[category.id];
      return {
        studied: sum.studied + categoryStats.studied,
        correct: sum.correct + categoryStats.correct,
        incorrect: sum.incorrect + categoryStats.incorrect,
      };
    },
    { studied: 0, correct: 0, incorrect: 0 },
  );

  return (
    <Page>
      <BackLink to={paths.home}>Back to home</BackLink>
      <h1>Statistics</h1>
      <dl className="stats-summary">
        <div>
          <dt>Total cards studied</dt>
          <dd>{totals.studied}</dd>
        </div>
        <div>
          <dt>Correct</dt>
          <dd>{totals.correct}</dd>
        </div>
        <div>
          <dt>Incorrect</dt>
          <dd>{totals.incorrect}</dd>
        </div>
        <div>
          <dt>Accuracy</dt>
          <dd>{accuracy(totals.correct, totals.incorrect)}%</dd>
        </div>
      </dl>
      <h2>By category</h2>
      <ul className="wrong-list" aria-label="Results by category">
        {categories.map((category) => {
          const categoryStats = stats[category.id];
          const percent = accuracy(
            categoryStats.correct,
            categoryStats.incorrect,
          );
          return (
            <li key={category.id}>
              {category.label}: {percent}% correct
            </li>
          );
        })}
      </ul>
      <button type="button" className="answer-button home-clear" onClick={resetStats}>
        Reset statistics
      </button>
    </Page>
  );
}
