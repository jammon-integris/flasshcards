import { BrowserRouter, Route, Routes } from "react-router-dom";
import { CategorySelectionPage } from "./pages/CategorySelectionPage";
import { HomePage } from "./pages/HomePage";
import { QuizPage } from "./pages/QuizPage";
import { QuizSelectionPage } from "./pages/QuizSelectionPage";
import { StatsPage } from "./pages/StatsPage";
import { StudyPage } from "./pages/StudyPage";
import { paths } from "./routes";
import { StudySessionProvider } from "./state/StudySession";

export default function App() {
  return (
    <StudySessionProvider>
      <BrowserRouter>
        <Routes>
          <Route path={paths.home} element={<HomePage />} />
          <Route
            path={paths.study}
            element={<CategorySelectionPage mode="study" />}
          />
          <Route path={paths.studyCategory} element={<StudyPage />} />
          <Route path={paths.quiz} element={<QuizSelectionPage />} />
          <Route path={paths.quizCategory} element={<QuizPage />} />
          <Route path={paths.stats} element={<StatsPage />} />
        </Routes>
      </BrowserRouter>
    </StudySessionProvider>
  );
}
