import type { Chapter } from "@/types";

export const chapter: Chapter = {
  id: "chapter-1-basics",
  order: 1,
  title: "Box Basics",
  description: "Learn the fundamentals of CSS box model",
  icon: "📦",
  color: "#3B82F6",
  levels: ["1-1", "1-2", "1-3", "1-4", "1-5"],
  unlockRequirement: {
    type: "levels",
    value: 0,
  },
};
