import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Level, GameState, CSSError, LevelResult } from "@/types";
import { validateCSS } from "@/lib/css/parser";
import { checkAllConditions } from "@/lib/game/winCondition";

interface GameStore extends GameState {
  // Actions
  loadLevel: (level: Level) => void;
  updateCSS: (css: string) => void;
  runCode: (sceneContainer: HTMLElement) => {
    success: boolean;
    isWin: boolean;
  };
  resetLevel: () => void;
  useHint: (hintId: string) => void;
  completeLevel: () => LevelResult | null;
  setErrors: (errors: CSSError[]) => void;
  clearErrors: () => void;
}

const initialState: GameState = {
  currentLevel: null,
  playerCSS: "",
  isRunning: false,
  isCompleted: false,
  attempts: 0,
  hintsUsed: 0,
  revealedHints: [],
  startTime: null,
  errors: [],
};

export const useGameStore = create<GameStore>()(
  persist(
    (set, get) => ({
      ...initialState,

      loadLevel: (level: Level) => {
        set({
          currentLevel: level,
          playerCSS: "",
          isRunning: false,
          isCompleted: false,
          attempts: 0,
          hintsUsed: 0,
          revealedHints: [],
          startTime: Date.now(),
          errors: [],
        });
      },

      updateCSS: (css: string) => {
        const { currentLevel } = get();

        // Validate if we have a level loaded
        if (currentLevel) {
          const validation = validateCSS(css, currentLevel.allowedProperties);
          set({
            playerCSS: css,
            errors: [...validation.errors, ...validation.warnings],
          });
        } else {
          set({ playerCSS: css });
        }
      },

      runCode: (sceneContainer: HTMLElement) => {
        const { currentLevel, playerCSS, attempts } = get();

        if (!currentLevel) {
          return { success: false, isWin: false };
        }

        // Increment attempts
        set({ attempts: attempts + 1, isRunning: true });

        // Validate CSS
        const validation = validateCSS(
          playerCSS,
          currentLevel.allowedProperties,
        );

        if (!validation.isValid) {
          set({
            errors: validation.errors,
            isRunning: false,
          });
          return { success: false, isWin: false };
        }

        // Check win conditions
        const result = checkAllConditions(
          currentLevel.winConditions,
          sceneContainer,
        );

        if (result.isWin) {
          set({
            isCompleted: true,
            isRunning: false,
          });
          return { success: true, isWin: true };
        }

        set({ isRunning: false });
        return { success: true, isWin: false };
      },

      resetLevel: () => {
        const { currentLevel } = get();
        if (currentLevel) {
          set({
            playerCSS: "",
            isRunning: false,
            isCompleted: false,
            errors: [],
          });
        }
      },

      useHint: (hintId: string) => {
        const { revealedHints, hintsUsed } = get();
        if (!revealedHints.includes(hintId)) {
          set({
            revealedHints: [...revealedHints, hintId],
            hintsUsed: hintsUsed + 1,
          });
        }
      },

      completeLevel: () => {
        const {
          currentLevel,
          startTime,
          attempts,
          hintsUsed,
          playerCSS,
          isCompleted,
        } = get();

        if (!currentLevel || !isCompleted || !startTime) {
          return null;
        }

        const time = Math.floor((Date.now() - startTime) / 1000);

        // Calculate stars
        let stars = 1;
        const parTime = currentLevel.estimatedTime;

        // Time bonus star
        if (time <= parTime) {
          stars++;
        }

        // Perfect star (no hints, few attempts)
        if (hintsUsed === 0 && attempts <= 3) {
          stars++;
        }

        // Calculate XP
        let xpEarned = 100; // Base XP
        xpEarned += stars * 50; // Star bonus
        if (hintsUsed === 0) xpEarned += 30; // No hints bonus
        if (time <= parTime) xpEarned += 20; // Speed bonus

        const result: LevelResult = {
          levelId: currentLevel.id,
          completed: true,
          stars,
          time,
          attempts,
          hintsUsed,
          cssUsed: playerCSS,
          xpEarned,
        };

        return result;
      },

      setErrors: (errors: CSSError[]) => {
        set({ errors });
      },

      clearErrors: () => {
        set({ errors: [] });
      },
    }),
    {
      name: "css-puzzle-game",
      partialize: (state) => ({
        // Only persist certain fields if needed
      }),
    },
  ),
);
