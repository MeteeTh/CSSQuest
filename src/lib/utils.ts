import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge Tailwind CSS classes with clsx
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format time in seconds to MM:SS format
 */
export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
}

/**
 * Delay execution for a given number of milliseconds
 */
export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Generate a unique ID
 */
export function generateId(): string {
  return Math.random().toString(36).substring(2, 9);
}

/**
 * Clamp a number between min and max
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Debounce function execution
 */
export function debounce<T extends (...args: Parameters<T>) => void>(
  func: T,
  wait: number,
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout> | null = null;

  return (...args: Parameters<T>) => {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
    timeoutId = setTimeout(() => {
      func(...args);
    }, wait);
  };
}

/**
 * Calculate XP required for a given level
 */
export function xpForLevel(level: number): number {
  if (level <= 1) return 0;
  return Math.floor(500 * Math.pow(1.5, level - 2));
}

/**
 * Calculate level from total XP
 */
export function levelFromXp(xp: number): number {
  let level = 1;
  let requiredXp = 0;

  while (xp >= requiredXp) {
    level++;
    requiredXp += xpForLevel(level);
  }

  return level - 1;
}

/**
 * Get star count based on performance
 */
export function calculateStars(
  time: number,
  attempts: number,
  hintsUsed: number,
  parTime: number,
): number {
  let stars = 1; // Base star for completion

  // Time bonus
  if (time <= parTime) {
    stars++;
  }

  // Perfect bonus (no hints, few attempts)
  if (hintsUsed === 0 && attempts <= 3) {
    stars++;
  }

  return stars;
}
