# 🎮 CSS Puzzle Game - Complete Development Plan

> **Project Name:** CSSQuest (ชื่อชั่วคราว)  
> **Tech Stack:** Next.js 14 (App Router) + TypeScript + Zustand + Monaco Editor  
> **Target:** Web Browser (Desktop First, Mobile Later)

---

## 📋 Table of Contents

1. [Phase Overview](#phase-overview)
2. [Phase 1: Project Setup](#phase-1-project-setup)
3. [Phase 2: Core Game Engine](#phase-2-core-game-engine)
4. [Phase 3: Level System](#phase-3-level-system)
5. [Phase 4: UI/UX Implementation](#phase-4-uiux-implementation)
6. [Phase 5: Game Content](#phase-5-game-content)
7. [Phase 6: Progression System](#phase-6-progression-system)
8. [Phase 7: Polish & Audio](#phase-7-polish--audio)
9. [Phase 8: Testing & Deployment](#phase-8-testing--deployment)
10. [Data Models](#data-models)
11. [Folder Structure](#folder-structure)

---

## 🗓️ Phase Overview

| Phase | ชื่อ                  | ระยะเวลา | สถานะ |
| ----- | --------------------- | -------- | ----- |
| 1     | Project Setup         | 1 วัน    | ⬜    |
| 2     | Core Game Engine      | 3-4 วัน  | ⬜    |
| 3     | Level System          | 2-3 วัน  | ⬜    |
| 4     | UI/UX Implementation  | 3-4 วัน  | ⬜    |
| 5     | Game Content (Levels) | 5-7 วัน  | ⬜    |
| 6     | Progression System    | 2-3 วัน  | ⬜    |
| 7     | Polish & Audio        | 2-3 วัน  | ⬜    |
| 8     | Testing & Deployment  | 2-3 วัน  | ⬜    |

**รวมประมาณ: 3-4 สัปดาห์**

---

## 🔧 Phase 1: Project Setup

### 1.1 Initialize Next.js Project

```bash
npx create-next-app@latest ./ --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
```

### 1.2 Install Dependencies

```bash
# Core
npm install zustand @monaco-editor/react

# Animation & UI
npm install framer-motion lucide-react

# Utilities
npm install clsx tailwind-merge

# Audio (optional)
npm install howler
```

### 1.3 Project Configuration

- [ ] ตั้งค่า TypeScript (`tsconfig.json`)
- [ ] ตั้งค่า ESLint rules
- [ ] สร้าง global CSS variables
- [ ] ตั้งค่า fonts (Google Fonts: Inter, JetBrains Mono)

### 1.4 Folder Structure Setup

- [ ] สร้างโครงสร้างโฟลเดอร์ตาม [Folder Structure](#folder-structure)

---

## 🎯 Phase 2: Core Game Engine

### 2.1 CSS Parser & Validator

**File:** `src/lib/css/parser.ts`

```typescript
// Functions to implement:
- parseCSSString(css: string): ParsedCSS
- validateCSS(css: string, allowedProperties: string[]): ValidationResult
- applyCSSToElement(element: HTMLElement, css: ParsedCSS): void
- extractComputedStyles(element: HTMLElement): Record<string, string>
```

**Tasks:**

- [ ] Parse CSS string to object
- [ ] Validate syntax errors
- [ ] Check allowed properties
- [ ] Handle vendor prefixes
- [ ] Error message formatting

### 2.2 Win Condition Checker

**File:** `src/lib/game/winCondition.ts`

```typescript
// Win condition types:
type WinConditionType =
  | 'style-match'      // CSS properties match exactly
  | 'position-match'   // Element position within tolerance
  | 'layout-match'     // Child elements arrangement
  | 'visibility'       // Element visible/hidden state
  | 'animation'        // Animation is running

interface WinCondition {
  type: WinConditionType;
  selector: string;
  expected: Record<string, any>;
  tolerance?: number;
}

// Functions:
- checkWinCondition(condition: WinCondition): boolean
- checkAllConditions(conditions: WinCondition[]): WinResult
- compareStyles(actual: CSSStyleDeclaration, expected: Record<string, string>): boolean
- comparePositions(actual: DOMRect, expected: Position, tolerance: number): boolean
```

**Tasks:**

- [ ] Style comparison logic
- [ ] Position comparison with tolerance
- [ ] Layout comparison (children positions)
- [ ] Animation state detection
- [ ] Compound condition support (AND/OR)

### 2.3 Scene Controller

**File:** `src/lib/game/sceneController.ts`

```typescript
// Functions:
- initializeScene(level: Level): void
- applyPlayerCSS(css: string): ApplyResult
- resetScene(): void
- getSceneState(): SceneState
- toggleGoalOverlay(show: boolean): void
```

**Tasks:**

- [ ] Scene DOM management
- [ ] CSS injection (sandboxed)
- [ ] State snapshot/restore
- [ ] Goal overlay toggle
- [ ] Error boundary handling

### 2.4 Game State Store (Zustand)

**File:** `src/store/gameStore.ts`

```typescript
interface GameState {
  // Current game state
  currentLevel: Level | null;
  playerCSS: string;
  isRunning: boolean;
  isCompleted: boolean;

  // Attempt tracking
  attempts: number;
  hintsUsed: number;
  startTime: number | null;

  // Actions
  loadLevel: (levelId: string) => void;
  updateCSS: (css: string) => void;
  runCode: () => void;
  resetLevel: () => void;
  useHint: () => void;
  completeLevel: (result: LevelResult) => void;
}
```

**Tasks:**

- [ ] State structure design
- [ ] Actions implementation
- [ ] Persistence middleware (localStorage)
- [ ] State selectors

---

## 🧩 Phase 3: Level System

### 3.1 Level Data Model

**File:** `src/types/level.ts`

```typescript
interface Level {
  id: string;
  chapter: string;
  order: number;

  // Metadata
  title: string;
  description: string;
  difficulty: "easy" | "medium" | "hard";
  estimatedTime: number; // seconds

  // CSS constraints
  allowedProperties: string[];
  blockedProperties?: string[];
  propertyHints?: Record<string, string>;

  // Scene definition
  scene: {
    html: string; // Scene HTML structure
    baseCSS: string; // Starting CSS (readonly)
    editableSelector: string; // Which element player can style
  };

  // Win conditions
  winConditions: WinCondition[];

  // Hints
  hints: Hint[];

  // Solution (for reference/validation)
  solution: string;

  // Rewards
  maxStars: 3;
  starConditions: StarCondition[];
}

interface Hint {
  id: string;
  text: string;
  cost: number; // XP cost to reveal
  revealProperty?: string; // Optionally reveal a property
}

interface StarCondition {
  star: 1 | 2 | 3;
  type: "time" | "attempts" | "properties" | "no-hints";
  threshold: number;
}
```

### 3.2 Level Loader

**File:** `src/lib/game/levelLoader.ts`

```typescript
// Functions:
- loadLevel(levelId: string): Promise<Level>
- getLevelsByChapter(chapterId: string): Level[]
- getNextLevel(currentLevelId: string): Level | null
- getPreviousLevel(currentLevelId: string): Level | null
- validateLevel(level: Level): ValidationResult
```

**Tasks:**

- [ ] Level JSON/TS loading
- [ ] Level validation
- [ ] Chapter organization
- [ ] Level ordering

### 3.3 Level Content Files

**Location:** `src/data/levels/`

```
levels/
├── chapter-1-basics/
│   ├── index.ts          # Chapter metadata
│   ├── level-1-1.ts      # First level
│   ├── level-1-2.ts
│   └── ...
├── chapter-2-flexbox/
│   ├── index.ts
│   ├── level-2-1.ts
│   └── ...
└── index.ts              # All chapters export
```

---

## 🎨 Phase 4: UI/UX Implementation

### 4.1 Layout Components

#### Main Game Layout

**File:** `src/components/game/GameLayout.tsx`

```
┌─────────────────────────────────────────────────────────┐
│  [Logo]          Level 1-3: Centering          [Menu]   │  <- Header
├───────────────────────┬─────────────────────────────────┤
│                       │                                 │
│    Code Editor        │        Scene Preview            │
│    ┌─────────────┐    │        ┌───────────────┐        │
│    │ .target {   │    │        │               │        │
│    │   display:  │    │        │    ⭐ 🎯      │        │
│    │   flex;     │    │        │               │        │
│    │ }           │    │        └───────────────┘        │
│    └─────────────┘    │                                 │
│                       │        [Show Goal] toggle       │
├───────────────────────┴─────────────────────────────────┤
│  [💡 Hint]  [▶️ Run]  [↻ Reset]  │  ⏱️ 00:45  │ ⭐⭐☆  │  <- Control Bar
└─────────────────────────────────────────────────────────┘
```

**Tasks:**

- [ ] Responsive split layout
- [ ] Resizable panels
- [ ] Mobile layout (stacked)

#### Components List

```
src/components/
├── layout/
│   ├── Header.tsx
│   ├── Footer.tsx
│   └── GameLayout.tsx
│
├── game/
│   ├── CodeEditor.tsx        # Monaco wrapper
│   ├── ScenePreview.tsx      # DOM scene container
│   ├── ControlBar.tsx        # Run/Reset/Hint buttons
│   ├── LevelInfo.tsx         # Title, description, hints
│   ├── GoalOverlay.tsx       # Semi-transparent goal preview
│   ├── WinModal.tsx          # Success modal with stars
│   └── PropertyHelper.tsx    # Allowed properties panel
│
├── ui/
│   ├── Button.tsx
│   ├── Modal.tsx
│   ├── Card.tsx
│   ├── Badge.tsx
│   ├── Progress.tsx
│   ├── Tooltip.tsx
│   └── StarRating.tsx
│
├── menu/
│   ├── MainMenu.tsx
│   ├── ChapterSelect.tsx
│   ├── LevelSelect.tsx
│   └── Settings.tsx
│
└── effects/
    ├── Confetti.tsx
    ├── Shake.tsx
    └── Glow.tsx
```

### 4.2 Code Editor Configuration

**File:** `src/components/game/CodeEditor.tsx`

**Features:**

- [ ] CSS syntax highlighting
- [ ] Limited autocomplete (only allowed properties)
- [ ] Error underlining
- [ ] Line numbers
- [ ] Custom theme matching game style
- [ ] Read-only regions (for base CSS)

### 4.3 Scene Preview Component

**File:** `src/components/game/ScenePreview.tsx`

**Features:**

- [ ] Sandboxed CSS injection
- [ ] Scale to fit
- [ ] Goal overlay toggle
- [ ] Visual diff mode
- [ ] Error state display

### 4.4 Pages/Routes

```
src/app/
├── page.tsx                 # Landing/Main menu
├── play/
│   └── [levelId]/
│       └── page.tsx         # Game play page
├── chapters/
│   └── page.tsx             # Chapter selection
├── settings/
│   └── page.tsx             # Game settings
└── sandbox/
    └── page.tsx             # Free practice mode
```

---

## 📚 Phase 5: Game Content

### 5.1 Chapter 1: Box Basics (5 Levels)

| Level | Concept       | Goal                     |
| ----- | ------------- | ------------------------ |
| 1-1   | width, height | ทำให้กล่องมีขนาด 100x100 |
| 1-2   | margin        | เลื่อนกล่องไปขวา 50px    |
| 1-3   | padding       | เพิ่ม padding ให้ข้อความ |
| 1-4   | border        | ใส่กรอบให้กล่อง          |
| 1-5   | box-sizing    | รวมทุก concept           |

### 5.2 Chapter 2: Flexbox Frontier (8 Levels)

| Level | Concept                 | Goal                      |
| ----- | ----------------------- | ------------------------- |
| 2-1   | display: flex           | เปิด flex container       |
| 2-2   | justify-content: center | จัด items กลาง horizontal |
| 2-3   | align-items: center     | จัด items กลาง vertical   |
| 2-4   | flex-direction          | เปลี่ยนทิศทาง             |
| 2-5   | flex-wrap               | ให้ items ขึ้นบรรทัดใหม่  |
| 2-6   | gap                     | เว้นระยะห่าง              |
| 2-7   | flex-grow/shrink        | ปรับขนาด items            |
| 2-8   | Combined                | ปริศนารวม                 |

### 5.3 Chapter 3: Grid Galaxy (8 Levels)

| Level | Concept               | Goal                  |
| ----- | --------------------- | --------------------- |
| 3-1   | display: grid         | เปิด grid container   |
| 3-2   | grid-template-columns | กำหนด columns         |
| 3-3   | grid-template-rows    | กำหนด rows            |
| 3-4   | grid-gap              | เว้นระยะห่าง          |
| 3-5   | grid-column           | วาง item ข้าม columns |
| 3-6   | grid-row              | วาง item ข้าม rows    |
| 3-7   | grid-area             | วาง item ด้วย area    |
| 3-8   | Complex layout        | สร้าง layout ซับซ้อน  |

### 5.4 Chapter 4: Position Quest (6 Levels)

| Level | Concept              | Goal                       |
| ----- | -------------------- | -------------------------- |
| 4-1   | position: relative   | เลื่อน element             |
| 4-2   | position: absolute   | วาง element ตำแหน่งใดก็ได้ |
| 4-3   | position: fixed      | ติด element กับ viewport   |
| 4-4   | z-index              | จัดลำดับ layer             |
| 4-5   | transform: translate | เลื่อนด้วย transform       |
| 4-6   | Combined             | จัดวาง complex elements    |

### 5.5 Chapter 5: Animation Academy (6 Levels)

| Level | Concept              | Goal                   |
| ----- | -------------------- | ---------------------- |
| 5-1   | transition           | ทำ smooth transition   |
| 5-2   | transition timing    | ปรับ easing            |
| 5-3   | transform            | rotate, scale elements |
| 5-4   | @keyframes basic     | สร้าง animation        |
| 5-5   | animation properties | ควบคุม animation       |
| 5-6   | Complex animation    | รวมทุก concept         |

### 5.6 SVG Characters & Assets

**Location:** `public/assets/`

```
assets/
├── characters/
│   ├── player/
│   │   ├── idle.svg
│   │   ├── happy.svg
│   │   └── confused.svg
│   └── npc/
│       ├── guide.svg
│       └── boss.svg
│
├── environment/
│   ├── platforms/
│   ├── backgrounds/
│   └── decorations/
│
└── ui/
    ├── icons/
    └── buttons/
```

**Tasks:**

- [ ] Design main character (simple cute style)
- [ ] Create environment assets
- [ ] Create UI icons
- [ ] Animation states for characters

---

## 📈 Phase 6: Progression System

### 6.1 User Progress Store

**File:** `src/store/progressStore.ts`

```typescript
interface UserProgress {
  // Player stats
  xp: number;
  level: number;

  // Level completion
  completedLevels: Record<string, LevelCompletion>;

  // Unlocks
  unlockedChapters: string[];
  unlockedSkins: string[];
  unlockedThemes: string[];

  // Achievements
  achievements: string[];

  // Stats
  totalPlayTime: number;
  totalAttempts: number;
  perfectLevels: number;
}

interface LevelCompletion {
  completed: boolean;
  stars: number;
  bestTime: number;
  attempts: number;
  hintsUsed: number;
  cssUsed: string; // Best solution
}
```

### 6.2 XP & Leveling System

```typescript
// XP rewards
const XP_REWARDS = {
  levelComplete: 100,
  star: 50, // Per star
  noHints: 30,
  speedBonus: 20, // Under par time
  perfectSolution: 50, // Minimum properties
};

// Level requirements
const LEVEL_XP = [
  0, // Level 1
  500, // Level 2
  1200, // Level 3
  2000, // Level 4
  3000, // Level 5
  // ...
];
```

### 6.3 Achievements System

**File:** `src/data/achievements.ts`

```typescript
const ACHIEVEMENTS = [
  {
    id: 'first-win',
    title: 'First Steps',
    description: 'Complete your first level',
    icon: '🎯',
    condition: (progress) => progress.completedLevels.length >= 1
  },
  {
    id: 'flex-master',
    title: 'Flex Master',
    description: 'Complete all Flexbox levels with 3 stars',
    icon: '💪',
    condition: (progress) => /* check flexbox levels */
  },
  // ... more achievements
];
```

### 6.4 Unlockables

**Editor Themes:**

- Default Light
- Dark Mode
- Synthwave
- Forest
- Ocean

**Character Skins:**

- Default
- Robot
- Astronaut
- Wizard
- Ninja

---

## ✨ Phase 7: Polish & Audio

### 7.1 Visual Effects

**Success Effects:**

- [ ] Confetti burst on level complete
- [ ] Star animation (fly in)
- [ ] Glow effect on correct properties
- [ ] Screen shake on errors (subtle)

**Transitions:**

- [ ] Page transitions (Framer Motion)
- [ ] Modal animations
- [ ] Button hover effects
- [ ] Loading states

### 7.2 Audio System

**File:** `src/lib/audio/audioManager.ts`

```typescript
const SOUNDS = {
  // UI
  click: "click.mp3",
  hover: "hover.mp3",

  // Game
  keyPress: "keypress.mp3",
  run: "run.mp3",
  error: "error.mp3",
  success: "success.mp3",
  levelComplete: "level-complete.mp3",
  star: "star.mp3",

  // BGM
  menuBgm: "menu-bgm.mp3",
  gameBgm: "game-bgm.mp3",
};
```

**Tasks:**

- [ ] Sound effect integration
- [ ] Background music with volume control
- [ ] Mute toggle
- [ ] Audio preloading

### 7.3 Accessibility

- [ ] Keyboard navigation
- [ ] Screen reader support
- [ ] Color blind friendly palette
- [ ] Reduced motion option
- [ ] Font size options

---

## 🧪 Phase 8: Testing & Deployment

### 8.1 Testing

**Unit Tests:**

- [ ] CSS Parser tests
- [ ] Win condition checker tests
- [ ] Level validation tests

**Integration Tests:**

- [ ] Level flow tests
- [ ] Progress saving tests

**E2E Tests:**

- [ ] Complete level flow
- [ ] Chapter progression
- [ ] Settings persistence

### 8.2 Performance Optimization

- [ ] Code splitting
- [ ] Lazy loading levels
- [ ] Image optimization
- [ ] Monaco Editor lazy load
- [ ] Service Worker for offline

### 8.3 Deployment

**Platform:** Vercel (recommended for Next.js)

```bash
# Build
npm run build

# Deploy
vercel deploy
```

**Tasks:**

- [ ] Environment variables setup
- [ ] Analytics integration (optional)
- [ ] Error tracking (Sentry)
- [ ] Performance monitoring

---

## 📊 Data Models

### Complete Type Definitions

```typescript
// src/types/index.ts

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
  expected: Record<string, any>;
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
  startTime: number | null;
  errors: CSSError[];
}

export interface CSSError {
  line: number;
  column: number;
  message: string;
  severity: "error" | "warning";
}

// ========== Chapter Types ==========
export interface Chapter {
  id: string;
  order: number;
  title: string;
  description: string;
  icon: string;
  color: string;
  levels: string[]; // Level IDs
  unlockRequirement: UnlockRequirement;
}

export interface UnlockRequirement {
  type: "xp" | "levels" | "chapter";
  value: number | string;
}
```

---

## 📁 Folder Structure

```
first-project/
├── 📄 package.json
├── 📄 tsconfig.json
├── 📄 next.config.js
├── 📄 tailwind.config.js
├── 📄 DEVELOPMENT_PLAN.md
├── 📄 README.md
│
├── 📁 public/
│   ├── 📁 assets/
│   │   ├── 📁 characters/
│   │   ├── 📁 environment/
│   │   └── 📁 ui/
│   ├── 📁 sounds/
│   │   ├── 📁 sfx/
│   │   └── 📁 bgm/
│   └── 📁 fonts/
│
├── 📁 src/
│   ├── 📁 app/                    # Next.js App Router
│   │   ├── 📄 layout.tsx
│   │   ├── 📄 page.tsx            # Main menu
│   │   ├── 📄 globals.css
│   │   ├── 📁 play/
│   │   │   └── 📁 [levelId]/
│   │   │       └── 📄 page.tsx
│   │   ├── 📁 chapters/
│   │   │   └── 📄 page.tsx
│   │   ├── 📁 sandbox/
│   │   │   └── 📄 page.tsx
│   │   └── 📁 settings/
│   │       └── 📄 page.tsx
│   │
│   ├── 📁 components/
│   │   ├── 📁 layout/
│   │   │   ├── 📄 Header.tsx
│   │   │   ├── 📄 Footer.tsx
│   │   │   └── 📄 GameLayout.tsx
│   │   ├── 📁 game/
│   │   │   ├── 📄 CodeEditor.tsx
│   │   │   ├── 📄 ScenePreview.tsx
│   │   │   ├── 📄 ControlBar.tsx
│   │   │   ├── 📄 LevelInfo.tsx
│   │   │   ├── 📄 GoalOverlay.tsx
│   │   │   ├── 📄 WinModal.tsx
│   │   │   └── 📄 PropertyHelper.tsx
│   │   ├── 📁 menu/
│   │   │   ├── 📄 MainMenu.tsx
│   │   │   ├── 📄 ChapterSelect.tsx
│   │   │   ├── 📄 LevelSelect.tsx
│   │   │   └── 📄 Settings.tsx
│   │   ├── 📁 ui/
│   │   │   ├── 📄 Button.tsx
│   │   │   ├── 📄 Modal.tsx
│   │   │   ├── 📄 Card.tsx
│   │   │   └── 📄 ...
│   │   └── 📁 effects/
│   │       ├── 📄 Confetti.tsx
│   │       └── 📄 ...
│   │
│   ├── 📁 lib/
│   │   ├── 📁 css/
│   │   │   ├── 📄 parser.ts
│   │   │   ├── 📄 validator.ts
│   │   │   └── 📄 properties.ts
│   │   ├── 📁 game/
│   │   │   ├── 📄 winCondition.ts
│   │   │   ├── 📄 sceneController.ts
│   │   │   └── 📄 levelLoader.ts
│   │   ├── 📁 audio/
│   │   │   └── 📄 audioManager.ts
│   │   └── 📄 utils.ts
│   │
│   ├── 📁 store/
│   │   ├── 📄 gameStore.ts
│   │   ├── 📄 progressStore.ts
│   │   └── 📄 settingsStore.ts
│   │
│   ├── 📁 data/
│   │   ├── 📁 levels/
│   │   │   ├── 📁 chapter-1-basics/
│   │   │   │   ├── 📄 index.ts
│   │   │   │   ├── 📄 level-1-1.ts
│   │   │   │   └── 📄 ...
│   │   │   ├── 📁 chapter-2-flexbox/
│   │   │   └── 📄 index.ts
│   │   ├── 📄 chapters.ts
│   │   └── 📄 achievements.ts
│   │
│   ├── 📁 hooks/
│   │   ├── 📄 useGame.ts
│   │   ├── 📄 useProgress.ts
│   │   ├── 📄 useAudio.ts
│   │   └── 📄 useKeyboard.ts
│   │
│   └── 📁 types/
│       ├── 📄 index.ts
│       ├── 📄 level.ts
│       ├── 📄 game.ts
│       └── 📄 progress.ts
│
└── 📁 tests/
    ├── 📁 unit/
    ├── 📁 integration/
    └── 📁 e2e/
```

---

## ✅ Quick Start Checklist

เมื่อพร้อมเริ่มพัฒนา ให้ทำตามลำดับนี้:

### Day 1: Setup

- [ ] Initialize Next.js project
- [ ] Install all dependencies
- [ ] Setup folder structure
- [ ] Create type definitions
- [ ] Setup global styles

### Day 2-3: Core Engine

- [ ] CSS Parser
- [ ] CSS Validator
- [ ] Win Condition Checker
- [ ] Scene Controller

### Day 4-5: Basic UI

- [ ] GameLayout component
- [ ] CodeEditor integration
- [ ] ScenePreview component
- [ ] ControlBar component

### Day 6-7: First Playable Level

- [ ] Create Level 1-1
- [ ] Complete game flow (start → play → win)
- [ ] Basic win modal
- [ ] Level progression

### Week 2: Content & Polish

- [ ] Create more levels
- [ ] Progress system
- [ ] Chapter selection
- [ ] Visual effects
- [ ] Audio

### Week 3: Final Polish

- [ ] All achievements
- [ ] Settings page
- [ ] Performance optimization
- [ ] Testing
- [ ] Deploy

---

## 🚀 Next Steps

พร้อมเริ่มเมื่อไหร่ก็บอกได้เลยครับ! ผมจะช่วย:

1. **Initialize project** - สร้าง Next.js project และ setup ทุกอย่าง
2. **Start with Phase 1** - ทำทีละ Phase ตามแผน
3. **Jump to specific part** - ถ้าอยากเริ่มจากส่วนไหนก่อน

---

_Document Version: 1.0_  
_Last Updated: 2026-01-30_
