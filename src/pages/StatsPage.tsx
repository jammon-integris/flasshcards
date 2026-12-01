import { BackLink } from "../components/BackLink";
import { Page } from "../components/Page";
import { paths } from "../routes";

export function StatsPage() {
  return (
    <Page>
      <BackLink to={paths.home}>Back to home</BackLink>
      <h1>Statistics</h1>
      <p className="lede">Your study stats will show up here.</p>
    </Page>
  );
}
