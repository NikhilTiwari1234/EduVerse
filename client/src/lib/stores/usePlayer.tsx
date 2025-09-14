import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { getLocalStorage, setLocalStorage } from '../utils';

interface PlayerState {
  playerName: string;
  position: { x: number; y: number; z: number };
  xp: number;
  completedQuizzes: string[];
  
  // Actions
  setPlayerName: (name: string) => void;
  setPosition: (x: number, y: number, z: number) => void;
  addXP: (amount: number) => void;
  addCompletedQuiz: (quizId: string) => void;
  getLeaderboard: () => Array<{ name: string; xp: number }>;
}

export const usePlayer = create<PlayerState>()(
  persist(
    (set, get) => ({
      playerName: '',
      position: { x: 0, y: 1, z: 0 },
      xp: 0,
      completedQuizzes: [],
      
      setPlayerName: (name) => {
        set({ playerName: name });
        // Update leaderboard
        const leaderboard = getLocalStorage('eduverse_leaderboard') || [];
        const existingIndex = leaderboard.findIndex((entry: any) => entry.name === name);
        if (existingIndex === -1) {
          leaderboard.push({ name, xp: 0 });
          setLocalStorage('eduverse_leaderboard', leaderboard);
        }
      },
      
      setPosition: (x, y, z) => set({ position: { x, y, z } }),
      
      addXP: (amount) => {
        const { playerName, xp } = get();
        const newXP = xp + amount;
        set({ xp: newXP });
        
        // Update leaderboard
        const leaderboard = getLocalStorage('eduverse_leaderboard') || [];
        const playerIndex = leaderboard.findIndex((entry: any) => entry.name === playerName);
        if (playerIndex !== -1) {
          leaderboard[playerIndex].xp = newXP;
          setLocalStorage('eduverse_leaderboard', leaderboard);
        }
      },
      
      addCompletedQuiz: (quizId) => {
        set((state) => ({
          completedQuizzes: [...state.completedQuizzes, quizId]
        }));
      },
      
      getLeaderboard: () => {
        const leaderboard = getLocalStorage('eduverse_leaderboard') || [];
        return leaderboard
          .sort((a: any, b: any) => b.xp - a.xp)
          .slice(0, 10);
      }
    }),
    {
      name: 'eduverse_player'
    }
  )
);
