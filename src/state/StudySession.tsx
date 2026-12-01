import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  categories,
  type Card,
  type Category,
} from "../data/flashcards";

const STATS_KEY = "spanish-flashcards-stats";

export interface CategoryStats {
  studied: number;
  correct: number;
  incorrect: number;
}

export type Stats = Record<Category, CategoryStats>;

interface StudySessionValue {
  wrongCards: Card[];
  stats: Stats;
  recordAnswer: (
    card: Card,
    result: "right" | "wrong",
    source: "study" | "quiz",
  ) => void;
  clearWrongCards: () => void;
  resetStats: () => void;
}

const StudySessionContext = createContext<StudySessionValue | null>(null);

function emptyStats(): Stats {
  return {
    animals: { studied: 0, correct: 0, incorrect: 0 },
    food: { studied: 0, correct: 0, incorrect: 0 },
    verbs: { studied: 0, correct: 0, incorrect: 0 },
  };
}

function loadStats(): Stats {
  try {
    const raw = localStorage.getItem(STATS_KEY);
    if (!raw) {
      return emptyStats();
    }
    const parsed = JSON.parse(raw) as Partial<Stats>;
    const stats = emptyStats();
    for (const category of categories) {
      const saved = parsed[category.id];
      if (!saved) {
        continue;
      }
      stats[category.id] = {
        studied: Number(saved.studied) || 0,
        correct: Number(saved.correct) || 0,
        incorrect: Number(saved.incorrect) || 0,
      };
    }
    return stats;
  } catch {
    return emptyStats();
  }
}

export function accuracy(correct: number, incorrect: number) {
  const answered = correct + incorrect;
  if (answered === 0) {
    return 0;
  }
  return Math.round((correct / answered) * 100);
}

export function StudySessionProvider({ children }: { children: ReactNode }) {
  const [wrongCards, setWrongCards] = useState<Card[]>([]);
  const [stats, setStats] = useState<Stats>(loadStats);

  const recordAnswer = useCallback(
    (card: Card, result: "right" | "wrong", source: "study" | "quiz") => {
      if (source === "study" && result === "wrong") {
        setWrongCards((current) => {
          const alreadyStored = current.some(
            (stored) =>
              stored.category === card.category &&
              stored.spanish === card.spanish,
          );
          return alreadyStored ? current : [...current, card];
        });
      }

      setStats((current) => {
        const categoryStats = current[card.category];
        const next: Stats = {
          ...current,
          [card.category]: {
            studied: categoryStats.studied + 1,
            correct: categoryStats.correct + (result === "right" ? 1 : 0),
            incorrect: categoryStats.incorrect + (result === "wrong" ? 1 : 0),
          },
        };
        localStorage.setItem(STATS_KEY, JSON.stringify(next));
        return next;
      });
    },
    [],
  );

  const clearWrongCards = useCallback(() => {
    setWrongCards([]);
  }, []);

  const resetStats = useCallback(() => {
    const next = emptyStats();
    localStorage.setItem(STATS_KEY, JSON.stringify(next));
    setStats(next);
  }, []);

  const value = useMemo(
    () => ({ wrongCards, stats, recordAnswer, clearWrongCards, resetStats }),
    [wrongCards, stats, recordAnswer, clearWrongCards, resetStats],
  );

  return (
    <StudySessionContext.Provider value={value}>
      {children}
    </StudySessionContext.Provider>
  );
}

export function useStudySession() {
  const session = useContext(StudySessionContext);
  if (!session) {
    throw new Error("useStudySession must be used within StudySessionProvider");
  }
  return session;
}
