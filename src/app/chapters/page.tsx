"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Lock, Star, CheckCircle, ChevronRight } from "lucide-react";
import { Button, Card, StarRating } from "@/components/ui";
import { chapters } from "@/data/chapters";
import { useProgressStore } from "@/store/progressStore";
import { cn } from "@/lib/utils";

export default function ChaptersPage() {
  const { completedLevels, unlockedChapters } = useProgressStore();

  // Calculate chapter progress
  const getChapterProgress = (chapter: (typeof chapters)[0]) => {
    const completed = chapter.levels.filter(
      (levelId) => completedLevels[levelId]?.completed,
    ).length;
    const stars = chapter.levels.reduce(
      (sum, levelId) => sum + (completedLevels[levelId]?.stars || 0),
      0,
    );
    return { completed, total: chapter.levels.length, stars };
  };

  const isChapterUnlocked = (chapterId: string, index: number) => {
    if (index === 0) return true;
    if (unlockedChapters.includes(chapterId)) return true;

    // Check if previous chapter is completed
    const prevChapter = chapters[index - 1];
    const prevProgress = getChapterProgress(prevChapter);
    return prevProgress.completed === prevProgress.total;
  };

  return (
    <div className="min-h-screen bg-[var(--bg-primary)]">
      {/* Header */}
      <header className="sticky top-0 z-50 flex items-center gap-4 p-4 bg-[var(--bg-secondary)]/80 backdrop-blur-lg border-b border-[var(--border-primary)]">
        <Link href="/">
          <Button variant="ghost" size="icon">
            <ArrowLeft size={20} />
          </Button>
        </Link>
        <h1 className="text-xl font-bold text-[var(--text-primary)]">
          Chapters
        </h1>
      </header>

      {/* Chapter List */}
      <main className="max-w-3xl mx-auto p-6 space-y-6">
        {chapters.map((chapter, index) => {
          const progress = getChapterProgress(chapter);
          const unlocked = isChapterUnlocked(chapter.id, index);
          const isComplete = progress.completed === progress.total;

          return (
            <motion.div
              key={chapter.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card
                className={cn(
                  "relative overflow-hidden",
                  !unlocked && "opacity-60",
                )}
                hover={unlocked}
              >
                {/* Background Gradient */}
                <div
                  className="absolute inset-0 opacity-10"
                  style={{
                    background: `linear-gradient(135deg, ${chapter.color}40, transparent)`,
                  }}
                />

                <div className="relative flex items-start gap-4">
                  {/* Icon */}
                  <div
                    className="w-16 h-16 rounded-xl flex items-center justify-center text-3xl shadow-lg shrink-0"
                    style={{
                      background: `linear-gradient(135deg, ${chapter.color}, ${chapter.color}aa)`,
                      boxShadow: `0 10px 30px ${chapter.color}40`,
                    }}
                  >
                    {unlocked ? (
                      chapter.icon
                    ) : (
                      <Lock size={24} className="text-white/70" />
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-lg font-semibold text-[var(--text-primary)] flex items-center gap-2">
                          {chapter.title}
                          {isComplete && (
                            <CheckCircle
                              size={18}
                              className="text-emerald-400"
                            />
                          )}
                        </h3>
                        <p className="text-sm text-[var(--text-secondary)] mt-1">
                          {chapter.description}
                        </p>
                      </div>

                      {unlocked && (
                        <Link href={`/play/${chapter.levels[0]}`}>
                          <Button variant="secondary" size="sm">
                            <span>{isComplete ? "Replay" : "Play"}</span>
                            <ChevronRight size={16} />
                          </Button>
                        </Link>
                      )}
                    </div>

                    {/* Progress */}
                    <div className="mt-4 flex items-center gap-4">
                      {/* Progress Bar */}
                      <div className="flex-1">
                        <div className="flex items-center justify-between text-xs text-[var(--text-muted)] mb-1">
                          <span>
                            {progress.completed}/{progress.total} Levels
                          </span>
                          <span className="flex items-center gap-1">
                            <Star
                              size={12}
                              className="text-yellow-400 fill-yellow-400"
                            />
                            {progress.stars}/{progress.total * 3}
                          </span>
                        </div>
                        <div className="h-2 bg-[var(--bg-tertiary)] rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{
                              width: `${(progress.completed / progress.total) * 100}%`,
                            }}
                            transition={{
                              delay: index * 0.1 + 0.3,
                              duration: 0.5,
                            }}
                            className="h-full rounded-full"
                            style={{ background: chapter.color }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Level Grid */}
                    {unlocked && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {chapter.levels.map((levelId) => {
                          const completion = completedLevels[levelId];
                          const levelNum = levelId.split("-")[1];

                          return (
                            <Link key={levelId} href={`/play/${levelId}`}>
                              <div
                                className={cn(
                                  "w-10 h-10 rounded-lg flex flex-col items-center justify-center text-xs font-medium transition-all",
                                  completion?.completed
                                    ? "bg-[var(--accent-success)]/20 text-emerald-400 border border-emerald-500/30"
                                    : "bg-[var(--bg-tertiary)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] border border-transparent",
                                )}
                              >
                                <span>{levelNum}</span>
                                {completion?.stars && (
                                  <div className="flex mt-0.5">
                                    {Array.from({ length: 3 }, (_, i) => (
                                      <div
                                        key={i}
                                        className={cn(
                                          "w-1.5 h-1.5 rounded-full",
                                          i < completion.stars
                                            ? "bg-yellow-400"
                                            : "bg-zinc-600",
                                        )}
                                      />
                                    ))}
                                  </div>
                                )}
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </main>
    </div>
  );
}
