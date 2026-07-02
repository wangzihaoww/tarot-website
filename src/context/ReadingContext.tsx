import { createContext, useContext, useReducer, type ReactNode } from 'react';
import type { DrawnCard, ReadingType } from '../types';

interface ReadingState {
  readingType: ReadingType | null;
  drawnCards: DrawnCard[];
  isShuffling: boolean;
  isRevealed: boolean;
}

type ReadingAction =
  | { type: 'START_READING'; readingType: ReadingType }
  | { type: 'SET_SHUFFLING'; isShuffling: boolean }
  | { type: 'SET_CARDS'; cards: DrawnCard[] }
  | { type: 'REVEAL_CARDS' }
  | { type: 'RESET' };

const initialState: ReadingState = {
  readingType: null,
  drawnCards: [],
  isShuffling: false,
  isRevealed: false,
};

function readingReducer(state: ReadingState, action: ReadingAction): ReadingState {
  switch (action.type) {
    case 'START_READING':
      return { ...state, readingType: action.readingType, drawnCards: [], isRevealed: false };
    case 'SET_SHUFFLING':
      return { ...state, isShuffling: action.isShuffling };
    case 'SET_CARDS':
      return { ...state, drawnCards: action.cards, isShuffling: false };
    case 'REVEAL_CARDS':
      return { ...state, isRevealed: true };
    case 'RESET':
      return initialState;
    default:
      return state;
  }
}

interface ReadingContextValue {
  state: ReadingState;
  dispatch: React.Dispatch<ReadingAction>;
}

const ReadingContext = createContext<ReadingContextValue | null>(null);

export function ReadingProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(readingReducer, initialState);
  return (
    <ReadingContext.Provider value={{ state, dispatch }}>
      {children}
    </ReadingContext.Provider>
  );
}

export function useReading() {
  const ctx = useContext(ReadingContext);
  if (!ctx) throw new Error('useReading must be used within ReadingProvider');
  return ctx;
}
