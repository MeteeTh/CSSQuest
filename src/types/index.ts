// ========== Level Types ==========
export interface Level {
  id: string;
  chapter: string;
  order: number;
  title: string;
  description: string;
  difficulty: Difficulty;
  estimatedTime: number;

  allowedProperties: string[];
  blockedProperties?: string[];
  propertyHints?: Record<string, string>;

  scene: SceneConfig;
  winConditions: WinCondition[];
  hints: Hint[];
  solution: string;
  starConditions: StarCondition[];
}

export interface SceneConfig {
  html: string;
  baseCSS: string;
  editableSelector: string;
  viewportSize?: { width: number; height: number };
}

export interface WinCondition {
  type: WinConditionType;
  selector: string;
  expected: Record<string, string | number>;
  tolerance?: number;
  message?: string;
}

export type WinConditionType =
  | "style-match"
  | "position-match"
  | "layout-match"
  | "visibility"
  | "animation";

export type Difficulty = "easy" | "medium" | "hard";

export interface Hint {
  id: string;
  text: string;
  cost: number;
  revealProperty?: string;
}

export interface StarCondition {
  star: 1 | 2 | 3;
  type: "time" | "attempts" | "properties" | "no-hints";
  threshold: number;
}

// ========== Chapter Types ==========
export interface Chapter {
  id: string;
  order: number;
  title: string;
  description: string;
  icon: string;
  color: string;
  levels: string[];
  unlockRequirement: UnlockRequirement;
}

export interface UnlockRequirement {
  type: "xp" | "levels" | "chapter";
  value: number | string;
}

// ========== Progress Types ==========
export interface UserProgress {
  xp: number;
  level: number;
  completedLevels: Record<string, LevelCompletion>;
  unlockedChapters: string[];
  achievements: string[];
  settings: UserSettings;
}

export interface LevelCompletion {
  completed: boolean;
  stars: number;
  bestTime: number;
  attempts: number;
  hintsUsed: number;
  cssUsed?: string;
}

export interface UserSettings {
  soundEnabled: boolean;
  musicEnabled: boolean;
  soundVolume: number;
  musicVolume: number;
  editorTheme: string;
  fontSize: number;
  reducedMotion: boolean;
}

// ========== Game State Types ==========
export interface GameState {
  currentLevel: Level | null;
  playerCSS: string;
  isRunning: boolean;
  isCompleted: boolean;
  attempts: number;
  hintsUsed: number;
  revealedHints: string[];
  startTime: number | null;
  errors: CSSError[];
}

export interface CSSError {
  line: number;
  column: number;
  message: string;
  severity: "error" | "warning";
}

// ========== CSS Parser Types ==========
export interface ParsedCSS {
  selector: string;
  properties: Record<string, string>;
  raw: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: CSSError[];
  warnings: CSSError[];
}

export interface ApplyResult {
  success: boolean;
  errors: CSSError[];
}

// ========== Win Check Types ==========
export interface WinResult {
  isWin: boolean;
  passedConditions: number;
  totalConditions: number;
  details: WinConditionResult[];
}

export interface WinConditionResult {
  condition: WinCondition;
  passed: boolean;
  actual?: string | number;
  expected?: string | number;
}

// ========== Level Result Types ==========
export interface LevelResult {
  levelId: string;
  completed: boolean;
  stars: number;
  time: number;
  attempts: number;
  hintsUsed: number;
  cssUsed: string;
  xpEarned: number;
}
