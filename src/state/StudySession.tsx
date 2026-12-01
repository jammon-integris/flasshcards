import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Card } from "../data/flashcards";

interface StudySessionValue {
  wrongCards: Card[];
  recordWrong: (card: Card) => void;
}

const StudySessionContext = createContext<StudySessionValue | null>(null);

export function StudySessionProvider({ children }: { children: ReactNode }) {
  const [wrongCards, setWrongCards] = useState<Card[]>([]);

  const recordWrong = useCallback((card: Card) => {
    setWrongCards((current) => {
      const alreadyStored = current.some(
        (stored) =>
          stored.category === card.category && stored.spanish === card.spanish,
      );
      return alreadyStored ? current : [...current, card];
    });
  }, []);

  const value = useMemo(
    () => ({ wrongCards, recordWrong }),
    [wrongCards, recordWrong],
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
