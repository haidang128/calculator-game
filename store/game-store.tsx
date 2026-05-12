import React, {
  createContext,
  Dispatch,
  PropsWithChildren,
  useContext,
  useEffect,
  useReducer,
} from 'react';
import { SavedProgress } from '@/types/game';
import { loadProgress, updateLevelResult, resetProgress } from '@/lib/storage';

interface GameStoreState {
  progress: SavedProgress;
  isLoading: boolean;
}

type GameStoreAction =
  | { type: 'LOADED'; payload: SavedProgress }
  | { type: 'COMPLETE_LEVEL'; level: number; score: number; newProgress: SavedProgress }
  | { type: 'RESET_ALL' };

const initialState: GameStoreState = {
  progress: {
    version: 1,
    levels: {},
    totalScore: 0,
    lastPlayedLevel: null,
  },
  isLoading: true,
};

function reducer(state: GameStoreState, action: GameStoreAction): GameStoreState {
  switch (action.type) {
    case 'LOADED':
      return { progress: action.payload, isLoading: false };
    case 'COMPLETE_LEVEL':
      return { ...state, progress: action.newProgress };
    case 'RESET_ALL':
      return { ...initialState, isLoading: false };
    default:
      return state;
  }
}

const GameStoreContext = createContext<{
  state: GameStoreState;
  dispatch: Dispatch<GameStoreAction>;
  completeLevel: (level: number, score: number) => Promise<void>;
  resetAll: () => Promise<void>;
} | null>(null);

export function GameStoreProvider({ children }: PropsWithChildren) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    loadProgress().then((p) => dispatch({ type: 'LOADED', payload: p }));
  }, []);

  const completeLevel = async (level: number, score: number) => {
    const newProgress = await updateLevelResult(level, score);
    dispatch({ type: 'COMPLETE_LEVEL', level, score, newProgress });
  };

  const resetAll = async () => {
    await resetProgress();
    dispatch({ type: 'RESET_ALL' });
  };

  return (
    <GameStoreContext.Provider value={{ state, dispatch, completeLevel, resetAll }}>
      {children}
    </GameStoreContext.Provider>
  );
}

export function useGameStore() {
  const ctx = useContext(GameStoreContext);
  if (!ctx) throw new Error('useGameStore must be used inside GameStoreProvider');
  return ctx;
}
