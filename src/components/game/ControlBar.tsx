"use client";

import {
  Play,
  RotateCcw,
  Lightbulb,
  ChevronRight,
  ChevronLeft,
  Clock,
  RefreshCw,
} from "lucide-react";
import { Button } from "@/components/ui";
import { cn } from "@/lib/utils";
import { formatTime } from "@/lib/utils";

interface ControlBarProps {
  onRun: () => void;
  onReset: () => void;
  onHint: () => void;
  onNext?: () => void;
  onPrev?: () => void;
  isRunning?: boolean;
  isCompleted?: boolean;
  hintsAvailable?: number;
  hintsUsed?: number;
  elapsedTime?: number;
  attempts?: number;
  className?: string;
}

export function ControlBar({
  onRun,
  onReset,
  onHint,
  onNext,
  onPrev,
  isRunning = false,
  isCompleted = false,
  hintsAvailable = 0,
  hintsUsed = 0,
  elapsedTime = 0,
  attempts = 0,
  className,
}: ControlBarProps) {
  return (
    <div
      className={cn(
        "shrink-0 flex items-center justify-center gap-2 sm:gap-4 p-2 sm:p-4",
        "bg-[var(--bg-secondary)] border-t border-[var(--border-primary)]",
        className,
      )}
    >
      {/* Left: Navigation (Hidden on mobile if not needed) */}
      <div className="hidden sm:flex items-center gap-2">
        {onPrev && (
          <Button
            variant="ghost"
            size="icon"
            onClick={onPrev}
            title="Previous Level"
          >
            <ChevronLeft size={20} />
          </Button>
        )}
        {onNext && (
          <Button
            variant="ghost"
            size="icon"
            onClick={onNext}
            title="Next Level"
          >
            <ChevronRight size={20} />
          </Button>
        )}
      </div>

      {/* Center: Main Actions */}
      <div className="flex items-center gap-2 sm:gap-3">
        <Button
          variant="ghost"
          onClick={onHint}
          disabled={hintsAvailable === 0}
          className="relative px-2 sm:px-4"
        >
          <Lightbulb size={16} className="sm:w-[18px] sm:h-[18px]" />
          <span className="hidden sm:inline ml-1 font-thai">คำใบ้</span>
          {hintsAvailable > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center text-[10px] sm:text-xs bg-amber-500 text-white rounded-full font-mono">
              {hintsAvailable}
            </span>
          )}
        </Button>

        <Button
          variant={isCompleted ? "success" : "primary"}
          onClick={onRun}
          disabled={isRunning}
          isLoading={isRunning}
          className="min-w-[90px] sm:min-w-[120px] text-sm sm:text-base font-thai"
        >
          {!isRunning && <Play size={16} className="sm:w-[18px] sm:h-[18px]" />}
          <span className="ml-1">{isCompleted ? "สำเร็จ!" : "รันโค้ด"}</span>
        </Button>

        <Button
          variant="secondary"
          onClick={onReset}
          className="px-2 sm:px-4 font-thai"
        >
          <RotateCcw size={16} className="sm:w-[18px] sm:h-[18px]" />
          <span className="hidden sm:inline ml-1">รีเซ็ต</span>
        </Button>
      </div>

      {/* Right: Stats */}
      <div className="flex items-center gap-2 sm:gap-4 text-xs sm:text-sm">
        {/* Timer */}
        <div className="flex items-center gap-1 sm:gap-2 text-[var(--text-secondary)]">
          <Clock size={16} className="text-[var(--text-muted)]" />
          <span className="font-mono">{formatTime(elapsedTime)}</span>
        </div>

        {/* Attempts - Hidden on very small screens */}
        <div className="hidden xs:flex items-center gap-1 sm:gap-2 text-[var(--text-secondary)]">
          <RefreshCw size={16} className="text-[var(--text-muted)]" />
          <span className="font-mono">{attempts}</span>
        </div>

        {/* Hints Used */}
        {hintsUsed > 0 && (
          <div className="hidden sm:flex items-center gap-2 text-amber-400">
            <Lightbulb size={16} />
            <span className="font-mono">{hintsUsed}</span>
          </div>
        )}
      </div>
    </div>
  );
}
