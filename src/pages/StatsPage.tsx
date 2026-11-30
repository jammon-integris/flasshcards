import { Link } from "react-router-dom";

export function StatsPage() {
  return (
    <main className="app-shell">
      <Link className="back-link" to="/">
        Back to home
      </Link>
      <h1>Statistics</h1>
      <p className="lede">Your study stats will show up here.</p>
    </main>
  );
}
