"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  CodeEditor,
  ScenePreview,
  ControlBar,
  PropertyHelper,
  WinModal,
} from "@/components/game";
import { GameLayout } from "@/components/layout";
import { useGameStore } from "@/store/gameStore";
import { useProgressStore } from "@/store/progressStore";
import { loadLevel, getNextLevel } from "@/lib/game/levelLoader";
import { chapters } from "@/data/chapters";
import { checkAllConditions } from "@/lib/game/winCondition";
import { parseCSSString, applyCSSToElement } from "@/lib/css/parser";
import type { Level, LevelResult, WinResult } from "@/types";
import { cn } from "@/lib/utils";

export default function PlayPage() {
  const params = useParams();
  const router = useRouter();
  const levelId = params.levelId as string;

  // Refs
  const sceneRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Local state
  const [level, setLevel] = useState<Level | null>(null);
  const [loading, setLoading] = useState(true);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [showWinModal, setShowWinModal] = useState(false);
  const [levelResult, setLevelResult] = useState<LevelResult | null>(null);
  const [feedbackMessage, setFeedbackMessage] = useState<{
    type: "error" | "success" | "info";
    message: string;
    details?: string;
  } | null>(null);

  // Stores
  const {
    playerCSS,
    attempts,
    hintsUsed,
    revealedHints,
    isCompleted,
    errors,
    loadLevel: loadLevelToStore,
    updateCSS,
    useHint,
    resetLevel,
  } = useGameStore();

  const { updateLevelCompletion } = useProgressStore();

  // Load level on mount
  useEffect(() => {
    async function fetchLevel() {
      setLoading(true);
      const loadedLevel = await loadLevel(levelId);

      if (loadedLevel) {
        setLevel(loadedLevel);
        loadLevelToStore(loadedLevel);
      } else {
        // Level not found, redirect to home
        router.push("/");
      }

      setLoading(false);
    }

    fetchLevel();
  }, [levelId, loadLevelToStore, router]);

  // Timer
  useEffect(() => {
    if (level && !isCompleted) {
      timerRef.current = setInterval(() => {
        setElapsedTime((prev) => prev + 1);
      }, 1000);
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [level, isCompleted]);

  // Apply CSS to scene and check win
  const handleRunCode = useCallback(() => {
    if (!level || !sceneRef.current) return;

    // Apply player CSS to scene
    const sceneElement = sceneRef.current.querySelector(
      ".scene-inner",
    ) as HTMLElement;
    if (!sceneElement) return;

    try {
      // Reset scene first
      const targetElement = sceneElement.querySelector(
        level.scene.editableSelector,
      ) as HTMLElement;
      if (targetElement) {
        // Remove inline styles
        targetElement.removeAttribute("style");

        // Apply player CSS
        const parsed = parseCSSString(playerCSS);
        for (const rule of parsed) {
          if (
            rule.selector.includes(
              level.scene.editableSelector.replace(".", ""),
            )
          ) {
            applyCSSToElement(targetElement, rule);
          }
        }
      }

      // Check win conditions
      const result = checkAllConditions(level.winConditions, sceneElement);

      if (result.isWin) {
        // Stop timer
        if (timerRef.current) {
          clearInterval(timerRef.current);
        }

        // Clear any previous feedback
        setFeedbackMessage(null);

        // Calculate result
        let stars = 1;
        if (elapsedTime <= level.estimatedTime) stars++;
        if (hintsUsed === 0 && attempts <= 3) stars++;

        let xpEarned = 100;
        xpEarned += stars * 50;
        if (hintsUsed === 0) xpEarned += 30;
        if (elapsedTime <= level.estimatedTime) xpEarned += 20;

        const completionResult: LevelResult = {
          levelId: level.id,
          completed: true,
          stars,
          time: elapsedTime,
          attempts: attempts + 1,
          hintsUsed,
          cssUsed: playerCSS,
          xpEarned,
        };

        setLevelResult(completionResult);
        updateLevelCompletion(completionResult);
        setShowWinModal(true);
      } else {
        // Show error feedback for failed conditions
        const failedConditions = result.details.filter((d) => !d.passed);
        if (failedConditions.length > 0) {
          const firstFailed = failedConditions[0];
          const propertyName =
            Object.keys(firstFailed.condition.expected)[0] || "value";

          let errorMessage = "❌ ยังไม่ถูกต้อง!";
          let detailMessage = "";

          if (firstFailed.actual && firstFailed.expected) {
            detailMessage = `${propertyName}: ได้ ${firstFailed.actual} แต่ต้องการ ${firstFailed.expected}`;
          } else if (firstFailed.condition.message) {
            detailMessage = firstFailed.condition.message;
          } else {
            detailMessage = `ลองตรวจสอบค่า ${propertyName} อีกครั้ง`;
          }

          setFeedbackMessage({
            type: "error",
            message: errorMessage,
            details: detailMessage,
          });
        }
      }
    } catch (error) {
      console.error("Error running code:", error);
      setFeedbackMessage({
        type: "error",
        message: "❌ เกิดข้อผิดพลาด",
        details: "ไม่สามารถรันโค้ดได้ กรุณาตรวจสอบ syntax",
      });
    }
  }, [
    level,
    playerCSS,
    elapsedTime,
    attempts,
    hintsUsed,
    updateLevelCompletion,
  ]);

  // Get current hint
  const getAvailableHints = () => {
    if (!level) return [];
    return level.hints.filter((h) => !revealedHints.includes(h.id));
  };

  const handleUseHint = () => {
    const availableHints = getAvailableHints();
    if (availableHints.length > 0) {
      useHint(availableHints[0].id);
    }
  };

  const handleReset = () => {
    resetLevel();
    setElapsedTime(0);
    setFeedbackMessage(null);

    // Reset scene
    if (sceneRef.current && level) {
      const targetElement = sceneRef.current.querySelector(
        level.scene.editableSelector,
      ) as HTMLElement;
      if (targetElement) {
        targetElement.removeAttribute("style");
      }
    }
  };

  const handleNextLevel = async () => {
    if (!level) return;

    const next = await getNextLevel(level.id);
    if (next) {
      router.push(`/play/${next.id}`);
    } else {
      router.push("/chapters");
    }
    setShowWinModal(false);
  };

  const handleRetry = () => {
    handleReset();
    setShowWinModal(false);
    setLevelResult(null);
  };

  // Get chapter info
  const getChapterTitle = () => {
    if (!level) return "";
    const chapter = chapters.find((c) => c.id === level.chapter);
    return chapter?.title || "";
  };

  // Loading state
  if (loading) {
    return (
      <GameLayout>
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin mx-auto mb-4" />
            <p className="text-[var(--text-muted)]">Loading level...</p>
          </div>
        </div>
      </GameLayout>
    );
  }

  // Level not found
  if (!level) {
    return (
      <GameLayout>
        <div className="flex-1 flex items-center justify-center">
          <p className="text-[var(--text-muted)]">Level not found</p>
        </div>
      </GameLayout>
    );
  }

  return (
    <GameLayout levelTitle={level.title} chapterTitle={getChapterTitle()}>
      {/* Game Area */}
      <div className="flex-1 flex flex-col lg:flex-row min-h-0 overflow-hidden">
        {/* Left Panel - Editor */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:w-1/2 flex flex-col min-h-0 lg:h-full lg:border-r border-[var(--border-primary)] overflow-hidden"
        >
          {/* Level Info - Collapsible on mobile */}
          <div className="shrink-0 p-3 sm:p-4 border-b border-[var(--border-primary)]">
            <h2 className="text-base sm:text-lg font-semibold text-[var(--text-primary)] mb-1">
              {level.title}
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
              {level.description}
            </p>

            {/* Revealed Hints */}
            {revealedHints.length > 0 && (
              <div className="mt-2 sm:mt-3 space-y-2">
                {level.hints
                  .filter((h) => revealedHints.includes(h.id))
                  .map((hint) => (
                    <div
                      key={hint.id}
                      className="flex items-start gap-2 p-2 bg-amber-500/10 border border-amber-500/30 rounded-lg"
                    >
                      <span className="text-amber-500">💡</span>
                      <p className="text-xs sm:text-sm text-amber-200">
                        {hint.text}
                      </p>
                    </div>
                  ))}
              </div>
            )}
          </div>

          {/* Property Helper */}
          <div className="shrink-0 p-3 sm:p-4 border-b border-[var(--border-primary)]">
            <PropertyHelper
              allowedProperties={level.allowedProperties}
              revealedProperties={level.hints
                .filter((h) => revealedHints.includes(h.id) && h.revealProperty)
                .map((h) => h.revealProperty!)}
            />
          </div>

          {/* Code Editor */}
          <div className="flex-1 min-h-0 overflow-hidden">
            <CodeEditor
              value={playerCSS}
              onChange={updateCSS}
              allowedProperties={level.allowedProperties}
              height="100%"
            />
          </div>

          {/* Errors */}
          {errors.length > 0 && (
            <div className="p-3 bg-red-500/10 border-t border-red-500/30">
              {errors.map((error, i) => (
                <p key={i} className="text-sm text-red-400 font-mono">
                  Line {error.line}: {error.message}
                </p>
              ))}
            </div>
          )}

          {/* Feedback Message */}
          {feedbackMessage && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "p-4 border-t",
                feedbackMessage.type === "error" &&
                  "bg-red-500/10 border-red-500/30",
                feedbackMessage.type === "success" &&
                  "bg-green-500/10 border-green-500/30",
                feedbackMessage.type === "info" &&
                  "bg-blue-500/10 border-blue-500/30",
              )}
            >
              <p
                className={cn(
                  "font-semibold text-base",
                  feedbackMessage.type === "error" && "text-red-400",
                  feedbackMessage.type === "success" && "text-green-400",
                  feedbackMessage.type === "info" && "text-blue-400",
                )}
              >
                {feedbackMessage.message}
              </p>
              {feedbackMessage.details && (
                <p className="text-sm text-[var(--text-secondary)] mt-1 font-mono">
                  {feedbackMessage.details}
                </p>
              )}
            </motion.div>
          )}
        </motion.div>

        {/* Right Panel - Preview */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:w-1/2 flex flex-col min-h-0 lg:h-full overflow-hidden"
        >
          {/* Scene Preview */}
          <div ref={sceneRef} className="flex-1 min-h-0 overflow-hidden">
            <div className="h-full flex flex-col">
              <div className="shrink-0 flex items-center justify-between p-2 sm:p-3 bg-[var(--bg-tertiary)] border-b border-[var(--border-primary)]">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs sm:text-sm text-[var(--text-secondary)]">
                    ตัวอย่าง
                  </span>
                </div>
              </div>

              <div className="flex-1 relative overflow-hidden scene-container">
                {/* Inner Scene Container for checking */}
                <div
                  className="scene-inner absolute inset-0 flex items-center justify-center"
                  dangerouslySetInnerHTML={{ __html: level.scene.html }}
                />

                {/* Base CSS */}
                <style>{level.scene.baseCSS}</style>

                {/* Player CSS (also apply via style tag for visual) */}
                <style>{playerCSS}</style>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Control Bar */}
      <ControlBar
        onRun={handleRunCode}
        onReset={handleReset}
        onHint={handleUseHint}
        isCompleted={isCompleted}
        hintsAvailable={getAvailableHints().length}
        hintsUsed={hintsUsed}
        elapsedTime={elapsedTime}
        attempts={attempts}
      />

      {/* Win Modal */}
      <WinModal
        isOpen={showWinModal}
        result={levelResult}
        onClose={() => setShowWinModal(false)}
        onNextLevel={handleNextLevel}
        onRetry={handleRetry}
      />
    </GameLayout>
  );
}
