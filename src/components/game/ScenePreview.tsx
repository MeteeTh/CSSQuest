"use client";

import { useRef, useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui";
import { parseCSSString, applyCSSToElement } from "@/lib/css/parser";

interface ScenePreviewProps {
  sceneHTML: string;
  baseCSS: string;
  playerCSS: string;
  editableSelector: string;
  goalCSS?: string;
  showGoal?: boolean;
  className?: string;
}

export function ScenePreview({
  sceneHTML,
  baseCSS,
  playerCSS,
  editableSelector,
  goalCSS,
  showGoal: initialShowGoal = false,
  className,
}: ScenePreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const [showGoal, setShowGoal] = useState(initialShowGoal);
  const [error, setError] = useState<string | null>(null);

  // Apply CSS to scene
  useEffect(() => {
    if (!sceneRef.current) return;

    try {
      setError(null);

      // Reset the scene
      sceneRef.current.innerHTML = sceneHTML;

      // Apply base CSS via style tag
      const styleId = "scene-base-style";
      let styleEl = sceneRef.current.querySelector(
        `#${styleId}`,
      ) as HTMLStyleElement;

      if (!styleEl) {
        styleEl = document.createElement("style");
        styleEl.id = styleId;
        sceneRef.current.prepend(styleEl);
      }
      styleEl.textContent = baseCSS;

      // Parse and apply player CSS
      if (playerCSS.trim()) {
        const parsed = parseCSSString(playerCSS);

        for (const rule of parsed) {
          // Only apply to editable elements
          if (rule.selector.includes(editableSelector.replace(".", ""))) {
            const elements = sceneRef.current.querySelectorAll(rule.selector);
            elements.forEach((el) => {
              applyCSSToElement(el as HTMLElement, rule);
            });
          }
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "CSS error");
    }
  }, [sceneHTML, baseCSS, playerCSS, editableSelector]);

  return (
    <div className={cn("relative flex flex-col h-full", className)}>
      {/* Preview Header */}
      <div className="flex items-center justify-between p-3 bg-[var(--bg-tertiary)] border-b border-[var(--border-primary)]">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-sm text-[var(--text-secondary)]">Preview</span>
        </div>

        {goalCSS && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowGoal(!showGoal)}
            className="text-xs"
          >
            {showGoal ? <EyeOff size={14} /> : <Eye size={14} />}
            <span>{showGoal ? "Hide Goal" : "Show Goal"}</span>
          </Button>
        )}
      </div>

      {/* Scene Container */}
      <div
        ref={containerRef}
        className="flex-1 relative overflow-hidden scene-container"
      >
        {/* Main Scene */}
        <div
          ref={sceneRef}
          className="absolute inset-0 p-4"
          style={{ isolation: "isolate" }}
        />

        {/* Goal Overlay */}
        {showGoal && goalCSS && (
          <div
            className="absolute inset-0 p-4 pointer-events-none"
            style={{
              opacity: 0.4,
              filter: "hue-rotate(120deg)",
            }}
          >
            <div
              dangerouslySetInnerHTML={{ __html: sceneHTML }}
              style={{
                position: "relative",
              }}
            />
            <style>{baseCSS}</style>
            <style>{goalCSS}</style>
          </div>
        )}

        {/* Error Overlay */}
        {error && (
          <div className="absolute bottom-4 left-4 right-4 p-3 bg-red-500/20 border border-red-500/50 rounded-lg">
            <p className="text-sm text-red-400 font-mono">{error}</p>
          </div>
        )}
      </div>

      {/* Goal Indicator */}
      {showGoal && (
        <div className="absolute bottom-4 right-4 flex items-center gap-2 px-3 py-1.5 bg-emerald-500/20 border border-emerald-500/50 rounded-full">
          <div className="w-2 h-2 rounded-full bg-emerald-500" />
          <span className="text-xs text-emerald-400">Goal Preview</span>
        </div>
      )}
    </div>
  );
}

// Export ref for win condition checking
export function useSceneRef() {
  const ref = useRef<HTMLDivElement>(null);
  return ref;
}
