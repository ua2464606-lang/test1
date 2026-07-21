import { create } from 'zustand';

interface AppState {
  currentScene: number;
  setCurrentScene: (scene: number) => void;
  scrollProgress: number;
  setScrollProgress: (progress: number) => void;
}

export const useStore = create<AppState>((set) => ({
  currentScene: 0,
  setCurrentScene: (scene) => set({ currentScene: scene }),
  scrollProgress: 0,
  setScrollProgress: (progress) => set({ scrollProgress: progress }),
}));
