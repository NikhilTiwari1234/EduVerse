import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';

export type GamePhase = 'playing' | 'quiz';
export type Location = 'hub' | 'math' | 'science' | 'history';

interface Quiz {
  subject: 'math' | 'science' | 'history';
  difficulty: 'easy' | 'medium' | 'hard';
}

interface GameState {
  gamePhase: GamePhase;
  currentLocation: Location;
  currentQuiz: Quiz | null;
  
  // Actions
  setGamePhase: (phase: GamePhase) => void;
  setCurrentLocation: (location: Location) => void;
  setCurrentQuiz: (quiz: Quiz | null) => void;
}

export const useGameState = create<GameState>()(
  subscribeWithSelector((set) => ({
    gamePhase: 'playing',
    currentLocation: 'hub',
    currentQuiz: null,
    
    setGamePhase: (phase) => set({ gamePhase: phase }),
    setCurrentLocation: (location) => set({ currentLocation: location }),
    setCurrentQuiz: (quiz) => set({ currentQuiz: quiz }),
  }))
);
