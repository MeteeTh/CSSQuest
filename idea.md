# Web-Based CSS Puzzle Game System Specification

## 🎯 Game Concept
A browser-based educational puzzle game where players solve challenges by writing **CSS code**.
The game uses **real DOM + real CSS** as the gameplay mechanic (not a game engine).

Players type CSS in a code editor, and the system applies it live to the scene.
If the resulting layout/visual state matches the level goal, the player passes.

---

## 🧱 Core Tech Stack

### Framework
- **Next.js (App Router)**
- **TypeScript**

### Rendering & Visuals
- **HTML DOM + SVG**
- **CSS (Flexbox, Grid, positioning, animation)**
- No Canvas / WebGL / Three.js

### Animation
- **CSS animations & transitions** for characters and environment
- **SVG-based characters**
- Optional: Framer Motion for UI transitions only

### Code Editor
- **Monaco Editor** or **Ace Editor**
- CSS-only syntax
- Limited autocomplete based on allowed properties per level

### State Management
- **Zustand** or React Context
- Client-side only

---

## 🎮 Gameplay Architecture

### Scene System
- Each level renders a **DOM-based scene**
- Characters and targets are HTML elements / SVGs
- Positions and behaviors are controlled via CSS classes and inline styles

### Character System
- Characters are SVG or div-based components
- Animation states controlled by CSS classes:
  - `idle`
  - `walk`
  - `attack`
  - `hit`
- No physics engine
- No sprite engine

---

## 🧠 Level System

### Level Definition (JSON / TS)
Each level defines:
- Scene layout
- Allowed CSS properties
- Win conditions
- Hint text

Example:
```ts
{
  id: 1,
  allowedProperties: ["display", "justify-content"],
  goal: {
    display: "flex",
    justifyContent: "center"
  },
  hint: "Use flexbox to center the target"
}
