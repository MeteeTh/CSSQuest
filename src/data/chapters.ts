import type { Chapter } from "@/types";

export const chapters: Chapter[] = [
  {
    id: "chapter-1-basics",
    order: 1,
    title: "พื้นฐาน Box Model",
    description:
      "เรียนรู้พื้นฐาน CSS Box Model: width, height, margin, padding และ border",
    icon: "📦",
    color: "#3B82F6", // Blue
    levels: ["1-1", "1-2", "1-3", "1-4", "1-5"],
    unlockRequirement: {
      type: "levels",
      value: 0,
    },
  },
  {
    id: "chapter-2-flexbox",
    order: 2,
    title: "Flexbox เบื้องต้น",
    description:
      "เรียนรู้การจัดวาง Layout ด้วย display: flex, justify-content และ align-items",
    icon: "📐",
    color: "#8B5CF6", // Purple
    levels: ["2-1", "2-2", "2-3", "2-4", "2-5", "2-6", "2-7", "2-8"],
    unlockRequirement: {
      type: "chapter",
      value: "chapter-1-basics",
    },
  },
  {
    id: "chapter-3-grid",
    order: 3,
    title: "CSS Grid",
    description: "สำรวจ CSS Grid สำหรับการจัดวาง Layout แบบ 2 มิติ",
    icon: "🔲",
    color: "#10B981", // Green
    levels: ["3-1", "3-2", "3-3", "3-4", "3-5", "3-6", "3-7", "3-8"],
    unlockRequirement: {
      type: "chapter",
      value: "chapter-2-flexbox",
    },
  },
  {
    id: "chapter-4-position",
    order: 4,
    title: "การจัดตำแหน่ง",
    description: "ควบคุมตำแหน่ง Element ด้วย relative, absolute และ transform",
    icon: "🎯",
    color: "#F59E0B", // Amber
    levels: ["4-1", "4-2", "4-3", "4-4", "4-5", "4-6"],
    unlockRequirement: {
      type: "chapter",
      value: "chapter-3-grid",
    },
  },
  {
    id: "chapter-5-animation",
    order: 5,
    title: "แอนิเมชัน",
    description:
      "สร้างชีวิตชีวาให้ Element ด้วย transitions และ keyframe animations",
    icon: "✨",
    color: "#EF4444", // Red
    levels: ["5-1", "5-2", "5-3", "5-4", "5-5", "5-6"],
    unlockRequirement: {
      type: "chapter",
      value: "chapter-4-position",
    },
  },
];

export function getChapterById(id: string): Chapter | undefined {
  return chapters.find((c) => c.id === id);
}

export function getChapterByOrder(order: number): Chapter | undefined {
  return chapters.find((c) => c.order === order);
}

export function isChapterUnlocked(
  chapterId: string,
  unlockedChapters: string[],
  completedLevels: Record<string, { completed: boolean }>,
): boolean {
  const chapter = getChapterById(chapterId);
  if (!chapter) return false;

  // Already unlocked
  if (unlockedChapters.includes(chapterId)) return true;

  // Check unlock requirement
  const req = chapter.unlockRequirement;

  switch (req.type) {
    case "levels":
      const completedCount = Object.values(completedLevels).filter(
        (l) => l.completed,
      ).length;
      return completedCount >= (req.value as number);

    case "chapter":
      const requiredChapter = getChapterById(req.value as string);
      if (!requiredChapter) return false;
      // Check if all levels in required chapter are completed
      return requiredChapter.levels.every(
        (levelId) => completedLevels[levelId]?.completed,
      );

    case "xp":
      // Would need XP from store
      return false;

    default:
      return false;
  }
}
