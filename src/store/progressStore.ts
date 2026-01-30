import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  UserProgress,
  LevelCompletion,
  LevelResult,
  UserSettings,
} from "@/types";
import { levelFromXp } from "@/lib/utils";

interface ProgressStore extends UserProgress {
  // Actions
  updateLevelCompletion: (result: LevelResult) => void;
  unlockChapter: (chapterId: string) => void;
  addAchievement: (achievementId: string) => void;
  updateSettings: (settings: Partial<UserSettings>) => void;
  addXp: (amount: number) => void;
  resetProgress: () => void;
}

const defaultSettings: UserSettings = {
  soundEnabled: true,
  musicEnabled: true,
  soundVolume: 0.7,
  musicVolume: 0.5,
  editorTheme: "vs-dark",
  fontSize: 14,
  reducedMotion: false,
};

const initialProgress: UserProgress = {
  xp: 0,
  level: 1,
  completedLevels: {},
  unlockedChapters: ["chapter-1-basics"],
  achievements: [],
  settings: defaultSettings,
};

export const useProgressStore = create<ProgressStore>()(
  persist(
    (set, get) => ({
      ...initialProgress,

      updateLevelCompletion: (result: LevelResult) => {
        const { completedLevels, xp } = get();
        const existing = completedLevels[result.levelId];

        // Only update if new result is better or first completion
        const shouldUpdate =
          !existing ||
          !existing.completed ||
          result.stars > existing.stars ||
          result.time < existing.bestTime;

        if (shouldUpdate) {
          const newCompletion: LevelCompletion = {
            completed: true,
            stars: Math.max(result.stars, existing?.stars || 0),
            bestTime: Math.min(result.time, existing?.bestTime || Infinity),
            attempts: (existing?.attempts || 0) + result.attempts,
            hintsUsed: Math.min(
              result.hintsUsed,
              existing?.hintsUsed ?? Infinity,
            ),
            cssUsed: result.cssUsed,
          };

          const newXp = xp + result.xpEarned;
          const newLevel = levelFromXp(newXp);

          set({
            completedLevels: {
              ...completedLevels,
              [result.levelId]: newCompletion,
            },
            xp: newXp,
            level: newLevel,
          });
        }
      },

      unlockChapter: (chapterId: string) => {
        const { unlockedChapters } = get();
        if (!unlockedChapters.includes(chapterId)) {
          set({
            unlockedChapters: [...unlockedChapters, chapterId],
          });
        }
      },

      addAchievement: (achievementId: string) => {
        const { achievements } = get();
        if (!achievements.includes(achievementId)) {
          set({
            achievements: [...achievements, achievementId],
          });
        }
      },

      updateSettings: (newSettings: Partial<UserSettings>) => {
        const { settings } = get();
        set({
          settings: { ...settings, ...newSettings },
        });
      },

      addXp: (amount: number) => {
        const { xp } = get();
        const newXp = xp + amount;
        const newLevel = levelFromXp(newXp);
        set({ xp: newXp, level: newLevel });
      },

      resetProgress: () => {
        const { settings } = get();
        set({
          ...initialProgress,
          settings, // Keep current settings
        });
      },
    }),
    {
      name: "css-puzzle-progress",
    },
  ),
);

// Selectors
export const selectCompletedLevelCount = (state: ProgressStore) =>
  Object.values(state.completedLevels).filter((l) => l.completed).length;

export const selectTotalStars = (state: ProgressStore) =>
  Object.values(state.completedLevels).reduce((sum, l) => sum + l.stars, 0);

export const selectChapterProgress = (
  state: ProgressStore,
  chapterId: string,
) => {
  const chapterLevels = Object.entries(state.completedLevels).filter(([id]) =>
    id.startsWith(chapterId.replace("chapter-", "").split("-")[0] + "-"),
  );

  const completed = chapterLevels.filter(([, l]) => l.completed).length;
  const stars = chapterLevels.reduce((sum, [, l]) => sum + l.stars, 0);

  return { completed, stars };
};
