import { useParams } from "react-router-dom";
import { CategoryScreen } from "../components/CategoryScreen";

export function QuizPage() {
  const { category: categoryParam } = useParams();

  return <CategoryScreen mode="quiz" categoryParam={categoryParam} />;
}
