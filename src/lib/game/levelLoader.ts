import type { Level, Chapter } from "@/types";

// Level cache
const levelCache = new Map<string, Level>();
const chapterCache = new Map<string, Chapter>();

/**
 * Load a level by ID
 */
export async function loadLevel(levelId: string): Promise<Level | null> {
  // Check cache first
  if (levelCache.has(levelId)) {
    return levelCache.get(levelId)!;
  }

  try {
    // Dynamic import based on level ID format: "1-1" -> chapter-1-basics/level-1-1
    const [chapterNum, levelNum] = levelId.split("-");
    const chapterName = getChapterName(parseInt(chapterNum));

    const module = await import(
      `@/data/levels/${chapterName}/level-${levelId}`
    );
    const level = module.default as Level;

    // Cache the level
    levelCache.set(levelId, level);

    return level;
  } catch (error) {
    console.error(`Failed to load level ${levelId}:`, error);
    return null;
  }
}

/**
 * Get chapter folder name from chapter number
 */
function getChapterName(chapterNum: number): string {
  const chapterNames: Record<number, string> = {
    1: "chapter-1-basics",
    2: "chapter-2-flexbox",
    3: "chapter-3-grid",
    4: "chapter-4-position",
    5: "chapter-5-animation",
  };
  return chapterNames[chapterNum] || `chapter-${chapterNum}`;
}

/**
 * Load a chapter by ID
 */
export async function loadChapter(chapterId: string): Promise<Chapter | null> {
  if (chapterCache.has(chapterId)) {
    return chapterCache.get(chapterId)!;
  }

  try {
    const module = await import(`@/data/levels/${chapterId}`);
    const chapter = module.chapter as Chapter;

    chapterCache.set(chapterId, chapter);

    return chapter;
  } catch (error) {
    console.error(`Failed to load chapter ${chapterId}:`, error);
    return null;
  }
}

/**
 * Get all chapters
 */
export async function getAllChapters(): Promise<Chapter[]> {
  try {
    const module = await import("@/data/chapters");
    return module.chapters as Chapter[];
  } catch (error) {
    console.error("Failed to load chapters:", error);
    return [];
  }
}

/**
 * Get all levels for a chapter
 */
export async function getLevelsByChapter(chapterId: string): Promise<Level[]> {
  const chapter = await loadChapter(chapterId);
  if (!chapter) return [];

  const levels: Level[] = [];
  for (const levelId of chapter.levels) {
    const level = await loadLevel(levelId);
    if (level) {
      levels.push(level);
    }
  }

  return levels;
}

/**
 * Get the next level after the current one
 */
export async function getNextLevel(
  currentLevelId: string,
): Promise<Level | null> {
  const [chapterNum, levelNum] = currentLevelId.split("-").map(Number);

  // Try next level in same chapter
  const nextLevelId = `${chapterNum}-${levelNum + 1}`;
  const nextLevel = await loadLevel(nextLevelId);

  if (nextLevel) {
    return nextLevel;
  }

  // Try first level of next chapter
  const firstOfNextChapter = `${chapterNum + 1}-1`;
  return await loadLevel(firstOfNextChapter);
}

/**
 * Get the previous level
 */
export async function getPreviousLevel(
  currentLevelId: string,
): Promise<Level | null> {
  const [chapterNum, levelNum] = currentLevelId.split("-").map(Number);

  if (levelNum > 1) {
    // Previous level in same chapter
    return await loadLevel(`${chapterNum}-${levelNum - 1}`);
  } else if (chapterNum > 1) {
    // Need to find last level of previous chapter
    const prevChapter = await loadChapter(getChapterName(chapterNum - 1));
    if (prevChapter && prevChapter.levels.length > 0) {
      const lastLevelId = prevChapter.levels[prevChapter.levels.length - 1];
      return await loadLevel(lastLevelId);
    }
  }

  return null;
}

/**
 * Validate level data structure
 */
export function validateLevel(level: Level): {
  valid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  if (!level.id) errors.push("Level missing id");
  if (!level.title) errors.push("Level missing title");
  if (!level.scene) errors.push("Level missing scene");
  if (!level.scene?.html) errors.push("Level missing scene.html");
  if (!level.winConditions || level.winConditions.length === 0) {
    errors.push("Level missing win conditions");
  }
  if (!level.allowedProperties || level.allowedProperties.length === 0) {
    errors.push("Level missing allowed properties");
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * Get level progress status
 */
export function getLevelStatus(
  levelId: string,
  completedLevels: Record<string, { completed: boolean; stars: number }>,
): "locked" | "available" | "completed" {
  const completion = completedLevels[levelId];

  if (completion?.completed) {
    return "completed";
  }

  // Check if previous level is completed
  const [chapterNum, levelNum] = levelId.split("-").map(Number);

  // First level of first chapter is always available
  if (chapterNum === 1 && levelNum === 1) {
    return "available";
  }

  // Check previous level
  const prevLevelId = levelNum > 1 ? `${chapterNum}-${levelNum - 1}` : null; // Would need to check last level of prev chapter

  if (prevLevelId && completedLevels[prevLevelId]?.completed) {
    return "available";
  }

  // For first level of a chapter, check if previous chapter's last level is done
  if (levelNum === 1 && chapterNum > 1) {
    // Simplified: just check if any level from prev chapter is completed
    const prevChapterPrefix = `${chapterNum - 1}-`;
    const hasPrevChapterCompletion = Object.keys(completedLevels).some(
      (id) =>
        id.startsWith(prevChapterPrefix) && completedLevels[id]?.completed,
    );
    if (hasPrevChapterCompletion) {
      return "available";
    }
  }

  return "locked";
}

/**
 * Clear level cache
 */
export function clearLevelCache(): void {
  levelCache.clear();
  chapterCache.clear();
}
